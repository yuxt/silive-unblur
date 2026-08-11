# SILive Unblur

A small Chrome/Edge Manifest V3 extension that overrides the CSS blur on SILive article paragraphs already rendered by `silive.com` and restores normal text selection/copying.

It does not retrieve text or media that the page did not deliver to the browser.

## Install in Chrome

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this `SILive unblur` folder.
5. Open or reload a SILive article.

For Edge, follow the same steps at `edge://extensions`.

Click the toolbar icon to turn the extension on or off. The preference is saved for future SILive pages.

## Files

- `manifest.json` — extension configuration and narrowly scoped permissions.
- `content.js` — applies the saved on/off preference and preserves normal browser copy behavior.
- `unblur.css` — overrides `filter` and `user-select` only on `.article__paragraph--blur`.
- `popup.*` — toolbar toggle and status.
