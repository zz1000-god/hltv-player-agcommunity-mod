# HLTV Player Mod for AG Community

Tampermonkey distribution of the modified HLTV demo viewer by Kv4sMan.

## Included changes

- GoldSrc-style player animation interpolation fixes
- Lock Chase Cam and Free Chase Cam
- World FOV setting with a default of 110; viewmodel uses the game projection by default and can be overridden
- FPS display in fullscreen and an optional Admin diagnostics panel with a live 12-second FPS graph and refreshable renderer/cache metrics
- Optional weapon bob toggle
- Paused, background, and offscreen player instances stop rendering and background UI timers
- Rendering optimizations: bounded caches, spatially indexed light sampling, reduced per-frame DOM reads and allocations
- Match overview map uses a cached static layer and a lightweight animated player-marker layer
- GoldSrc render order for translucent sprites and beams, so depth-tested effects correctly composite with player models
- Shows the loaded player build version in the right-click menu for update verification
- Intercepts the current versioned `hlviewer-smooth.js` module URL used by AG Community

## Install

1. Install Tampermonkey in Firefox, Edge, or Chrome.
2. Open the latest release userscript and confirm installation:
   https://github.com/zz1000-god/hltv-player-agcommunity-mod/releases/latest/download/hltv-player-agcommunity-mod.user.js
3. Open or reload a match page on `agcommunity.ru`.

The userscript installs its import map on AG Community pages so the player module is replaced even when the site navigates to a match client-side. The stylesheet is requested only after the player appears.

The import-map key currently targets `/demo-viewer/hlviewer.js?v=agvitals-ammo-v4`. If the site changes this versioned URL, update `originalPlayerModule` in the userscript.

Tampermonkey checks the latest GitHub Release through `@updateURL` and downloads the attached userscript. Pushing a `vX.Y.Z` tag creates a release and attaches the userscript automatically.

## Update the player build

Build from `hlviewer-src` with `npm run build`, then replace `hlviewer.js` and `hlviewer-local.css` in this repository with the generated files. Update the userscript version and its jsDelivr tag, commit the files, and push the same commit with a matching `vX.Y.Z` tag. Tampermonkey updates the userscript from its raw GitHub `@updateURL`.

## Compatibility

The browser must support import maps and allow Tampermonkey to inject the import map at document start. The player module is served by jsDelivr with JavaScript MIME type and cross-origin access.

Admin diagnostics are hidden by default. Right-click the player and choose **Admin diagnostics** to inspect browser/GPU/frame timing, cache pressure, and failed asset loads.
