/* MUSULUNCI SOCIAL HUB — public friend profile page */
(()=>{'use strict';
 const $=id=>document.getElementById(id);
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const client=window.supabase.createClient('https://bucjshkhjbwwjsmkscvh.supabase.co','sb_publishable_jlTpL4QOUhiaFmCHGjCA2g_dBlJXkTw');
 const target=new URLSearchParams(location.search).get('user_id');
 const nameOf=p=>p?.display_name||'Memba';
 const dateOf=v=>{if(!v)return 'Ba a sani ba';const d=new Date(v);return Number.isNaN(d.getTime())?'Ba a sani ba':d.toLocaleDateString('ha-LY',{year:'numeric',month:'long',day:'numeric'});};
 const fail=(msg)=>{$('member-card').innerHTML=`<div class="status error">${esc(msg)}</div><p style="margin:16px 0 0"><a class="button alt" href="./">Komawa gida</a></p>`;};
 async function init(){
  if(!target){fail('Ba a bayar da adireshin Profile ba. Ka koma shafin Abokai ka sake zaɓar memba.');return;}
  const {data:{user},error:authError}=await client.auth.getUser();
  if(authError||!user){fail('Dole ne ka shiga asusunka domin duba Profile na aboki.');return;}
  if(user.id===target){location.replace('./profile.html');return;}
  const a=user.id<target?user.id:target,b=user.id<target?target:user.id;
  const {data:friendship,error:friendError}=await client.from('friendships').select('created_at').eq('user_a',a).eq('user_b',b).maybeSingle();
  if(friendError)throw friendError;
  if(!friendship){fail('Wannan cikakken Profile na abokai ne kawai. Ku fara zama abokai kafin buɗe shi.');return;}
  const {data:p,error}=await client.from('profiles').select('user_id,display_name,avatar_url,created_at').eq('user_id',target).maybeSingle();
  if(error)throw error;
  if(!p){fail('Ba a samu bayanan Profile ɗin wannan memba ba.');return;}
  const n=nameOf(p),initial=[...n.trim()][0]?.toUpperCase()||'M';
  const avatar=p.avatar_url?`<img src="${esc(p.avatar_url)}" alt="Hoton ${esc(n)}">`:esc(initial);
  $('member-card').innerHTML=`<div class="identity"><div class="avatar">${avatar}</div><div><h1 class="name">${esc(n)}</h1><p class="meta">Memba na MUSULUNCI SOCIAL HUB</p><span class="friend">✓ Abokai</span></div></div><div class="rule"></div><p class="about">Wannan shi ne Profile na memba a MUSULUNCI SOCIAL HUB. Ku ci gaba da sadarwa cikin ladabi da mutunta juna.</p><p class="meta">Ya shiga manhajar: ${esc(dateOf(p.created_at))}</p><div class="rule"></div><div class="actions"><button class="button" id="member-chat" type="button">Tattauna da ${esc(n)}</button><a class="button alt" href="./">Komawa gida</a></div>`;
  $('member-chat').addEventListener('click',()=>{location.href='./?friend='+encodeURIComponent(target);});
 }
 init().catch(e=>fail('An samu matsala wajen buɗe Profile: '+(e?.message||'A sake gwadawa.')));
})();
