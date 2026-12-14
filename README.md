# HLTV Player Mod for AG Community

Tampermonkey distribution of the modified HLTV demo viewer by Kv4sMan.

## Included changes

- GoldSrc-style player animation interpolation fixes
- Lock Chase Cam and Free Chase Cam
- FOV setting with a default of 110
- FPS display in fullscreen and an optional Admin diagnostics panel with a live 12-second FPS graph and refreshable renderer/cache metrics
- Rendering optimizations: bounded caches, spatially indexed light sampling, reduced per-frame DOM reads and allocations

## Install

1. Install Tampermonkey in Firefox, Edge, or Chrome.
2. Open the latest release userscript and confirm installation:
   https://github.com/zz1000-god/hltv-player-agcommunity-mod/releases/latest/download/hltv-player-agcommunity-mod.user.js
3. Open or reload a match page on `agcommunity.ru`.

The userscript changes only `/matches/...` pages so it cannot affect loading on the rest of the site. If you navigate to a match through the site's client-side routing and the mod does not appear, reload that match page once. The stylesheet is requested only after the player appears.

The import-map key currently targets `/demo-viewer/hlviewer.js?v=agvitals-ammo-v4`. If the site changes this versioned URL, update `originalPlayerModule` in the userscript.

Tampermonkey checks the latest GitHub Release through `@updateURL` and downloads the attached userscript. Pushing a `vX.Y.Z` tag creates a release and attaches the userscript automatically.

## Update the player build

Build from `hlviewer-src` with `npm run build`, then replace `hlviewer.js` and `hlviewer-local.css` in this repository with the generated files. Update the userscript version and its jsDelivr tag, commit the files, and push the same commit with a matching `vX.Y.Z` tag. Tampermonkey updates the userscript from its raw GitHub `@updateURL`.

## Compatibility

The browser must support import maps and allow Tampermonkey to inject the import map at document start. The player module is served by jsDelivr with JavaScript MIME type and cross-origin access.

Admin diagnostics are hidden by default. Right-click the player and choose **Admin diagnostics** to inspect browser/GPU/frame timing, cache pressure, and failed asset loads.
