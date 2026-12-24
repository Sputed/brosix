# brosix

Watch anything from the brosix channel browser.

## Features

- Search, category filters, favorites, and sorting
- Recently watched channel history
- Theater, TV navigation, fullscreen, and reduced-motion modes
- Light and dark themes
- Deep-linkable stream URLs and share/copy controls
- Installable PWA with an offline app shell
- Restricted Rust desktop browser for the two Brosix views

## Run the web app

Serve the repository with any static server, for example:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Run the Rust browser

```bash
cargo run
```

Launch directly into Tim Streams:

```bash
cargo run -- --tim
```

The desktop app contains a webview with navigation buttons for the Brosix homepage and Tim Streams view. Top-level navigation only permits `https://sputed.github.io/brosix/` and `https://sputed.github.io/brosix/#tim`; popups are blocked while embedded channel content can still load. On Linux, install GTK and WebKitGTK development packages before building.
