/* MUSULUNCI SOCIAL HUB — reliable member profile navigation + recording waveform */
(() => {
  'use strict';

  // Capture the profile click before older inline handlers; navigate to the public member page.
  document.addEventListener('click', event => {
    const button = event.target && event.target.closest ? event.target.closest('[data-profile]') : null;
    if (!button) return;
    const userId = button.getAttribute('data-profile');
    if (!userId) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
    const target = new URL('./member.html', document.baseURI);
    target.searchParams.set('user_id', userId);
    window.location.assign(target.href);
  }, true);

  const style = document.createElement('style');
  style.textContent = `
    .mqh-recording-ui{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:9px 11px;margin:6px 0;border:1px solid #e4b6b1;border-radius:13px;background:#fff6f4;color:#8b3024;font-size:13px;font-weight:750}
    .mqh-rec-dot{width:9px;height:9px;border-radius:50%;background:#d93636;display:inline-block;animation:mqh-rec-pulse 1s infinite}
    .mqh-rec-clock{font-variant-numeric:tabular-nums;font-weight:850;min-width:42px}
    .mqh-wave{height:28px;display:flex;align-items:center;gap:3px;flex:1;min-width:100px;justify-content:center}
    .mqh-wave i{display:block;width:3px;height:7px;border-radius:5px;background:#168653;animation:mqh-wave 750ms ease-in-out infinite alternate;transform-origin:center}
    .mqh-wave i:nth-child(3n){animation-delay:-.48s}.mqh-wave i:nth-child(3n+1){animation-delay:-.22s}.mqh-wave i:nth-child(4n){animation-duration:560ms}
    @keyframes mqh-wave{from{height:5px;opacity:.55}to{height:25px;opacity:1}}
    @keyframes mqh-rec-pulse{50%{opacity:.25;transform:scale(.8)}}
    @media(prefers-reduced-motion:reduce){.mqh-wave i,.mqh-rec-dot{animation:none}}
  `;
  document.head.appendChild(style);

  const timers = new WeakMap();
  const barMarkup = Array.from({length:25}, () => '<i></i>').join('');

  function updateRecordingStatus(element) {
    if (!element) return;
    if (element.querySelector('.mqh-recording-ui')) return;
    const current = element.textContent || '';
    if (current.includes('Ana ɗaukar murya')) {
      if (element.dataset.mqhRecording === '1') return;
      element.dataset.mqhRecording = '1';
      const started = Date.now();
      element.innerHTML = `<span class="mqh-recording-ui" role="status" aria-live="polite"><span class="mqh-rec-dot"></span><span>REC · Ana nadar murya</span><span class="mqh-wave" aria-hidden="true">${barMarkup}</span><span class="mqh-rec-clock">00:00</span></span>`;
      const clock = element.querySelector('.mqh-rec-clock');
      const timer = window.setInterval(() => {
        if (!clock || !element.isConnected) { window.clearInterval(timer); return; }
        const seconds = Math.floor((Date.now() - started) / 1000);
        clock.textContent = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
      }, 250);
      timers.set(element, timer);
      return;
    }
    if (element.dataset.mqhRecording === '1') {
      element.dataset.mqhRecording = '0';
      const timer = timers.get(element);
      if (timer) window.clearInterval(timer);
    }
  }

  function scan() {
    ['mqh-group-status', 'mqh-inbox-audio-status'].forEach(id => updateRecordingStatus(document.getElementById(id)));
  }

  const observer = new MutationObserver(scan);
  observer.observe(document.documentElement, {subtree:true, childList:true, characterData:true});
  scan();
})();
