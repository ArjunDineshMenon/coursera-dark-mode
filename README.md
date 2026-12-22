# Dark Mode for Coursera!

This extension gives Coursera a dark theme for lessons, transcripts, summaries, and other pages on `coursera.org`. It starts off, remembers your choice in the current browser profile, and updates open Coursera tabs when you toggle it. The theme engine recolors page styles and keeps video and photos in their original colors.

## Install in Chrome, Edge, or Brave!

1. Open your browser’s extensions page by entering `chrome://extensions`, `edge://extensions`, or `brave://extensions` in the address bar.
2. Turn on **Developer mode** and choose **Load unpacked**.
3. Select this folder, which contains `manifest.json`.
4. Refresh any Coursera tabs that were open before installation. Open **Dark Mode for Coursera** from the browser’s extensions menu and turn on **Dark mode**.

The extension saves only your toggle preference. The theme engine runs locally and may re-read stylesheet and image URLs already referenced by the page to calculate colors. It sends no analytics.

Some embedded content comes from sites outside Coursera and follows its own theme.

## Theme engine!

Thi!s project bundles the MIT-licensed [Dark Reader API](https://github.com/darkreader/darkreader), version 4.9.135, from the `darkreader` npm package. The bundled copy uses a local messaging object for its internal resource requests so it leaves the browser runtime API intact. See [the bundled license](vendor/LICENSE).
