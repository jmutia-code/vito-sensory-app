Vito Sensory App (Offline-First PWA)

A calm, full-screen baby sensory Progressive Web App built with zero external dependencies, zero external audio URLs, and strictly relative paths for seamless offline hosting on GitHub Pages.

Included Features

Newborn & Infant Modes: One-tap top toggle switching between high-contrast Newborn Mode (black, white, and red) and joyful Infant Mode (bright primary colors and soft pastel backgrounds).

One-Tap New Visuals: Randomly generates themed sensory scenes blending 16 inline SVG visuals:

Baby Animals: Bunny, bear cub, duckling, kitten, and big-eyed owl

Planets: Ringed planet, striped gas giant, smiling Earth, and crater planet with orbiting mini-moon

Classic Shapes: Smiling moon, star, concentric circle, heart, smiling cloud, smiling sun, and daisy

Layouts & Motion: Orbit, focus, cluster, scattered, and grid layouts with drift, orbit, and gentle sway motion plus twinkling ambient lights

Selectable Sensory Music (Offline Web Audio): Switch cleanly between five baby-safe soundscapes via the bottom music picker (^ arrow):

Lullaby — Warm ambient pad & spaced music box

Kalimba — Gentle wooden thumb-piano arpeggios

Starlight — Delicate Twinkle, Twinkle, Little Star celesta melody

Ocean — Slow-breathing filtered waves & soft sea chimes

Soft Rain — Cozy rainfall shower & gentle pentatonic droplets

Baby-Safe Interactive Audio: Multi-touch pentatonic chimes, gentle bounce animations, blinking happy eyes, expanding ripples, dynamic compression so sounds never clip, and saved preferences (localStorage).

Offline-First PWA: Pre-caches the entire app shell (v1.4.0), requests Screen Wake Lock to stay awake during tummy time, and shows a non-blocking update toast when you publish a new version.

Files to Upload

Upload all seven files into the root of your GitHub repository:

index.html
manifest.webmanifest
sw.js
icon.svg
icon-maskable.svg
.nojekyll
README.md


Deploy to GitHub Pages

Option 1: GitHub Web Upload (No Command Line)

Create a new public GitHub repository (for example, vito-sensory-app).

Click Add file → Upload files and upload index.html, manifest.webmanifest, sw.js, icon.svg, icon-maskable.svg, and README.md.

Click Add file → Create new file, name it .nojekyll, paste a short comment (or leave blank), and commit. (Uploading .nojekyll explicitly prevents browsers/OS dialogs from skipping dotfiles.)

Go to Settings → Pages.

Under Build and deployment, set Source to Deploy from a branch, pick main and / (root), then click Save.

Wait about 1–2 minutes and open your published URL: https://<your-username>.github.io/<repo-name>/.

Option 2: Git CLI

git init
git add index.html manifest.webmanifest sw.js icon.svg icon-maskable.svg .nojekyll README.md
git commit -m "Deploy Vito Sensory App PWA v1.4.0"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main


Then enable Settings → Pages → Deploy from a branch (main / / (root)).

Install for Offline Use

Open your live GitHub Pages HTTPS link once while online so the Service Worker caches all files.

Install to the Home Screen:

iPhone / iPad (Safari): Tap Share → Add to Home Screen.

Android (Chrome): Tap the in-app Install icon (top right) or ⋮ → Install app.

Desktop (Chrome / Edge): Click the Install icon in the address bar or top right of the app.

Turn on Airplane Mode and launch Vito Sensory—all visuals, music tracks, and chimes run 100% offline.

Updating Later

Whenever you upload edits to GitHub Pages, bump CACHE_NAME in sw.js (e.g., v1.4.0 → v1.5.0). Returning users will automatically see an Update ready — tap to refresh toast above the bottom dock.
