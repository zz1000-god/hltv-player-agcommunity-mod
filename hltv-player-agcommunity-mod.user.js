// ==UserScript==
// @name         HLTV Player Mod for AG Community
// @namespace    https://github.com/zz1000-god/hltv-player-agcommunity-mod
// @version      1.0.7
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

  const release = 'https://cdn.jsdelivr.net/gh/zz1000-god/hltv-player-agcommunity-mod@v1.0.7';
  const originalPlayerModule = '/demo-viewer/hlviewer.js?v=agvitals-ammo-v4';

  // Keep this lightweight mapping available before the site's lazy player import.
  const importMap = document.createElement('script');
  importMap.type = 'importmap';
  importMap.textContent = JSON.stringify({
    imports: {
      [originalPlayerModule]: `${release}/hlviewer.js`
    }
  });
  (document.head || document.documentElement).prepend(importMap);

  // Do not make ordinary AG Community pages wait for the player's stylesheet.
  const addStylesheetWhenPlayerExists = () => {
    if (!document.querySelector('.hlv-app')) return false;
    if (!document.querySelector('link[data-hltv-player-mod]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = `${release}/hlviewer-local.css`;
      link.dataset.hltvPlayerMod = 'true';
      (document.head || document.documentElement).appendChild(link);
    }
    return true;
  };

  if (addStylesheetWhenPlayerExists()) return;
  const observePlayer = () => {
    if (!document.documentElement) {
      requestAnimationFrame(observePlayer);
      return;
    }
    const observer = new MutationObserver(() => {
      if (addStylesheetWhenPlayerExists()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    addStylesheetWhenPlayerExists();
  };
  observePlayer();
})();
