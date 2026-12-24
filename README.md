# Mimi & Chris — A Christmas Surprise 🎄❤️

A mobile-first, personalized digital Christmas surprise website dedicated to Mimi, from Chris. Built with clean, zero-dependency HTML, CSS, and ES Modules so it loads fast on iPhone Safari and Android Chrome and deploys to any static host in seconds.

---

## 1. Quick Preview on Your Computer & Phone

Start a local server from this folder:

```bash
python3 -m http.server 8080
```

- **On your Mac:** open `http://localhost:8080`
- **On your iPhone / Android (same Wi-Fi):**
  1. Find your Mac's local IP address:
     ```bash
     ipconfig getifaddr en0
     ```
  2. Open `http://<YOUR_MAC_IP>:8080` in Safari or Chrome on your phone.

---

## 2. How to Customize Everything (`config.js`)

All editable content lives in **[config.js](config.js)**:

### A. Pixel-Art Characters (Mimi & Chris)
Your uploaded 4-frame pixel-art sprite sheet has already been sliced and wired into `assets/characters/`:
- `assets/characters/frame-smile.png`
- `assets/characters/frame-blink.png`
- `assets/characters/frame-wink.png`
- `assets/characters/frame-glance.png`

To update or replace them, drop new PNGs into `assets/characters/` and update `SITE_CONFIG.characters` in `config.js`. If you ever want separate sprites for Mimi and Chris, set `mode: "separate"` and update `mimi.frames` and `chris.frames`.

### B. Background Music ("All I Want for Christmas Is You" — DJ Chris x Mimi)
The soundtrack is preloaded at `assets/audio/all-i-want-for-christmas-is-you.mp3` and configured in `config.js`:
```js
music: {
  title: "All I Want for Christmas Is You",
  artist: "DJ Chris x Mimi",
  src: "assets/audio/all-i-want-for-christmas-is-you.mp3",
  defaultVolume: 1.0,
  loop: true,
}
```

### C. Personal Christmas Letter & Interactive Gift Notes
- Edit `SITE_CONFIG.letter.paragraphs` in `config.js` with your exact personal message to Mimi.
- Edit `SITE_CONFIG.presents` in `config.js` to customize the 4 interactive gift box notes under the fireplace.

---

## 3. Publish & Share via WhatsApp or iMessage

Because this is a pure static site with no build step, you can publish it for free in under 2 minutes:

### Option 1: Netlify Drop (Fastest — no account setup required)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the entire **`Xmas with Mimi`** folder onto the page.
3. Copy the live `https://...netlify.app` link and send it to Mimi via WhatsApp or iMessage!

### Option 2: Vercel
```bash
npx vercel --prod
```

### Option 3: GitHub Pages
1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages → Source: Deploy from a branch (`main`, `/root`)**.
3. Share the generated `https://<username>.github.io/<repo>/` link.
