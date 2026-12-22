# Kazuya's Photo Booth

A small browser-based photo booth made with HTML, CSS, and vanilla JavaScript.

## Run locally
1. Extract the ZIP file.
2. Open the project folder in VS Code.
3. Start a local server. For example, install/use the VS Code **Live Server** extension and choose **Open with Live Server** on `index.html`.
4. Allow camera access in the browser.

Camera access generally requires `localhost` or HTTPS; opening `index.html` directly as a `file://` URL may not work.

## Login
- Username: `kazuya`
- Password: `jessica vania theola`

The login is only a front-end gate for a personal demo. Credentials are stored in `script.js` and can be seen by anyone who can inspect the source. Do not use this as secure authentication for a public website.

## Add your own frames
- Prepare up to 3 PNG files with transparent backgrounds.
- Each PNG should be the same aspect ratio as the photo preview (4:3 works well).
- Keep the centre mostly transparent and put decorative artwork around the edges/corners. The artwork can overlap slightly into the photo area.
- In the app, use **Upload your 3 frame designs (PNG)** and select your designs. They are applied as overlays to the preview and final downloaded collage.

The project currently uses temporary decorative swatches until you upload your own frame PNGs.

## Memories page
After login, the app opens a romantic memories interlude before the Photo Booth. Select exactly 10 images using the upload control; the slideshow displays two images at a time, advances every 4 seconds through five pairs, and loops. Click **Continue to Photo Booth** to proceed. Without uploads, numbered placeholders are shown.
