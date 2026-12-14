# HLTV Player Mod for AG Community

Tampermonkey distribution of the modified HLTV demo viewer by Kv4sMan.

## Included changes

- GoldSrc-style player animation interpolation fixes
- Lock Chase Cam and Free Chase Cam
- FOV setting with a default of 110
- FPS display in fullscreen and an optional Admin diagnostics panel
- Player performance improvements and related UI fixes

## Install

1. Install Tampermonkey in Firefox, Edge, or Chrome.
2. Open this link and confirm installation:
   https://raw.githubusercontent.com/zz1000-god/hltv-player-agcommunity-mod/main/hltv-player-agcommunity-mod.user.js
3. Open a demo page on `agcommunity.ru` and reload it.

The userscript redirects the site's current player module URL to the modified ES module hosted on jsDelivr and loads its stylesheet. The module URL in the script currently targets the site's `agvitals-ammo-v4` player version. If the site changes that URL/version, update `originalPlayerModule` in the userscript.

## Update the player build

Build from `hlviewer-src` with `npm run build`, then replace `hlviewer.js` and `hlviewer-local.css` in this repository with the generated files and push the changes to `main`. Tampermonkey can update the userscript from its raw GitHub `@updateURL`; the player files are served by jsDelivr from this repository.

## Compatibility

The browser must support import maps and allow Tampermonkey to inject the import map at document start. The module is served with JavaScript MIME type and cross-origin access through jsDelivr.
