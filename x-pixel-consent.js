/* X conversion tracking — standalone pages, only after consent. */
(() => {
  'use strict';
  const key = 'bj:consent:v2';
  const it = document.documentElement.lang.toLowerCase().startsWith('it');
  const book = location.hostname === '22.bjbeyond.it' || !!document.querySelector('link[rel="canonical"][href^="https://22.bjbeyond.it/"]');
  const policy = book ? 'https://bjbeyond.it/cookie-policy/' : '/cookie-policy/';
  const label = it ? {title:'Cookie pubblicitari',body:'Solo con il tuo consenso, il pixel X misura le visite e le campagne pubblicitarie. Puoi cambiare scelta in qualsiasi momento.',yes:'Accetta',no:'Rifiuta',prefs:'Preferenze cookie',policy:'Informativa cookie'} : {title:'Advertising cookies',body:'Only with your consent, the X pixel measures visits and advertising campaigns. You can change your choice at any time.',yes:'Accept',no:'Decline',prefs:'Cookie preferences',policy:'Cookie policy'};
  if (!book) label.body = it ? 'Solo con il tuo consenso, Google Analytics, Meta e X misurano le visite e le campagne pubblicitarie. Puoi cambiare scelta in qualsiasi momento.' : 'Only with your consent, Google Analytics, Meta and X measure visits and advertising campaigns. You can change your choice at any time.';
  let status = 'unknown';
  try { const saved = localStorage.getItem(key); if (saved === 'granted' || saved === 'denied') status = saved; } catch {}
  let started = false;
  function start() {
    if (started || status !== 'granted') return;
    started = true;
    /* X conversion tracking base code */
    !function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
twq('config','r6izg');
    /* End X conversion tracking base code */
  }
  function button(text, fn) { const b=document.createElement('button'); b.type='button'; b.textContent=text; b.style.cssText='font:inherit;padding:.65rem .9rem;border:1px solid currentColor;background:#17171b;color:#fff;cursor:pointer;border-radius:.3rem;'; b.addEventListener('click',fn); return b; }
  const box=document.createElement('section'); box.hidden=true; box.setAttribute('role','dialog'); box.setAttribute('aria-label',label.title); box.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:2147483647;padding:1rem;background:#17171b;color:#fff;border-top:1px solid #999;font:15px/1.5 system-ui,sans-serif;box-shadow:0 -4px 20px #0005;';
  const title=document.createElement('strong'); title.textContent=label.title;
  const p=document.createElement('p'); p.textContent=label.body+' ';
  const a=document.createElement('a'); a.href=policy; a.textContent=label.policy; a.style.color='inherit'; p.append(a);
  const actions=document.createElement('div'); actions.style.cssText='display:flex;gap:.6rem;flex-wrap:wrap;';
  function choose(choice) {
    const wasStarted=started; status=choice;
    try { localStorage.setItem(key,choice); } catch { if(choice==='denied') { try { localStorage.removeItem(key); } catch {} } }
    box.hidden=true;
    if (choice==='granted') start();
    else if (wasStarted) location.reload();
  }
  actions.append(button(label.no,()=>choose('denied')),button(label.yes,()=>choose('granted')));
  box.append(title,p,actions);
  document.body.append(box);
  const prefs=button(label.prefs,()=>{box.hidden=false;});
  (document.querySelector('footer') || document.body).append(prefs);
  if(status==='unknown') box.hidden=false;
  if(status==='granted') start();
  window.addEventListener('storage',e=>{ if(e.key!==key && e.key!==null)return; if(started && e.newValue!=='granted')location.reload(); });
})();
