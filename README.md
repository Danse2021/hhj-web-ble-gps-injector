# HHJ Web-BLE GPS Injector - Offline Clone

- Original page: `https://hhj.ieb.app`
- Clone date: 2026-08-15

## Contents

This is a static, self-contained clone of the source page. It can be opened directly through `index.html`; no build step or web server is required. The original inline styles and application logic have been extracted into `css/styles.css` and `js/app.js`.

All runtime page dependencies are local:

- Leaflet 1.9.4 is stored in `css/leaflet.css` and `js/leaflet.js`.
- Leaflet marker and control images are in `images/`.
- The map uses OpenStreetMap's online tile service and retains its required on-map attribution.
- The Cloudflare analytics beacon was removed.

## Offline behavior

The page's original address search depended on an external API. To keep this clone free of search-service hotlinks, address search shows an offline message and coordinates can be entered directly. The OpenStreetMap map tile service remains online by request. Coordinate entry, map clicks, track controls, language selection, and Web Bluetooth device interaction remain in the local application.

## Attribution

The bundled map tiles are derived from OpenStreetMap data and retain the on-map attribution. Leaflet is distributed under the BSD 2-Clause license.
