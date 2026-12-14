# HLTV Player Mod for AG Community

Tampermonkey distribution of the modified HLTV demo viewer by Kv4sMan.

## Included changes

- GoldSrc-style player animation interpolation fixes
- Lock Chase Cam and Free Chase Cam
- FOV setting with a default of 110
- FPS display in fullscreen and an optional Admin diagnostics panel
- Player performance improvements and related UI fixes

## Publish with GitHub Pages

1. Push the contents of this repository to the `main` branch.
2. In GitHub, open **Settings → Pages** and select **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Wait for Pages to publish `https://zz1000-god.github.io/hltv-player-agcommunity-mod/`.
4. Install Tampermonkey and open this link to install the userscript:
   `https://raw.githubusercontent.com/zz1000-god/hltv-player-agcommunity-mod/main/hltv-player-agcommunity-mod.user.js`

The userscript redirects the site's current player module URL to `hlviewer.js` in this repository and loads `hlviewer-local.css` from the same Pages site. The HTML import map must run before the site's player module is imported. If the site changes its player URL/version query, update `originalPlayerModule` in the userscript accordingly.

## Update the player build

Build from `hlviewer-src` with `npm run build`, then copy the generated `hlviewer.js` and `hlviewer-local.css` into the repository root and push the changes. Keep the userscript and these two files together in the published Pages branch.

## Browser requirements

The browser must support import maps and allow Tampermonkey to inject the import map at document start. The hosted JavaScript module must be served with cross-origin module access enabled (GitHub Pages supports static cross-origin requests).
