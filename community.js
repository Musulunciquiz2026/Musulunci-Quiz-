/* MUSULUNCI QUIZ - Inbox Voice + Islam Group
   Uses the existing public Supabase client exposed by app.js as window.mqClient.
   No existing quiz/account code or database records are replaced. */
(() => {
  'use strict';
  const waitForClient = (n = 0) => {
    if (window.mqClient && document.getElementById('mq-auth')) return boot();
    if (n < 80) setTimeout(() => waitForClient(n + 1), 250);
  };
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const $ = id => document.getElementById(id);
  let client, user, recorder, recordingStream, recordingChunks = [], recordingStarted = 0, recordingTimer = null;
  let inboxVoiceBusy = false, groupBusy = false, moderator = false;
  const allowedFiles = new Set(['application/pdf','image/jpeg','image/png','image/webp','image/gif','text/plain','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','application/vnd.ms-powerpoint','application/vnd.openxmlformats-officedocument.presentationml.presentation']);
  const audioTypes = ['audio/webm','audio/ogg','audio/mp4','audio/mpeg','audio/wav','audio/aac'];
  const stamp = v => new Date(v).toLocaleString();
  const status = (id, msg) => { const el = $(id); if (el) el.textContent = msg; };
  const button = (label, id, cls='mqh-btn') => `<button type="button" id="${id}" class="${cls}">${esc(label)}</button>`;
  const style = `
    #mq-community{margin:14px 0;padding:16px;border:1px solid #dce8df;border-radius:16px;background:#fff;color:#18352a}
    #mq-community h3{margin:4px 0 10px;color:#084b32}#mq-community p{line-height:1.5}
    .mqh-btn{border:0;border-radius:10px;padding:10px 14px;min-height:42px;background:#126b45;color:#fff;font:600 14px system-ui;cursor:pointer;margin:4px 4px 4px 0}
    .mqh-alt{background:#e7f1ea;color:#155b3b}.mqh-danger{background:#8d3028;color:#fff}
    .mqh-input{width:100%;box-sizing:border-box;padding:10px;border:1px solid #cbd9cf;border-radius:9px;font:inherit;margin:5px 0;background:#fff;color:#18352a}.mqh-file-pick{display:block;width:100%;min-height:48px;padding:10px;border:2px dashed #8eaa98;border-radius:10px;background:#f7fbf8;color:#18352a;font:inherit;margin:8px 0}.mqh-file-name{font-size:13px;color:#365b46;overflow-wrap:anywhere;margin:6px 0}
    .mqh-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.mqh-row>*{flex:1;min-width:130px}
    .mqh-panel{border:1px solid #dce8df;border-radius:12px;padding:12px;margin:12px 0;background:#fbfdfb}
    .mqh-msg{border:1px solid #e2ebe4;border-radius:10px;padding:10px;margin:8px 0;background:#fff;overflow-wrap:anywhere}
    .mqh-meta{font-size:12px;color:#64766b;margin-bottom:6px}.mqh-status{font-size:13px;color:#365b46;white-space:pre-wrap;margin:7px 0}
    .mqh-audio{display:block;width:100%;max-width:360px;margin-top:8px}.mqh-file{display:inline-block;margin-top:7px;overflow-wrap:anywhere}
    .mqh-tabs{display:flex;gap:6px;flex-wrap:wrap}.mqh-tabs button{flex:1}
  `;
  function addStyle(){ if ($('mq-community-style')) return; const s=document.createElement('style');s.id='mq-community-style';s.textContent=style;document.head.appendChild(s); }
  async function currentUser(){ const {data,error}=await client.auth.getUser(); if(error) throw error; user=data.user; return user; }
  async function signedUrl(bucket,path){ if(!path)return null; const {data,error}=await client.storage.from(bucket).createSignedUrl(path,3600); if(error) return null; return data?.signedUrl||null; }
  function audioMime(){ for(const t of ['audio/webm;codecs=opus','audio/ogg;codecs=opus','audio/mp4']) if(window.MediaRecorder?.isTypeSupported?.(t)) return t; return ''; }
  async function startRecording(onReady, statusId){
    if(!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder){status(statusId,'Wannan browser bai tallafa wa ɗaukar saƙon murya ba.');return;}
    try{
      recordingStream=await navigator.mediaDevices.getUserMedia({audio:true});
      const mime=audioMime(); recorder=new MediaRecorder(recordingStream,mime?{mimeType:mime}:undefined); recordingChunks=[];recordingStarted=Date.now();
      recorder.ondataavailable=e=>{if(e.data?.size)recordingChunks.push(e.data);};
      recorder.onerror=()=>status(statusId,'An samu matsala yayin ɗaukar murya.');
      recorder.onstop=async()=>{clearTimeout(recordingTimer);recordingStream?.getTracks().forEach(t=>t.stop());recordingStream=null;const blob=new Blob(recordingChunks,{type:recorder.mimeType||'audio/webm'});const seconds=Math.max(1,Math.round((Date.now()-recordingStarted)/1000));await onReady(blob,seconds,blob.type);};
      recorder.start();status(statusId,'Ana ɗaukar murya. Danna “Tsaya” idan ka gama. Minti 1 da rabi ne iyaka.');
      recordingTimer=setTimeout(()=>{if(recorder?.state==='recording'){status(statusId,'An kai iyakar tsawon saƙo. Ana kammalawa...');recorder.stop();}},90000);
    }catch(e){status(statusId,'Ba a samu izinin makirufo ba: '+(e?.message||'Duba izinin browser.'));recordingStream?.getTracks().forEach(t=>t.stop());recordingStream=null;}
  }
  function stopRecording(statusId){ if(recorder?.state==='recording'){recorder.stop();status(statusId,'Ana shirya saƙon murya...');} }
  async function uploadAudio(bucket,blob){
    if(blob.size>5*1024*1024) throw new Error('Saƙon murya ya wuce iyakar 5MB.');
    const ext=blob.type.includes('ogg')?'ogg':blob.type.includes('mp4')?'mp4':blob.type.includes('mpeg')?'mp3':blob.type.includes('wav')?'wav':blob.type.includes('aac')?'aac':'webm';
    const path=`${user.id}/${crypto.randomUUID()}.${ext}`;
    const safeMime=(blob.type||'audio/webm').split(';')[0];
    const {error}=await client.storage.from(bucket).upload(path,blob,{contentType:safeMime,upsert:false});if(error)throw error;return path;
  }
  function renderShell(){
    const host=$('mq-auth'); if(!host || !user) return; const existing=$('mq-community'); if(existing && existing.parentElement===host) return; if(existing) existing.remove();
    const section=document.createElement('section');section.id='mq-community';
    section.innerHTML=`<h3>Islam Group & Voice</h3><p>Saƙonnin murya a Inbox da tattaunawar Group ga masu rajista.</p>
      <div class="mqh-tabs">${button('Inbox Voice','mqh-tab-inbox','mqh-btn mqh-alt')}${button('Islam Group','mqh-tab-group','mqh-btn')}</div>
      <div id="mqh-inbox-area" class="mqh-panel"><h3>Saƙon murya a Inbox</h3><p>Wannan tattaunawar sirri ce tsakaninka da Admin.</p><div id="mqh-inbox-audio-list">Ana ɗauko saƙonni...</div><div class="mqh-row">${button('Fara ɗaukar murya','mqh-inbox-record')}${button('Tsaya','mqh-inbox-stop','mqh-btn mqh-alt')}</div><div id="mqh-inbox-audio-status" class="mqh-status"></div></div>
      <div id="mqh-group-area" class="mqh-panel" hidden><div id="mqh-group-gate">Ana duba izinin shiga Group...</div><div id="mqh-group-content" hidden>
        <h3>Islam Group</h3><div id="mqh-announcements"></div><div class="mqh-row">${button('Sabunta saƙonni','mqh-group-refresh','mqh-btn mqh-alt')}</div>
        <div id="mqh-group-feed" aria-live="polite">Ana ɗauko saƙonni...</div>
        <label for="mqh-group-text">Rubuta saƙo</label><textarea id="mqh-group-text" class="mqh-input" maxlength="2000" rows="3" placeholder="Rubuta saƙonka cikin ladabi..."></textarea>
        <div class="mqh-row">${button('Aika saƙo','mqh-group-send')}${button('Fara ɗaukar murya','mqh-group-record','mqh-btn mqh-alt')}${button('Tsaya','mqh-group-stop','mqh-btn mqh-alt')}</div>
        <label for="mqh-group-file">Aika fayil (PDF, hoto ko takarda; iyakar 10MB)</label><input id="mqh-group-file" class="mqh-file-pick" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.gif,.txt,.doc,.docx,.xls,.xlsx,.ppt,.pptx,application/pdf,image/*,text/plain,application/msword,application/vnd.openxmlformats-officedocument.*"><div id="mqh-file-name" class="mqh-file-name" aria-live="polite">Ba a zaɓi fayil ba tukuna.</div>
        <button id="mqh-group-upload" class="mqh-btn mqh-alt" type="button">Aika fayil</button><div id="mqh-group-status" class="mqh-status"></div>
        <div id="mqh-moderation" hidden class="mqh-panel"><h3>Kula da Group</h3><button id="mqh-reports-refresh" class="mqh-btn mqh-alt" type="button">Duba rahotanni</button><div id="mqh-reports"></div></div>
      </div></div>`;
    host.appendChild(section);
    $('mqh-tab-inbox').onclick=()=>{$('mqh-inbox-area').hidden=false;$('mqh-group-area').hidden=true;loadInboxVoice();};
    $('mqh-tab-group').onclick=()=>{$('mqh-inbox-area').hidden=true;$('mqh-group-area').hidden=false;loadGroup();};
    $('mqh-inbox-record').onclick=()=>startRecording(async(blob,seconds,mime)=>{try{status('mqh-inbox-audio-status','Ana aika saƙon murya...');const path=await uploadAudio('inbox-voice',blob);const {error}=await client.from('messages').insert({user_id:user.id,sender_id:user.id,body:'Saƙon murya',voice_path:path,voice_mime:(mime||blob.type||'audio/webm').split(';')[0],voice_duration:seconds});if(error)throw error;status('mqh-inbox-audio-status','An aika saƙon murya ga Admin.');await loadInboxVoice();}catch(e){status('mqh-inbox-audio-status','Ba a aika ba: '+e.message);}},'mqh-inbox-audio-status');
    $('mqh-inbox-stop').onclick=()=>stopRecording('mqh-inbox-audio-status');
    $('mqh-group-file').addEventListener('change',()=>{const f=$('mqh-group-file').files?.[0];$('mqh-file-name').textContent=f?`An zaɓa: ${f.name} (${(f.size/1024/1024).toFixed(2)} MB)`:'Ba a zaɓi fayil ba tukuna.';status('mqh-group-status',f?'An karɓi zaɓin fayil. Danna Aika fayil.':'');});
    $('mqh-group-refresh').onclick=loadGroup;$('mqh-group-send').onclick=sendGroupText;$('mqh-group-record').onclick=()=>startRecording(sendGroupVoice,'mqh-group-status');$('mqh-group-stop').onclick=()=>stopRecording('mqh-group-status');$('mqh-group-upload').onclick=sendGroupFile;$('mqh-reports-refresh').onclick=loadReports;
    loadInboxVoice();
  }
  async function loadInboxVoice(){
    if(inboxVoiceBusy||!user||!$('mqh-inbox-audio-list'))return;inboxVoiceBusy=true;const box=$('mqh-inbox-audio-list');box.textContent='Ana ɗauko saƙonni...';
    try{const {data,error}=await client.from('messages').select('id,sender_id,body,voice_path,voice_mime,voice_duration,created_at').eq('user_id',user.id).not('voice_path','is',null).order('created_at',{ascending:true}).limit(100);if(error)throw error;
      if(!data?.length){box.textContent='Babu saƙon murya tukuna.';return;}
      const parts=[];for(const m of data){const url=await signedUrl('inbox-voice',m.voice_path);parts.push(`<article class="mqh-msg"><div class="mqh-meta">${m.sender_id===user.id?'Kai':'Admin'} · ${esc(stamp(m.created_at))}</div>${url?`<audio class="mqh-audio" controls preload="none" src="${esc(url)}"></audio>`:'Ba a iya buɗe saƙon murya ba.'}<div class="mqh-meta">Tsawon saƙo: ${Number(m.voice_duration)||0} s</div></article>`);}box.innerHTML=parts.join('');
    }catch(e){box.textContent='Ba a iya ɗauko saƙonnin murya ba: '+e.message;}finally{inboxVoiceBusy=false;}
  }
  async function checkMembership(){
    const {data,error}=await client.from('group_members').select('user_id,status').eq('user_id',user.id).maybeSingle();if(error)throw error;return data;
  }
  async function loadGroup(){
    if(groupBusy||!user)return;groupBusy=true;const gate=$('mqh-group-gate'),content=$('mqh-group-content');gate.hidden=false;content.hidden=true;gate.textContent='Ana duba izinin shiga Group...';
    try{const member=await checkMembership();if(!member){gate.innerHTML='<p>Ba ka shiga Islam Group ba tukuna.</p><button id="mqh-join" class="mqh-btn" type="button">Shiga Islam Group</button><p class="mqh-meta">Group ɗin na masu rajista ne kawai.</p>';$('mqh-join').onclick=joinGroup;return;}if(member.status!=='active'){gate.textContent='Ba a ba wannan asusun damar shiga Group a yanzu ba. Idan kana ganin kuskure, tuntuɓi Admin ta Inbox.';return;}
      const {data:mod}=await client.rpc('is_group_moderator');moderator=mod===true;$('mqh-moderation').hidden=!moderator;gate.hidden=true;content.hidden=false;await Promise.all([loadAnnouncements(),loadGroupMessages()]);
    }catch(e){gate.textContent='Ba a iya buɗe Group ba: '+e.message;}finally{groupBusy=false;}
  }
  async function joinGroup(){status('mqh-group-gate','Ana shiga Group...');const {error}=await client.from('group_members').insert({user_id:user.id,status:'active'});if(error){status('mqh-group-gate','Ba a shiga ba: '+error.message);return;}await loadGroup();}
  async function loadAnnouncements(){const box=$('mqh-announcements');const {data,error}=await client.from('group_announcements').select('id,title,body,created_at').order('created_at',{ascending:false}).limit(10);if(error){box.textContent='Ba a iya ɗauko sanarwa ba: '+error.message;return;}box.innerHTML=data?.length?data.map(a=>`<article class="mqh-msg"><strong>${esc(a.title)}</strong><div class="mqh-meta">Sanarwa · ${esc(stamp(a.created_at))}</div><div>${esc(a.body)}</div></article>`).join(''):'<p class="mqh-meta">Babu sanarwa tukuna.</p>';}
  async function loadGroupMessages(){
    const box=$('mqh-group-feed');box.textContent='Ana ɗauko saƙonni...';const {data,error}=await client.from('group_messages').select('id,sender_id,body,created_at,voice_path,voice_mime,voice_duration,attachment_path,attachment_name,attachment_mime,attachment_size').order('created_at',{ascending:false}).limit(100);if(error){box.textContent='Ba a iya ɗauko saƙonni ba: '+error.message;return;}if(!data?.length){box.textContent='Babu saƙonni tukuna. Za ka iya fara tattaunawa cikin ladabi.';return;}
    const parts=[];for(const m of data){let media='';if(m.voice_path){const url=await signedUrl('islam-group-voice',m.voice_path);media=url?`<audio class="mqh-audio" controls preload="none" src="${esc(url)}"></audio>`:'<div class="mqh-meta">Ba a iya buɗe saƙon muryar ba.</div>';}if(m.attachment_path){const url=await signedUrl('islam-group-files',m.attachment_path);media+=url?`<a class="mqh-file" href="${esc(url)}" target="_blank" rel="noopener">Buɗe fayil: ${esc(m.attachment_name||'Fayil')}</a>`:'<div class="mqh-meta">Ba a iya buɗe fayil ɗin ba.</div>';}
      parts.push(`<article class="mqh-msg"><div class="mqh-meta">Memba · ${esc(stamp(m.created_at))}</div><div style="white-space:pre-wrap">${esc(m.body)}</div>${media}${moderator?`<button class="mqh-btn mqh-danger" data-delete-group="${esc(m.id)}" type="button">Cire saƙo</button>`:''}<button class="mqh-btn mqh-alt" data-report-group="${esc(m.id)}" type="button">Yi rahoto</button></article>`);
    }box.innerHTML=parts.join('');box.querySelectorAll('[data-report-group]').forEach(b=>b.onclick=()=>reportMessage(b.dataset.reportGroup));box.querySelectorAll('[data-delete-group]').forEach(b=>b.onclick=()=>deleteGroupMessage(b.dataset.deleteGroup));
  }
  async function sendGroupText(){const field=$('mqh-group-text'),body=field.value.trim();if(!body){status('mqh-group-status','Rubuta saƙo tukuna.');return;}if(body.length>2000){status('mqh-group-status','Saƙon ya wuce haruffa 2000.');return;}status('mqh-group-status','Ana aikawa...');const {error}=await client.from('group_messages').insert({sender_id:user.id,body});if(error){status('mqh-group-status','Ba a aika ba: '+error.message);return;}field.value='';status('mqh-group-status','An aika saƙo.');await loadGroupMessages();}
  async function sendGroupVoice(blob,seconds,mime){try{status('mqh-group-status','Ana aika saƙon murya...');const path=await uploadAudio('islam-group-voice',blob);const {error}=await client.from('group_messages').insert({sender_id:user.id,body:'Saƙon murya',voice_path:path,voice_mime:(mime||blob.type||'audio/webm').split(';')[0],voice_duration:seconds});if(error)throw error;status('mqh-group-status','An aika saƙon murya.');await loadGroupMessages();}catch(e){status('mqh-group-status','Ba a aika ba: '+e.message);}}
  async function sendGroupFile(){
    const field=$('mqh-group-file'),file=field.files?.[0];
    if(!file){status('mqh-group-status','Zaɓi fayil tukuna. Idan ka zaɓa, sunansa zai bayyana a ƙasa.');return;}
    if(file.size===0){status('mqh-group-status','Fayil ɗin babu komai. Zaɓi wani fayil.');return;}
    if(file.size>10*1024*1024){status('mqh-group-status','Fayil ya wuce iyakar 10MB.');return;}
    const ext=(file.name.split('.').pop()||'').toLowerCase();
    const mimeByExt={pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',gif:'image/gif',txt:'text/plain',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',xls:'application/vnd.ms-excel',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',ppt:'application/vnd.ms-powerpoint',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation'};
    const contentType=mimeByExt[ext];
    if(!contentType){status('mqh-group-status','Ba a yarda da irin wannan fayil ba. Yi amfani da PDF, hoto, TXT, Word, Excel ko PowerPoint.');return;}
    try{
      status('mqh-group-status','Ana loda fayil... Kada ka rufe shafin.');
      const path=`${user.id}/${crypto.randomUUID()}.${ext}`;
      const {error:upErr}=await client.storage.from('islam-group-files').upload(path,file,{contentType,upsert:false});
      if(upErr)throw upErr;
      const {error}=await client.from('group_messages').insert({sender_id:user.id,body:'An aika fayil: '+file.name,attachment_path:path,attachment_name:file.name,attachment_mime:contentType,attachment_size:file.size});
      if(error)throw error;
      field.value='';$('mqh-file-name').textContent='Ba a zaɓi fayil ba tukuna.';
      status('mqh-group-status','An aika fayil cikin nasara.');await loadGroupMessages();
    }catch(e){status('mqh-group-status','Ba a aika fayil ba: '+(e?.message||'An samu kuskure.'));}
  }
  async function reportMessage(messageId){const reason=window.prompt('Me ya sa kake bayar da rahoto? Kada ka saka bayanan sirri.');if(!reason)return;if(reason.trim().length<3){status('mqh-group-status','Bayani ya yi gajarta.');return;}const {error}=await client.from('group_reports').insert({message_id:messageId,reporter_id:user.id,reason:reason.trim().slice(0,500)});status('mqh-group-status',error?'Ba a aika rahoto ba: '+error.message:'An aika rahoto ga masu kula da Group.');}
  async function deleteGroupMessage(id){if(!moderator||!confirm('Kana son cire wannan saƙon daga Group?'))return;const {error}=await client.from('group_messages').delete().eq('id',id);status('mqh-group-status',error?'Ba a cire saƙon ba: '+error.message:'An cire saƙon.');if(!error)await loadGroupMessages();}
  async function loadReports(){const box=$('mqh-reports');box.textContent='Ana ɗauko rahotanni...';const {data,error}=await client.from('group_reports').select('id,message_id,reporter_id,reason,status,created_at').eq('status','pending').order('created_at',{ascending:false}).limit(100);if(error){box.textContent='Ba a iya ɗauko rahotanni ba: '+error.message;return;}if(!data?.length){box.textContent='Babu rahotanni da ke jiran dubawa.';return;}box.innerHTML=data.map(r=>`<article class="mqh-msg"><div class="mqh-meta">Rahoto · ${esc(stamp(r.created_at))}</div><p>${esc(r.reason)}</p><div class="mqh-meta">Message ID: ${esc(r.message_id)}</div><button class="mqh-btn" data-review="${esc(r.id)}" type="button">Yi alamar an duba</button></article>`).join('');box.querySelectorAll('[data-review]').forEach(b=>b.onclick=async()=>{const {error}=await client.from('group_reports').update({status:'reviewed',reviewed_by:user.id,reviewed_at:new Date().toISOString()}).eq('id',b.dataset.review);if(error){box.insertAdjacentText('afterbegin','Ba a sabunta rahoton ba: '+error.message);return;}await loadReports();});}
  let hostObserver=null, observedHost=null, resumeQueued=false, authListenerReady=false;
  async function restoreCommunity(){
    if(resumeQueued) return;
    resumeQueued=true;
    setTimeout(async()=>{
      resumeQueued=false;
      try{
        const host=$('mq-auth');
        if(!host) return;
        if(host!==observedHost) attachHostObserver();
        const {data,error}=await client.auth.getSession();
        if(error) throw error;
        user=data.session?.user||null;
        if(user) renderShell();
        else $('mq-community')?.remove();
      }catch(_){}
    },150);
  }
  function attachHostObserver(){
    const host=$('mq-auth');
    if(!host || host===observedHost) return;
    if(hostObserver) hostObserver.disconnect();
    observedHost=host;
    hostObserver=new MutationObserver(()=>{restoreCommunity();});
    hostObserver.observe(host,{childList:true,subtree:true});
  }
  function observeAuth(){
    attachHostObserver();
    if(!authListenerReady){
      authListenerReady=true;
      client.auth.onAuthStateChange((_e,s)=>{
        user=s?.user||null;
        if(user) renderShell();
        else $('mq-community')?.remove();
      });
    }
    restoreCommunity();
    // Android may suspend or restore the page while its file picker is open.
    // Re-check the signed-in session and remount the Community UI on return.
    window.addEventListener('pageshow',restoreCommunity);
    window.addEventListener('focus',restoreCommunity);
    document.addEventListener('visibilitychange',()=>{
      if(document.visibilityState==='visible') restoreCommunity();
    });
  }
  function boot(){client=window.mqClient;addStyle();observeAuth();}
  waitForClient();
})();
