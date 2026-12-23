# brosix
📺 Watch Anything, brosix

## Remote browser

Open `https://sputed.github.io/brosix/#browser` and connect to a separately hosted Brosix Browser service. The service runs Chromium and streams its screen to the page over an authenticated WebSocket; it does not use an iframe or execute visited websites on the Brosix site. Navigation, search, mouse, keyboard, scrolling, and browser history are supported. Audio, file downloads, and file uploads are not streamed.

The browser service is not hosted by GitHub Pages. Deploy it on a trusted machine with Docker and a public DNS name:

1. Generate a private access token with `openssl rand -hex 32` and keep the value to enter in the site.
2. From this repository, build the service image with `docker build -t brosix-browser ./browser-service`.
3. Run the service behind a TLS reverse proxy (for example, Caddy). Keep port 3000 private; do not expose it directly to the internet:

   ```sh
   docker run --detach --restart unless-stopped --name brosix-browser \
     --shm-size=1g \
     --publish 127.0.0.1:3000:3000 \
     --env BROWSER_TOKEN='YOUR_GENERATED_TOKEN' \
     --env BROWSER_ALLOWED_ORIGINS='https://sputed.github.io' \
     brosix-browser
   ```

   Replace `YOUR_GENERATED_TOKEN` with the token generated in step 1.

   A minimal Caddy site for `browser.example.com` is:

   ```text
   browser.example.com {
     reverse_proxy 127.0.0.1:3000
   }
   ```

4. Visit `#browser`, enter `wss://browser.example.com/session` and the generated token, then connect. The endpoint must use TLS when the Brosix site is accessed over HTTPS.

The service defaults to listening on localhost, requires a token of at least 32 characters, checks the browser page's origin, and limits concurrent sessions. Keep the token private and the service behind TLS and a firewall. A browser session can access the network available to the machine hosting Chromium, so deploy it only on a trusted, appropriately isolated host.

For local development, install the service dependencies and Chromium from `browser-service`, start it with a private `BROWSER_TOKEN`, then serve the website on `http://localhost:8000`. Connect to `ws://localhost:3000/session`.
