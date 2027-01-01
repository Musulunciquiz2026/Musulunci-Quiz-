/* MUSULUNCI QUIZ - Inbox Voice + Islam Group + Member Profiles
   Community is mounted OUTSIDE #mq-auth so app.js auth re-renders cannot remove it.
   Uses existing window.mqClient. */
(() => {
  'use strict';
  const waitForClient = (n = 0) => {
    if (window.mqClient && document.getElementById('mq-auth')) return boot();
    if (n < 100) setTimeout(() => waitForClient(n + 1), 250);
  };
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const $ = id => document.getElementById(id);
  const VIEW_KEY = 'mqh-community-view-v1';
  const PICK_PENDING_KEY = 'mqh-group-picker-pending-v1';
  const safeSession = { get(key){try{return sessionStorage.getItem(key);}catch(_){return null;}}, set(key,value){try{sessionStorage.setItem(key,value);}catch(_){}} , remove(key){try{sessionStorage.removeItem(key);}catch(_){}} };
  const stamp = v => new Date(v).toLocaleString();
  let client, user, recorder, recordingStream, recordingChunks = [], recordingStarted = 0, recordingTimer = null;
  let inboxVoiceBusy = false, groupBusy = false, moderator = false;
  const status = (id, msg) => { const el = $(id); if (el) el.textContent = msg; };
  const button = (label, id, cls='mqh-btn') => `<button type="button" id="${id}" class="${cls}">${esc(label)}</button>`;
  const style = `
    #mq-community{margin:18px 0 26px;border:1px solid #d8e5db;border-radius:24px;background:#f5f8f4;color:#17382a;position:relative;z-index:1;overflow:hidden;box-shadow:0 16px 42px rgba(17,65,42,.10)}
    #mq-community:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.13;background-image:radial-gradient(circle at 14px 14px,#c49a45 1px,transparent 1.8px),radial-gradient(circle at 38px 38px,#1d704b 1px,transparent 1.8px);background-size:52px 52px}
    #mq-community>*{position:relative}
    #mq-community>h3{font-size:20px;margin:0;padding:18px 18px 4px;color:#0a5035}
    #mq-community>p{margin:0;padding:0 18px 14px;color:#64766b;font-size:13px}
    #mqh-hub{padding:16px;background:linear-gradient(150deg,#f7f9f2,#eaf3eb)}
    .mqh-hub-hero{position:relative;isolation:isolate;overflow:hidden;min-height:205px;padding:25px 20px;border-radius:23px;color:#fff;background:radial-gradient(circle at 78% 20%,rgba(232,201,119,.28),transparent 28%),linear-gradient(125deg,#063d2b,#08734a 58%,#174d3b);box-shadow:0 12px 28px rgba(5,65,41,.2)}
    .mqh-hub-hero:before{content:"☪";position:absolute;z-index:-1;right:14px;top:-34px;font-size:160px;line-height:1;color:rgba(255,224,153,.16)}
    .mqh-hub-hero:after{content:"۞  ✧  ۞  ✧  ۞";position:absolute;z-index:-1;right:15px;bottom:12px;color:rgba(255,226,162,.35);font-size:20px;letter-spacing:8px}
    .mqh-hub-hero .mqh-kicker{font-size:11px;letter-spacing:2px;color:#f4d78e;font-weight:800;margin:0 0 8px}
    .mqh-hub-hero h2{font-size:clamp(25px,6vw,36px);line-height:1.12;margin:0 0 9px;color:#fff}
    .mqh-hub-hero p{max-width:430px;margin:0;color:#e2eee5;line-height:1.5;font-size:13px}
    .mqh-hub-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}
    .mqh-launch-card{min-height:148px;text-align:left;text-align:start;border:1px solid #d9e5d9;border-radius:19px;padding:15px;background:#fff;color:#174b34;box-shadow:0 6px 18px rgba(24,66,42,.07);cursor:pointer}
    .mqh-launch-card:active{transform:scale(.985)}.mqh-launch-icon{width:48px;height:48px;display:grid;place-items:center;border-radius:15px;background:#e7f2e9;color:#08734a;font-size:25px;margin-bottom:11px}
    .mqh-launch-card strong{display:block;font-size:16px}.mqh-launch-card small{display:block;color:#708176;line-height:1.4;margin-top:5px}
    .mqh-viewbar{display:flex;align-items:center;gap:10px;padding:11px 13px;background:#fff;border-bottom:1px solid #e0e9e1}
    .mqh-viewbar strong{flex:1;color:#155b3b;font-size:15px}.mqh-back{background:#e9f2eb;color:#155b3b;border:0;border-radius:12px;min-height:42px;padding:8px 13px;font-weight:750}
    .mqh-group-cover{position:relative;overflow:hidden;padding:24px 18px 21px;color:#fff;background:radial-gradient(circle at 80% 18%,rgba(244,213,143,.26),transparent 25%),linear-gradient(125deg,#06442f,#08734a 58%,#174d3b)}
    .mqh-group-cover:after{content:"۞  ✧  ☾  ✧  ۞";display:block;margin-top:17px;color:rgba(255,226,162,.52);font-size:20px;letter-spacing:5px}
    .mqh-group-cover h2{font-size:25px;margin:0 0 5px;color:#fff}.mqh-group-cover p{margin:0;color:#e0eee4;font-size:12px}
    @media(max-width:420px){.mqh-hub-grid{grid-template-columns:1fr}.mqh-launch-card{min-height:115px}}
    .mqh-profile{display:flex;gap:12px;align-items:center;padding:12px 16px;border-top:1px solid #e4ebe5;border-bottom:1px solid #e4ebe5;background:#fff}
    .mqh-profile-actions{flex:1;min-width:0}.mqh-profile-actions input{max-width:100%;font-size:13px}
    .mqh-avatar{width:44px;height:44px;min-width:44px;border-radius:50%;object-fit:cover;background:#dcebe0;color:#155b3b;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:17px;overflow:hidden}
    .mqh-avatar img{width:100%;height:100%;object-fit:cover;display:block}
    .mqh-tabs{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding:12px 14px;background:#fff;border-bottom:1px solid #e4ebe5}
    .mqh-tabs button{margin:0;min-height:46px;border-radius:14px;font-size:14px}
    .mqh-btn{border:0;border-radius:13px;padding:11px 15px;min-height:44px;background:#08734a;color:#fff;font:700 14px system-ui;cursor:pointer;box-shadow:0 3px 9px rgba(10,83,52,.13)}
    .mqh-btn:active{transform:scale(.98)}.mqh-alt{background:#e8f2eb;color:#155b3b;box-shadow:none}.mqh-danger{background:#a23830;color:#fff}
    .mqh-panel{border:0;border-radius:0;padding:0;margin:0;background:transparent}
    #mqh-group-area{background:#edf4ed}#mqh-group-content{display:flex;flex-direction:column;min-height:560px}
    .mqh-chat-head{display:flex;align-items:center;gap:11px;padding:13px 15px;background:linear-gradient(120deg,#075b3c,#0b774d);color:#fff;box-shadow:0 3px 12px rgba(0,0,0,.10)}
    .mqh-chat-symbol{width:43px;height:43px;min-width:43px;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.16);font-size:21px}
    .mqh-chat-title{font-weight:800;font-size:17px;line-height:1.2}.mqh-chat-subtitle{font-size:11px;color:rgba(255,255,255,.78);margin-top:3px}
    .mqh-chat-head .mqh-refresh{margin-left:auto;flex:0 0 auto;width:42px;padding:0;font-size:19px}
    #mqh-announcements{padding:0 12px}#mqh-announcements:empty{display:none}
    .mqh-announcement{margin:10px auto 0;max-width:95%;padding:10px 13px;border:1px solid #e7d9a8;border-radius:13px;background:#fff9e9;color:#5c4b20;font-size:13px;line-height:1.45}
    #mqh-group-feed{height:min(58vh,620px);min-height:360px;overflow-y:auto;overscroll-behavior:contain;padding:15px 12px 20px;border:0;border-radius:0;background-color:#f0f3e9;background-image:radial-gradient(circle at 18% 18%,rgba(195,168,91,.16) 0 2px,transparent 3px),radial-gradient(circle at 78% 65%,rgba(38,117,75,.10) 0 2px,transparent 3px),linear-gradient(135deg,#f4f5ec,#eaf2e9);background-size:42px 42px,58px 58px,auto;scroll-behavior:smooth}
    .mqh-msg{width:fit-content;max-width:min(82%,520px);border:1px solid #e1e9e2;border-radius:18px 18px 18px 5px;padding:10px 12px;margin:8px auto 8px 0;background:#fff;overflow-wrap:anywhere;box-shadow:0 2px 7px rgba(27,55,39,.07)}
    .mqh-msg.mqh-own{margin:8px 0 8px auto;border-radius:18px 18px 5px 18px;background:#dff2df;border-color:#c6e3c8}
    .mqh-meta{font-size:11px;color:#738277;margin:4px 0 6px}.mqh-msg-head{display:flex;gap:8px;align-items:center;margin-bottom:7px}
    .mqh-msg-head .mqh-avatar{width:32px;height:32px;min-width:32px;font-size:12px}.mqh-msg-author{font-weight:800;color:#174b34;font-size:13px}.mqh-msg-time{font-size:10px;color:#75847a;margin-top:2px}
    .mqh-msg-body{white-space:pre-wrap;line-height:1.48;font-size:14px;color:#20382b}
    .mqh-image-preview{display:block;width:auto;max-width:min(100%,310px);max-height:340px;object-fit:contain;border-radius:12px;margin-top:9px;background:#e9eee9}
    .mqh-file{display:flex;align-items:center;gap:10px;margin-top:9px;padding:12px;border:1px solid #d6e3d8;border-radius:13px;background:#f8fbf8;color:#145b3b;text-decoration:none;font-weight:700;overflow-wrap:anywhere}
    .mqh-file-icon{width:38px;height:42px;min-width:38px;display:grid;place-items:center;border-radius:9px;background:#e7f0e8;font-size:20px}
    .mqh-file-details{min-width:0}.mqh-file-name{display:block;overflow-wrap:anywhere}.mqh-file-size{display:block;color:#718075;font-size:11px;font-weight:500;margin-top:3px}
    .mqh-audio{display:block;width:100%;max-width:320px;margin-top:8px}
    .mqh-chat-compose{padding:11px 12px 13px;background:#fff;border-top:1px solid #dce7df;box-shadow:0 -4px 15px rgba(20,58,38,.04)}
    .mqh-compose-line{display:flex;align-items:flex-end;gap:8px}.mqh-compose-box{flex:1;min-width:0;display:flex;align-items:flex-end;padding:5px 10px;border:1px solid #d5e1d8;border-radius:22px;background:#f6f8f6}
    #mqh-group-text{display:block;flex:1;min-width:0;max-height:110px;min-height:42px;resize:vertical;border:0;outline:0;background:transparent;padding:8px 3px;color:#18352a;font:14px/1.4 system-ui}
    .mqh-compose-icon{border:0;background:transparent;color:#52705d;min-width:38px;min-height:40px;font-size:20px;cursor:pointer}
    .mqh-send{width:48px;height:48px;min-width:48px;border:0;border-radius:50%;background:#08734a;color:#fff;font-size:19px;font-weight:800;cursor:pointer}
    .mqh-tool-row{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:8px}.mqh-tool-row .mqh-btn{min-height:36px;padding:7px 11px;font-size:12px}
    /* Keep file inputs in the document flow for Android/Chrome file-picker compatibility. */
    .mqh-file-pick{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;border:0!important}
    .mqh-file-name{font-size:11px;color:#5c7163;overflow-wrap:anywhere;flex:1;min-width:100px}.mqh-status{font-size:12px;color:#365b46;white-space:pre-wrap;margin:7px 2px 0}
    .mqh-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#mqh-inbox-area{padding:14px;background:#f4f8f4}
    #mqh-inbox-audio-list{display:flex;flex-direction:column;gap:9px}#mqh-inbox-area .mqh-msg{width:min(100%,520px);max-width:100%;margin:0}
    #mqh-moderation{padding:12px;margin:10px;border:1px solid #dce8df;border-radius:15px;background:#fff}
    @media(max-width:560px){#mq-community{margin:12px -2px 22px;border-radius:19px}#mq-community>h3{padding:15px 14px 3px}#mq-community>p{padding:0 14px 12px}.mqh-profile{padding:10px 12px}#mqh-group-content{min-height:0}#mqh-group-feed{height:56vh;min-height:310px;padding:12px 9px 18px}.mqh-msg{max-width:88%;padding:9px 10px}.mqh-chat-compose{padding:9px 9px 11px}.mqh-tool-row{gap:5px}}
  `;
  function addStyle(){ if ($('mq-community-style')) return; const s=document.createElement('style');s.id='mq-community-style';s.textContent=style;document.head.appendChild(s); }
  async function currentUser(){ const {data,error}=await client.auth.getUser(); if(error) throw error; user=data.user; return user; }
  async function signedUrl(bucket,path){ if(!path)return null; const {data,error}=await client.storage.from(bucket).createSignedUrl(path,3600); if(error)return null; return data?.signedUrl||null; }
  function avatarMarkup(name,url,small=false){
    const initial=(String(name||'M').trim().charAt(0)||'M').toLocaleUpperCase();
    const cls=small?'mqh-avatar mqh-avatar-small':'mqh-avatar';
    return url?`<span class="${cls}"><img src="${esc(url)}" alt="Hoton ${esc(name||'memba')}" loading="lazy"></span>`:`<span class="${cls}" aria-label="Alamar ${esc(name||'memba')}">${esc(initial)}</span>`;
  }
  async function getProfiles(ids){
    const unique=[...new Set((ids||[]).filter(Boolean))];
    if(!unique.length)return {};
    const {data,error}=await client.from('profiles').select('user_id,display_name,avatar_url').in('user_id',unique);
    if(error){console.warn('Profiles could not be loaded:',error.message);return {};}
    return Object.fromEntries((data||[]).map(p=>[p.user_id,p]));
  }
  async function loadMyProfile(){
    const box=$('mqh-profile-status'); if(box)box.textContent='Ana ɗauko bayanan Profile...';
    try{
      const {data,error}=await client.from('profiles').select('user_id,display_name,avatar_url').eq('user_id',user.id).maybeSingle();
      if(error)throw error;
      const name=data?.display_name||user.user_metadata?.display_name||'Memba';
      const avatar=data?.avatar_url||'';
      const img=$('mqh-my-avatar'),label=$('mqh-my-name');
      if(img)img.innerHTML=avatar?`<img src="${esc(avatar)}" alt="Hoton Profile">`:esc(name.trim().charAt(0).toUpperCase()||'M');
      if(label)label.textContent=name;
      if(box)box.textContent=avatar?'Hoton Profile ɗinka yana nan. Za ka iya canza shi.':'Ba ka saka hoton Profile ba tukuna.';
    }catch(e){if(box)box.textContent='Ba a iya ɗauko Profile ba: '+e.message;}
  }
  function audioMime(){ for(const t of ['audio/webm;codecs=opus','audio/ogg;codecs=opus','audio/mp4']) if(window.MediaRecorder?.isTypeSupported?.(t)) return t; return ''; }
  async function startRecording(onReady,statusId){
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){status(statusId,'Wannan browser bai tallafa wa ɗaukar saƙon murya ba.');return;}
    try{
      recordingStream=await navigator.mediaDevices.getUserMedia({audio:true});
      const mime=audioMime();recorder=new MediaRecorder(recordingStream,mime?{mimeType:mime}:undefined);recordingChunks=[];recordingStarted=Date.now();
      recorder.ondataavailable=e=>{if(e.data?.size)recordingChunks.push(e.data);};
      recorder.onerror=()=>status(statusId,'An samu matsala yayin ɗaukar murya.');
      recorder.onstop=async()=>{clearTimeout(recordingTimer);recordingStream?.getTracks().forEach(t=>t.stop());recordingStream=null;const blob=new Blob(recordingChunks,{type:recorder.mimeType||'audio/webm'});const seconds=Math.max(1,Math.round((Date.now()-recordingStarted)/1000));await onReady(blob,seconds,blob.type);};
      recorder.start();status(statusId,'Ana ɗaukar murya. Danna “Tsaya” idan ka gama. Minti 1 da rabi ne iyaka.');
      recordingTimer=setTimeout(()=>{if(recorder?.state==='recording'){status(statusId,'An kai iyakar tsawon saƙo. Ana kammalawa...');recorder.stop();}},90000);
    }catch(e){status(statusId,'Ba a samu izinin makirufo ba: '+(e?.message||'Duba izinin browser.'));recordingStream?.getTracks().forEach(t=>t.stop());recordingStream=null;}
  }
  function stopRecording(statusId){if(recorder?.state==='recording'){recorder.stop();status(statusId,'Ana shirya saƙon murya...');}}
  async function uploadAudio(bucket,blob){
    if(blob.size>5*1024*1024)throw new Error('Saƙon murya ya wuce iyakar 5MB.');
    const ext=blob.type.includes('ogg')?'ogg':blob.type.includes('mp4')?'mp4':blob.type.includes('mpeg')?'mp3':blob.type.includes('wav')?'wav':blob.type.includes('aac')?'aac':'webm';
    const path=`${user.id}/${crypto.randomUUID()}.${ext}`;const safeMime=(blob.type||'audio/webm').split(';')[0];
    const {error}=await client.storage.from(bucket).upload(path,blob,{contentType:safeMime,upsert:false});if(error)throw error;return path;
  }
  function renderShell(){
    const host=$('mq-auth');if(!host||!user)return;
    let section=$('mq-community');
    // Keep Community as a sibling of #mq-auth. app.js replaces #mq-auth.innerHTML on auth events.
    if(section&&section.parentElement===host.parentElement){
      if(host.nextElementSibling!==section)host.insertAdjacentElement('afterend',section);
      return;
    }
    if(section)section.remove();
    section=document.createElement('section');section.id='mq-community';
    section.innerHTML=`<h3>Musulunci Quiz Hub</h3><p>Wurin sadarwa da tattaunawa tsakanin mambobi.</p>
      <div class="mqh-profile"><div id="mqh-my-avatar" class="mqh-avatar">M</div><div class="mqh-profile-actions"><strong id="mqh-my-name">Profile</strong><div class="mqh-meta">Hoton Profile naka zai bayyana ga sauran mambobin Group.</div><input id="mqh-avatar-file" class="mqh-file-pick" type="file" accept="image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif"><div class="mqh-row">${button('Zaɓi hoton Profile','mqh-avatar-pick')}${button('Ajiye / Canza hoto','mqh-avatar-save','mqh-btn mqh-alt')}</div><div id="mqh-avatar-file-name" class="mqh-file-name" aria-live="polite">Ba a zaɓi hoto ba tukuna.</div><div id="mqh-profile-status" class="mqh-status" aria-live="polite"></div></div></div>
      <div id="mqh-hub"><div class="mqh-hub-hero"><p class="mqh-kicker">MUSULUNCI QUIZ COMMUNITY</p><h2>Haɗuwa da Zumunci</h2><p>Wuri na musamman domin tattaunawa, musayar ilimi da sadarwa cikin ladabi.</p></div>
        <div class="mqh-hub-grid"><button id="mqh-open-group" class="mqh-launch-card" type="button"><span class="mqh-launch-icon">☪</span><strong>Islam Group</strong><small>Babban gidan tattaunawar mambobi, saƙonni, hotuna da fayiloli.</small></button>
        <button id="mqh-open-inbox" class="mqh-launch-card" type="button"><span class="mqh-launch-icon">✉</span><strong>Chat Inbox</strong><small>Tattaunawa ta sirri tsakaninka da Admin.</small></button></div></div>
      <div id="mqh-inbox-view" hidden><div class="mqh-viewbar"><button id="mqh-inbox-back" class="mqh-back" type="button">← Gida</button><strong>Chat Inbox</strong></div><div id="mqh-inbox-area" class="mqh-panel"><p>Wannan tattaunawar sirri ce tsakaninka da Admin.</p><div id="mqh-inbox-audio-list">Ana ɗauko saƙonni...</div><div class="mqh-chat-compose"><textarea id="mqh-inbox-text" maxlength="2000" rows="2" placeholder="Rubuta saƙonka ga Admin..." aria-label="Rubuta saƙo ga Admin"></textarea><div class="mqh-row">${button('Aika saƙo','mqh-inbox-send')}</div></div><div class="mqh-row">${button('Fara ɗaukar murya','mqh-inbox-record')}${button('Tsaya','mqh-inbox-stop','mqh-btn mqh-alt')}</div><div id="mqh-inbox-audio-status" class="mqh-status"></div></div></div>
      <div id="mqh-group-view" hidden><div class="mqh-viewbar"><button id="mqh-group-back" class="mqh-back" type="button">← Gida</button><strong>Islam Group</strong></div><div id="mqh-group-area" class="mqh-panel"><div id="mqh-group-gate">Ana duba izinin shiga Group...</div><div id="mqh-group-content" hidden>
        <div class="mqh-group-cover"><h2>☪ Islam Group</h2><p>Musulunci Quiz • Ilimi • Zumunci • Tattaunawa</p></div>
        <div class="mqh-chat-head"><div class="mqh-chat-symbol" aria-hidden="true">۞</div><div><div class="mqh-chat-title">Babban gidan Group</div><div class="mqh-chat-subtitle">Tattaunawar mambobi • Musulunci Quiz</div></div>${button('↻','mqh-group-refresh','mqh-btn mqh-refresh')}</div>
        <div id="mqh-announcements"></div><div id="mqh-group-feed" aria-live="polite">Ana ɗauko saƙonni...</div>
        <div class="mqh-chat-compose"><div class="mqh-compose-line"><div class="mqh-compose-box"><button id="mqh-group-pick" class="mqh-compose-icon" type="button" title="Haɗa hoto ko fayil" aria-label="Zaɓi hoto ko fayil">＋</button><textarea id="mqh-group-text" maxlength="2000" rows="1" aria-label="Rubuta saƙo" placeholder="Rubuta saƙo..."></textarea><button id="mqh-group-record" class="mqh-compose-icon" type="button" title="Fara ɗaukar murya" aria-label="Fara ɗaukar murya">🎙</button></div><button id="mqh-group-send" class="mqh-send" type="button" aria-label="Aika saƙo" title="Aika saƙo">➤</button></div>
          <div class="mqh-tool-row"><input id="mqh-group-file" class="mqh-file-pick" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.gif,.txt,.doc,.docx,.xls,.xlsx,.ppt,.pptx,application/pdf,image/*,text/plain,application/msword,application/vnd.openxmlformats-officedocument.*"><span id="mqh-file-name" class="mqh-file-name" aria-live="polite">Ba a zaɓi fayil ba tukuna.</span>${button('Aika fayil','mqh-group-upload','mqh-btn mqh-alt')}${button('Tsaya murya','mqh-group-stop','mqh-btn mqh-alt')}</div><div id="mqh-group-status" class="mqh-status" aria-live="polite"></div>
        </div><div id="mqh-moderation" hidden class="mqh-panel"><h3>Kula da Group</h3><button id="mqh-reports-refresh" class="mqh-btn mqh-alt" type="button">Duba rahotanni</button><div id="mqh-reports"></div></div>
      </div></div></div>`;
    host.insertAdjacentElement('afterend',section);
    const showView=name=>{safeSession.set(VIEW_KEY,name);if(name!=='group')safeSession.remove(PICK_PENDING_KEY);$('mqh-hub').hidden=name!=='hub';$('mqh-inbox-view').hidden=name!=='inbox';$('mqh-group-view').hidden=name!=='group';};
    $('mqh-open-inbox').onclick=()=>{showView('inbox');loadInboxVoice();};
    $('mqh-open-group').onclick=()=>{showView('group');loadGroup();};
    $('mqh-inbox-back').onclick=()=>showView('hub');$('mqh-group-back').onclick=()=>showView('hub');
    $('mqh-inbox-record').onclick=()=>startRecording(async(blob,seconds,mime)=>{try{status('mqh-inbox-audio-status','Ana aika saƙon murya...');const path=await uploadAudio('inbox-voice',blob);const {error}=await client.from('messages').insert({user_id:user.id,sender_id:user.id,body:'Saƙon murya',voice_path:path,voice_mime:(mime||blob.type||'audio/webm').split(';')[0],voice_duration:seconds});if(error)throw error;status('mqh-inbox-audio-status','An aika saƙon murya ga Admin.');await loadInboxVoice();}catch(e){status('mqh-inbox-audio-status','Ba a aika ba: '+e.message);}},'mqh-inbox-audio-status');
    $('mqh-inbox-stop').onclick=()=>stopRecording('mqh-inbox-audio-status');
    $('mqh-inbox-send').onclick=sendInboxText;
    $('mqh-inbox-text').addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendInboxText();}});
    $('mqh-group-pick').addEventListener('click',event=>{event.preventDefault();event.stopPropagation();safeSession.set(VIEW_KEY,'group');safeSession.set(PICK_PENDING_KEY,'1');$('mqh-group-file').click();});
    $('mqh-group-file').addEventListener('change',event=>{event.stopPropagation();const f=event.currentTarget.files?.[0];safeSession.remove(PICK_PENDING_KEY);safeSession.set(VIEW_KEY,'group');$('mqh-file-name').textContent=f?`An zaɓa: ${f.name} (${(f.size/1024/1024).toFixed(2)} MB)`:'Ba a zaɓi fayil ba tukuna.';status('mqh-group-status',f?'An karɓi zaɓin fayil. Danna Aika fayil.':'');});
    $('mqh-group-file').addEventListener('cancel',()=>{safeSession.remove(PICK_PENDING_KEY);status('mqh-group-status','Ba a zaɓi hoto ba. Za ka iya sake gwadawa.');});
    $('mqh-avatar-pick').onclick=()=>{const field=$('mqh-avatar-file');field.value='';field.click();};
    $('mqh-avatar-file').addEventListener('change',()=>{const f=$('mqh-avatar-file').files?.[0];$('mqh-avatar-file-name').textContent=f?`An zaɓa: ${f.name} (${(f.size/1024/1024).toFixed(2)} MB)`:'Ba a zaɓi hoto ba tukuna.';if(f)status('mqh-profile-status','An zaɓi hoto. Danna Ajiye / Canza hoto.');});
    $('mqh-avatar-save').onclick=saveAvatar;
    $('mqh-group-refresh').onclick=loadGroup;$('mqh-group-send').onclick=sendGroupText;
    $('mqh-group-text').addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendGroupText();}});$('mqh-group-record').onclick=()=>startRecording(sendGroupVoice,'mqh-group-status');$('mqh-group-stop').onclick=()=>stopRecording('mqh-group-status');$('mqh-group-upload').onclick=sendGroupFile;$('mqh-reports-refresh').onclick=loadReports;
    restoreCommunityView();
    loadMyProfile();loadInboxVoice();
  }
  async function saveAvatar(){
    const field=$('mqh-avatar-file'),file=field?.files?.[0];
    if(!file){status('mqh-profile-status','Da farko zaɓi hoto daga wayarka.');return;}
    const byMime={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif'};
    const byExt=String(file.name||'').toLowerCase().match(/\.(jpe?g|png|webp|gif)$/)?.[1];
    const ext=byMime[file.type]||(byExt==='jpeg'?'jpg':byExt);if(!ext){status('mqh-profile-status','A halin yanzu JPG, PNG, WEBP ko GIF kawai ake karɓa.');return;}
    const contentType=file.type||({jpg:'image/jpeg',png:'image/png',webp:'image/webp',gif:'image/gif'}[ext]);
    if(file.size>5*1024*1024){status('mqh-profile-status','Hoton ya wuce iyakar 5MB. Zaɓi hoto mafi ƙanƙanta.');return;}
    try{
      status('mqh-profile-status','Ana loda hoton Profile...');
      const path=`${user.id}/profile-${crypto.randomUUID()}.${ext}`;
      const {error:uploadError}=await client.storage.from('profile-photos').upload(path,file,{contentType,upsert:false});
      if(uploadError)throw uploadError;
      const {data}=client.storage.from('profile-photos').getPublicUrl(path);
      const avatarUrl=data?.publicUrl;if(!avatarUrl)throw new Error('Ba a samu hanyar hoton ba.');
      const {error:updateError}=await client.from('profiles').update({avatar_url:avatarUrl}).eq('user_id',user.id);
      if(updateError)throw updateError;
      field.value='';await loadMyProfile();status('mqh-profile-status','An sabunta hoton Profile cikin nasara.');
    }catch(e){status('mqh-profile-status','Ba a iya ajiye hoton ba: '+(e?.message||'An samu kuskure.'));}
  }
  async function loadInboxVoice(){
    if(inboxVoiceBusy||!user||!$('mqh-inbox-audio-list'))return;inboxVoiceBusy=true;const box=$('mqh-inbox-audio-list');box.textContent='Ana ɗauko saƙonni...';
    try{const {data,error}=await client.from('messages').select('id,sender_id,body,voice_path,voice_mime,voice_duration,created_at').eq('user_id',user.id).order('created_at',{ascending:true}).limit(200);if(error)throw error;if(!data?.length){box.textContent='Babu saƙonni tukuna. Za ka iya rubuta saƙo ko aika murya.';return;}const parts=[];for(const m of data){const mine=m.sender_id===user.id;let media='';if(m.voice_path){const url=await signedUrl('inbox-voice',m.voice_path);media=url?`<audio class="mqh-audio" controls preload="none" src="${esc(url)}"></audio>`:'<div class="mqh-meta">Ba a iya buɗe saƙon murya ba.</div>';}parts.push(`<article class="mqh-msg${mine?' mqh-own':''}"><div class="mqh-meta">${mine?'Kai':'Admin'} · ${esc(stamp(m.created_at))}</div>${m.body&&m.body!=='Saƙon murya'?`<div class="mqh-msg-body">${esc(m.body)}</div>`:''}${media}${m.voice_path?`<div class="mqh-meta">Tsawon saƙo: ${Number(m.voice_duration)||0} s</div>`:''}</article>`);}box.innerHTML=parts.join('');box.scrollTop=box.scrollHeight;}
    catch(e){box.textContent='Ba a iya ɗauko saƙonni ba: '+e.message;}finally{inboxVoiceBusy=false;}
  }
  async function sendInboxText(){const field=$('mqh-inbox-text'),body=field?.value.trim();if(!body)return;const btn=$('mqh-inbox-send');btn.disabled=true;status('mqh-inbox-audio-status','Ana aika saƙon rubutu...');try{const {error}=await client.from('messages').insert({user_id:user.id,sender_id:user.id,body});if(error)throw error;field.value='';status('mqh-inbox-audio-status','An aika saƙonka ga Admin.');await loadInboxVoice();}catch(e){status('mqh-inbox-audio-status','Ba a aika ba: '+e.message);}finally{btn.disabled=false;}}
  async function checkMembership(){const {data,error}=await client.from('group_members').select('user_id,status').eq('user_id',user.id).maybeSingle();if(error)throw error;return data;}
  async function loadGroup(){
    if(groupBusy||!user)return;groupBusy=true;const gate=$('mqh-group-gate'),content=$('mqh-group-content');gate.hidden=false;content.hidden=true;gate.textContent='Ana duba izinin shiga Group...';
    try{const member=await checkMembership();if(!member){gate.innerHTML='<p>Ba ka shiga Islam Group ba tukuna.</p><button id="mqh-join" class="mqh-btn" type="button">Shiga Islam Group</button><p class="mqh-meta">Group ɗin na masu rajista ne kawai.</p>';$('mqh-join').onclick=joinGroup;return;}if(member.status!=='active'){gate.textContent='Ba a ba wannan asusun damar shiga Group a yanzu ba. Idan kana ganin kuskure, tuntuɓi Admin ta Inbox.';return;}const {data:mod}=await client.rpc('is_group_moderator');moderator=mod===true;$('mqh-moderation').hidden=!moderator;gate.hidden=true;content.hidden=false;await Promise.all([loadAnnouncements(),loadGroupMessages()]);}
    catch(e){gate.textContent='Ba a iya buɗe Group ba: '+e.message;}finally{groupBusy=false;}
  }
  async function joinGroup(){status('mqh-group-gate','Ana shiga Group...');const {error}=await client.from('group_members').insert({user_id:user.id,status:'active'});if(error){status('mqh-group-gate','Ba a shiga ba: '+error.message);return;}await loadGroup();}
  async function loadAnnouncements(){const box=$('mqh-announcements');const {data,error}=await client.from('group_announcements').select('id,title,body,created_at').order('created_at',{ascending:false}).limit(10);if(error){box.textContent='Ba a iya ɗauko sanarwa ba: '+error.message;return;}box.innerHTML=data?.length?data.map(a=>`<article class="mqh-announcement"><strong>📢 ${esc(a.title)}</strong><div class="mqh-meta">Sanarwa · ${esc(stamp(a.created_at))}</div><div>${esc(a.body)}</div></article>`).join(''):'';}
  async function loadGroupMessages(){
    const box=$('mqh-group-feed');box.textContent='Ana ɗauko saƙonni...';
    const {data,error}=await client.from('group_messages').select('id,sender_id,body,created_at,voice_path,voice_mime,voice_duration,attachment_path,attachment_name,attachment_mime,attachment_size').order('created_at',{ascending:false}).limit(100);
    if(error){box.textContent='Ba a iya ɗauko saƙonni ba: '+error.message;return;}if(!data?.length){box.textContent='Babu saƙonni tukuna. Za ka iya fara tattaunawa cikin ladabi.';return;}
    const rows=data.slice().reverse();const profiles=await getProfiles(rows.map(m=>m.sender_id));const parts=[];
    for(const m of rows){const p=profiles[m.sender_id]||{};const name=p.display_name||'Memba';let media='';
      if(m.voice_path){const url=await signedUrl('islam-group-voice',m.voice_path);media=url?`<audio class="mqh-audio" controls preload="none" src="${esc(url)}"></audio>`:'<div class="mqh-meta">Ba a iya buɗe saƙon muryar ba.</div>';}
      if(m.attachment_path){const url=await signedUrl('islam-group-files',m.attachment_path);if(url&&String(m.attachment_mime||'').startsWith('image/'))media+=`<a href="${esc(url)}" target="_blank" rel="noopener"><img class="mqh-image-preview" src="${esc(url)}" alt="Hoton da aka aika a Group" loading="lazy"></a>`;else media+=url?`<a class="mqh-file" href="${esc(url)}" target="_blank" rel="noopener"><span class="mqh-file-icon">📄</span><span class="mqh-file-details"><span class="mqh-file-name">${esc(m.attachment_name||'Buɗe fayil')}</span><span class="mqh-file-size">${((Number(m.attachment_size)||0)/1024/1024).toFixed(2)} MB · Buɗe fayil</span></span></a>`:'<div class="mqh-meta">Ba a iya buɗe fayil ɗin ba.</div>';}
      parts.push(`<article class="mqh-msg${m.sender_id===user.id?' mqh-own':''}"><div class="mqh-msg-head">${avatarMarkup(name,p.avatar_url,true)}<div><div class="mqh-msg-author">${esc(name)}${m.sender_id===user.id?' (Kai)':''}</div><div class="mqh-msg-time">${esc(stamp(m.created_at))}</div></div></div><div class="mqh-msg-body">${esc(m.body)}</div>${media}${moderator?`<button class="mqh-btn mqh-danger" data-delete-group="${esc(m.id)}" type="button">Cire saƙo</button>`:''}<button class="mqh-btn mqh-alt" data-report-group="${esc(m.id)}" type="button">Yi rahoto</button></article>`);
    }
    box.innerHTML=parts.join('');box.scrollTop=box.scrollHeight;box.querySelectorAll('[data-report-group]').forEach(b=>b.onclick=()=>reportMessage(b.dataset.reportGroup));box.querySelectorAll('[data-delete-group]').forEach(b=>b.onclick=()=>deleteGroupMessage(b.dataset.deleteGroup));
  }
  async function sendGroupText(){const field=$('mqh-group-text'),body=field.value.trim();if(!body){status('mqh-group-status','Rubuta saƙo tukuna.');return;}if(body.length>2000){status('mqh-group-status','Saƙon ya wuce haruffa 2000.');return;}status('mqh-group-status','Ana aikawa...');const {error}=await client.from('group_messages').insert({sender_id:user.id,body});if(error){status('mqh-group-status','Ba a aika ba: '+error.message);return;}field.value='';status('mqh-group-status','An aika saƙo.');await loadGroupMessages();}
  async function sendGroupVoice(blob,seconds,mime){try{status('mqh-group-status','Ana aika saƙon murya...');const path=await uploadAudio('islam-group-voice',blob);const {error}=await client.from('group_messages').insert({sender_id:user.id,body:'Saƙon murya',voice_path:path,voice_mime:(mime||blob.type||'audio/webm').split(';')[0],voice_duration:seconds});if(error)throw error;status('mqh-group-status','An aika saƙon murya.');await loadGroupMessages();}catch(e){status('mqh-group-status','Ba a aika ba: '+e.message);}}
  async function sendGroupFile(){
    const field=$('mqh-group-file'),file=field?.files?.[0];if(!file){status('mqh-group-status','Zaɓi fayil tukuna. Idan ka zaɓa, sunansa zai bayyana a ƙasa.');return;}
    if(file.size===0){status('mqh-group-status','Fayil ɗin babu komai. Zaɓi wani fayil.');return;}if(file.size>10*1024*1024){status('mqh-group-status','Fayil ya wuce iyakar 10MB.');return;}
    const ext=(file.name.split('.').pop()||'').toLowerCase();const mimeByExt={pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',gif:'image/gif',txt:'text/plain',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',xls:'application/vnd.ms-excel',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',ppt:'application/vnd.ms-powerpoint',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation'};const contentType=mimeByExt[ext];
    if(!contentType){status('mqh-group-status','Ba a yarda da irin wannan fayil ba. Yi amfani da PDF, hoto, TXT, Word, Excel ko PowerPoint.');return;}
    try{status('mqh-group-status','Ana loda fayil... Kada ka rufe shafin.');const path=`${user.id}/${crypto.randomUUID()}.${ext}`;const {error:upErr}=await client.storage.from('islam-group-files').upload(path,file,{contentType,upsert:false});if(upErr)throw upErr;const {error}=await client.from('group_messages').insert({sender_id:user.id,body:'An aika fayil: '+file.name,attachment_path:path,attachment_name:file.name,attachment_mime:contentType,attachment_size:file.size});if(error)throw error;field.value='';$('mqh-file-name').textContent='Ba a zaɓi fayil ba tukuna.';status('mqh-group-status','An aika fayil cikin nasara.');await loadGroupMessages();}
    catch(e){status('mqh-group-status','Ba a aika ba: '+(e?.message||'An samu kuskure.'));}
  }
  async function reportMessage(messageId){const reason=window.prompt('Me ya sa kake bayar da rahoto? Kada ka saka bayanan sirri.');if(!reason)return;if(reason.trim().length<3){status('mqh-group-status','Bayani ya yi gajarta.');return;}const {error}=await client.from('group_reports').insert({message_id:messageId,reporter_id:user.id,reason:reason.trim().slice(0,500)});status('mqh-group-status',error?'Ba a aika rahoto ba: '+error.message:'An aika rahoto ga masu kula da Group.');}
  async function deleteGroupMessage(id){if(!moderator||!confirm('Kana son cire wannan saƙon daga Group?'))return;const {error}=await client.from('group_messages').delete().eq('id',id);status('mqh-group-status',error?'Ba a cire saƙon ba: '+error.message:'An cire saƙon.');if(!error)await loadGroupMessages();}
  async function loadReports(){const box=$('mqh-reports');box.textContent='Ana ɗauko rahotanni...';const {data,error}=await client.from('group_reports').select('id,message_id,reporter_id,reason,status,created_at').eq('status','pending').order('created_at',{ascending:true}).limit(100);if(error){box.textContent='Ba a iya ɗauko rahotanni ba: '+error.message;return;}if(!data?.length){box.textContent='Babu rahotanni da ke jiran dubawa.';return;}box.innerHTML=data.map(r=>`<article class="mqh-msg"><div class="mqh-meta">Rahoto · ${esc(stamp(r.created_at))}</div><p>${esc(r.reason)}</p><div class="mqh-meta">Message ID: ${esc(r.message_id)}</div><button class="mqh-btn" data-review="${esc(r.id)}" type="button">Yi alamar an duba</button></article>`).join('');box.querySelectorAll('[data-review]').forEach(b=>b.onclick=async()=>{const {error}=await client.from('group_reports').update({status:'reviewed',reviewed_by:user.id,reviewed_at:new Date().toISOString()}).eq('id',b.dataset.review);if(error){box.insertAdjacentText('afterbegin','Ba a sabunta rahoton ba: '+error.message);return;}await loadReports();});}
  function restoreCommunityView(){
    const section=$('mq-community');if(!section)return;
    const view=safeSession.get(VIEW_KEY)||'hub';
    const hub=$('mqh-hub'),inbox=$('mqh-inbox-view'),group=$('mqh-group-view');
    if(hub)hub.hidden=view!=='hub';if(inbox)inbox.hidden=view!=='inbox';if(group)group.hidden=view!=='group';
    if(view==='group'){
      const field=$('mqh-group-file'),file=field?.files?.[0],name=$('mqh-file-name');
      if(file&&name){safeSession.remove(PICK_PENDING_KEY);name.textContent=`An zaɓa: ${file.name} (${(file.size/1024/1024).toFixed(2)} MB)`;status('mqh-group-status','An dawo da zaɓin fayil. Danna Aika fayil.');}
      else if(safeSession.get(PICK_PENDING_KEY)==='1'){safeSession.remove(PICK_PENDING_KEY);if(name)name.textContent='Ba a zaɓi fayil ba tukuna.';status('mqh-group-status','Shafin ya sake buɗewa bayan ka fita zuwa Gallery. Android bai dawo da hoton ba; ka sake danna ＋ ka zaɓe shi.');}
      loadGroup();
      setTimeout(()=>section.scrollIntoView({block:'start',behavior:'auto'}),80);
    } else if(view==='inbox'){
      loadInboxVoice();
    }
  }
  let resumeQueued=false,authListenerReady=false;
  async function restoreCommunity(){if(resumeQueued)return;resumeQueued=true;setTimeout(async()=>{resumeQueued=false;try{const {data,error}=await client.auth.getSession();if(error)throw error;user=data.session?.user||null;if(user){renderShell();restoreCommunityView();}else $('mq-community')?.remove();}catch(e){console.warn('Community restore:',e.message);}},200);}
  function observeAuth(){if(!authListenerReady){authListenerReady=true;client.auth.onAuthStateChange((_event,session)=>{user=session?.user||null;if(user){renderShell();restoreCommunityView();}else $('mq-community')?.remove();});}window.addEventListener('pageshow',restoreCommunity);restoreCommunity();}
  function boot(){client=window.mqClient;addStyle();observeAuth();}
  waitForClient();
})();
