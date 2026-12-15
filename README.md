# Amal K Aji · 3D Developer Portfolio

A scroll-driven 3D gamer room in red and violet. Scroll to fly the camera through the room:
Home → About (laptop) → Projects (big wall screen) → Certificates (framed wall) → Contact (phone).

## Run it
- Double-click `index.html` (works offline, everything is bundled), or
- serve the folder: `python3 -m http.server` then open http://localhost:8000

## Deploy
Upload the whole folder to GitHub Pages (replace the old site files). `google7e6e61343859e184.html` is kept for Search Console verification.

## Structure
- `index.html` page markup
- `css/style.css` UI, nav, captions, custom cursor (blue pointer, green + border on click)
- `js/main.js` scene, camera path, content (projects, certificates, timeline, contact)
- `js/three.min.js` three.js r128 (local copy)
- `js/photo-data.js` your photo embedded for the laptop screen texture
- `assets/` photo, resume PDF, fonts (Orbitron, Rajdhani)

## Edit your content
Open `js/main.js`. The `projects`, `certs` and `timeline` arrays at the top hold all text.
Phone details are in `drawPhone()`, the contact buttons are in `index.html`.

## Performance notes
The room lighting is baked into textures, so there are only 4 real-time lights and no shadow maps.
The project list is one pre-rendered texture that scrolls with no redraws, the page renders only
while something moves, and resolution drops automatically if a device is slow.
