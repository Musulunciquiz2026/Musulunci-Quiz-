/* MUSULUNCI SOCIAL HUB — member profile + private inbox */
(()=>{'use strict';
 const $=id=>document.getElementById(id);
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const client=window.supabase.createClient('https://bucjshkhjbwwjsmkscvh.supabase.co','sb_publishable_jlTpL4QOUhiaFmCHGjCA2g_dBlJXkTw');
 const target=new URLSearchParams(location.search).get('user_id');
 let me=null, timer=null, memberName='Memba';
 const nameOf=p=>p?.display_name||'Memba';
 const dateOf=v=>{if(!v)return 'Ba a sani ba';const d=new Date(v);return Number.isNaN(d.getTime())?'Ba a sani ba':d.toLocaleDateString('ha-LY',{year:'numeric',month:'long',day:'numeric'});};
 const status=(msg)=>{const el=$('member-status');if(el)el.textContent=msg||'';};
 const fail=(msg)=>{$('member-card').innerHTML=`<div class="status error">${esc(msg)}</div><p style="margin:16px 0 0"><a class="button alt" href="./">Komawa gida</a></p>`;};
 function showProfile(){clearInterval(timer);$('member-profile-view').hidden=false;$('member-inbox-view').hidden=true;$('member-view-btn').classList.add('selected');$('member-inbox-btn').classList.remove('selected');}
 async function showInbox(){ $('member-profile-view').hidden=true;$('member-inbox-view').hidden=false;$('member-view-btn').classList.remove('selected');$('member-inbox-btn').classList.add('selected');await loadMessages();clearInterval(timer);timer=setInterval(loadMessages,5000); }
 async function loadMessages(){const feed=$('member-chat-feed');if(!feed||!me)return;const other=target;const {error:readError}=await client.from('direct_messages').update({read_at:new Date().toISOString()}).eq('sender_id',other).eq('recipient_id',me.id).is('read_at',null);if(readError){status('Ba a iya sabunta matsayin karantawa ba: '+readError.message);}
  const {data,error}=await client.from('direct_messages').select('id,sender_id,recipient_id,body,created_at,read_at').or(`and(sender_id.eq.${me.id},recipient_id.eq.${other}),and(sender_id.eq.${other},recipient_id.eq.${me.id})`).order('created_at',{ascending:true}).limit(300);
  if(error){feed.innerHTML=`<p class="status error">Ba a iya ɗauko saƙonni ba: ${esc(error.message)}</p>`;return;}
  feed.innerHTML=data?.length?data.map(m=>`<article class="bubble ${m.sender_id===me.id?'own':''}">${esc(m.body)}<small>${new Date(m.created_at).toLocaleString('ha-LY')} ${m.sender_id===me.id?(m.read_at?'· ✓✓ An karanta':'· ✓ An aika'):''}</small></article>`).join(''):'<p class="empty-chat">Babu saƙonni tukuna. Fara tattaunawa cikin ladabi.</p>';
  feed.scrollTop=feed.scrollHeight;
 }
 async function sendMessage(){const field=$('member-chat-text'),body=field?.value.trim(),btn=$('member-chat-send');if(!body)return;if(body.length>2000){status('Saƙon ya wuce haruffa 2000.');return;}btn.disabled=true;status('Ana aika saƙo...');const {error}=await client.from('direct_messages').insert({sender_id:me.id,recipient_id:target,body});btn.disabled=false;if(error){status('Ba a aika ba: '+error.message);return;}field.value='';status('An aika saƙo.');await loadMessages();}
 async function init(){
  if(!target){fail('Ba a bayar da adireshin Profile ba. Ka koma Abokai ka sake zaɓar memba.');return;}
  const {data:{user},error:authError}=await client.auth.getUser();if(authError||!user){fail('Dole ne ka shiga asusunka domin duba Profile na aboki.');return;}me=user;
  if(user.id===target){location.replace('./profile.html');return;}
  const {data:p,error}=await client.from('profiles').select('user_id,display_name,avatar_url,created_at').eq('user_id',target).maybeSingle();if(error)throw error;if(!p){fail('Ba a samu bayanan Profile ɗin wannan memba ba.');return;}
  const a=user.id<target?user.id:target,b=user.id<target?target:user.id;
  const {data:friendship,error:friendError}=await client.from('friendships').select('created_at').eq('user_a',a).eq('user_b',b).maybeSingle();if(friendError)throw friendError;
  memberName=nameOf(p);const initial=[...memberName.trim()][0]?.toUpperCase()||'M';const avatar=p.avatar_url?`<img src="${esc(p.avatar_url)}" alt="Hoton ${esc(memberName)}">`:esc(initial);
  $('member-card').innerHTML=`<div id="member-profile-view"><div class="identity"><div class="avatar">${avatar}</div><div><h1 class="name">${esc(memberName)}</h1><p class="meta">Memba na MUSULUNCI SOCIAL HUB</p>${friendship?'<span class="friend">✓ Abokai</span>':'<span class="friend">Memba na manhajar</span>'}</div></div><div class="rule"></div><p class="about">Wannan shi ne Profile na memba a MUSULUNCI SOCIAL HUB. Ku ci gaba da sadarwa cikin ladabi da mutunta juna.</p><p class="meta">Ya shiga manhajar: ${esc(dateOf(p.created_at))}</p></div><div id="member-inbox-view" hidden><div class="inbox-title"><strong>Inbox — ${esc(memberName)}</strong><span>Saƙonni na sirri tsakanin abokai</span></div><div id="member-chat-feed" class="chat-feed" aria-live="polite">Ana ɗauko saƙonni...</div><div class="chat-compose"><textarea id="member-chat-text" rows="2" maxlength="2000" placeholder="Rubuta saƙonka..."></textarea><button id="member-chat-send" type="button">Aika</button></div></div><div id="member-status" class="member-status" role="status"></div><div class="rule"></div><nav class="member-actions"><button class="button selected" id="member-view-btn" type="button">VIEW PROFILE</button><button class="button alt" id="member-inbox-btn" type="button">INBOX</button></nav>`;
  $('member-view-btn').addEventListener('click',showProfile);$('member-inbox-btn').addEventListener('click',()=>{if(!friendship){status('Sai kun zama abokai kafin amfani da Inbox.');return;}showInbox();});$('member-chat-send').addEventListener('click',sendMessage);if(!friendship){$('member-inbox-btn').disabled=true;$('member-inbox-btn').title='Sai kun zama abokai kafin tattaunawa';$('member-inbox-btn').classList.add('alt');}
  if(new URLSearchParams(location.search).get('view')==='inbox'&&friendship)await showInbox();
 }
 init().catch(e=>fail('An samu matsala wajen buɗe Profile: '+(e?.message||'A sake gwadawa.')));
 window.addEventListener('pagehide',()=>clearInterval(timer));
})();
