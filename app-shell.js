/* MUSULUNCI QUIZ HUB — app-style bottom navigation */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const tabs = [...document.querySelectorAll('[data-app-tab]')];
  const mark = name => tabs.forEach(t => t.classList.toggle('is-active', t.dataset.appTab === name));
  const goTop = id => { const el = $(id); if (el) el.scrollIntoView({behavior:'smooth',block:'start'}); };
  tabs.forEach(tab => tab.addEventListener('click', event => {
    const name = tab.dataset.appTab;
    if (name === 'profile') { mark(name); return; }
    event.preventDefault();
    mark(name);
    if (name === 'home') {
      $('mqh-group-back')?.click();
      $('mqh-inbox-back')?.click();
      ['home-screen','quiz-screen','result-screen','about-screen'].forEach(id => $(id)?.classList.toggle('hidden', id !== 'home-screen'));
      goTop('home-screen');
      return;
    }
    if (name === 'quiz') { $('start-button')?.click(); goTop('home-screen'); return; }
    if (name === 'friends') { if (window.mqOpenFriends) window.mqOpenFriends(); else { goTop('mq-auth'); } return; }
    const target = name === 'group' ? 'mqh-open-group' : 'mqh-open-inbox';
    const button = $(target);
    if (button) {
      button.click();
      goTop('mq-community');
    } else {
      goTop('mq-auth');
      const status = $('mq-auth-status');
      if (status) status.textContent = 'Da fatan za ka shiga asusunka domin amfani da wannan sashe.';
    }
  }));
  const observer = new MutationObserver(() => {
    if ($('mq-community')) observer.disconnect();
  });
  observer.observe(document.body,{childList:true,subtree:true});
})();
