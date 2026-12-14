// ==UserScript==
// @name         HLTV Player Mod for AG Community
// @namespace    https://github.com/zz1000-god/hltv-player-agcommunity-mod
// @version      1.0.0
// @description  Loads the Kv4sMan HLTV player fixes, camera modes, FPS counter, and admin diagnostics.
// @author       Kv4sMan
// @match        https://agcommunity.ru/*
// @match        https://www.agcommunity.ru/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  // Host this repository with GitHub Pages (root of the main branch).
  const release = 'https://zz1000-god.github.io/hltv-player-agcommunity-mod';
  const originalPlayerModule = '/demo-viewer/hlviewer.js?v=agvitals-ammo-v4';

  // The site imports its player dynamically. An import map redirects that exact
  // module URL to this repository's modified ES module before the app starts.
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
