// ==UserScript==
// @name         HLTV Player Mod for AG Community
// @namespace    https://github.com/zz1000-god/hltv-player-agcommunity-mod
// @version      1.0.6
// @updateURL    https://raw.githubusercontent.com/zz1000-god/hltv-player-agcommunity-mod/main/hltv-player-agcommunity-mod.user.js
// @downloadURL  https://raw.githubusercontent.com/zz1000-god/hltv-player-agcommunity-mod/main/hltv-player-agcommunity-mod.user.js
// @description  Loads the Kv4sMan HLTV player fixes, camera modes, FPS counter, and admin diagnostics.
// @author       Kv4sMan
// @match        https://agcommunity.ru/*
// @match        https://www.agcommunity.ru/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  // Versioned player assets are served with module-compatible MIME and CORS headers.
  const release = 'https://cdn.jsdelivr.net/gh/zz1000-god/hltv-player-agcommunity-mod@v1.0.6';
  const originalPlayerModule = '/demo-viewer/hlviewer.js?v=agvitals-ammo-v4';

  // Redirect the site's dynamic import before its application modules start.
  const importMap = document.createElement('script');
  importMap.type = 'importmap';
  importMap.textContent = JSON.stringify({
    imports: {
      [originalPlayerModule]: `${release}/hlviewer.js`
    }
  });
  (document.head || document.documentElement).prepend(importMap);

  const addStylesheet = () => {
    if (document.querySelector('link[data-hltv-player-mod]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${release}/hlviewer-local.css`;
    link.dataset.hltvPlayerMod = 'true';
    (document.head || document.documentElement).appendChild(link);
  };

  if (document.head) addStylesheet();
  else new MutationObserver((_, observer) => {
    if (!document.head) return;
    addStylesheet();
    observer.disconnect();
  }).observe(document.documentElement, { childList: true, subtree: true });
})();





