# 🎬 Zherrela Studio — Free Unlimited Video Maker

Claude/Gemini jaise saare popular video styles ke saath **bilkul FREE aur UNLIMITED** video banane wala web app.
Mobile 📱 aur PC 💻 dono par chalega. Koi sign-up nahi, koi watermark nahi, koi credit/limit nahi —
video aapke apne browser mein banta hai, isiliye kabhi khatam nahi hota!

## ✨ Features

- **12+ Video Styles:** 🎬 Cinematic, 🌸 Anime, 🧸 Cartoon 3D, 🌃 Neon Cyberpunk, 📼 Vintage Film,
  🤍 Minimal, 👻 Horror, 🌿 Nature, 🔥 Motivational, 🎈 Kids, 💼 Business, 💖 Romantic
  (har style ka apna look, color grade, film grain/vignette, font aur music mood)
- **✨ AI Script Generator** — topic likho, style ke hisaab se script lines khud ban jayegi (offline bhi kaam karta hai)
- **🖼️ AI Images** — har scene ke liye AI images (free Pollinations AI, fallback: fast Picsum images)
- **📤 Apni photos** upload karke bhi video banao
- **🎵 Live Background Music** — har mood ka music app khud banata hai (WebAudio), copyright-free!
- **🎙️ Apni awaaz record karo** — microphone se apni commentary video mein add karo
- **📐 Saare Sizes:** 16:9 YouTube, 9:16 Reels/Shorts, 1:1 Square, 4:5 Post
- **🎞️ Transitions:** Fade, Slide, Zoom Punch, Wipe
- **✍️ Text Animations:** Fade Up, Typewriter, Bounce, Zoom In, Slide In
- **🧩 10 Ready Templates** — Kahani, Motivation Reel, Horror, Kids Story, Shayari, Product Ad,
  Travel Vlog, Anime, Birthday Wish, Comedy — ek click mein topic+script+style ready!
- **📁 Meri Videos gallery** — is session mein banayi videos dobara download karo
- **⬇️ Download** — browser ke hisaab se MP4 ya WebM (YouTube/Reels/WhatsApp sab par chalega)

## 🚀 Kaise Chalaye (Sabse Aasan)

### Option 1 — GitHub Pages (Online, sabke liye)
1. Is repo ko GitHub par kholo → **Settings → Pages**
2. Source mein `main` branch aur `/(root)` select karo → Save
3. Kuch der mein link milega: `https://<username>.github.io/German-Zherrela-video-maker-/`
4. Bas! Mobile/PC kisi bhi browser mein kholo aur video banao 🎉

### Option 2 — Apne PC par
```bash
# koi install nahi chahiye — bas ek static server:
python3 -m http.server 8000
# phir browser mein kholo: http://localhost:8000
```

### Option 3 — Phone par (local)
Same Wi-Fi par PC ka IP lagao: `http://<PC-IP>:8000` (PC mein `python3 -m http.server 8000` chalakar)

## 📖 Video Kaise Banaye (4 Steps)

1. **Topic likho** → "✨ AI Script Banao" dabao
2. **"🖼️ AI Images Load Karo"** dabao (ya apni photos upload karo, ya ⚡ Fast Images)
3. **Style chuno** 🎨 + Size (Reels ke liye 9:16) + Music
4. **"🎬 VIDEO BANAO"** dabao → video banega → **Download!** ✅

## 📲 Android APK (Phone mein Install Karo — 100% FREE)

App ka Android version **Capacitor** se bana hai (WebView app, poora app APK ke andar offline chalega):

1. **APK download karo (sabse aasan):** Is branch ke root mein **`Zherrela-Studio.apk`** file milegi — bas download karo! (Har push par GitHub Actions free mein naya APK bana kar yahan auto-commit kar deta hai.) Ya **Actions** tab → "Build Android APK (FREE)" → `zherrela-studio-apk` artifact se bhi le sakte ho.
2. **Phone mein install karo:** APK open karo → "Install" → agar poochhe toh **Settings → "Install via unknown apps" allow** karo.
3. App home screen par **🎬 Zherrela Studio** icon ke saath lag jayega — bina Play Store ke!

**Apna APK khud banao (dobara):**
```bash
npm install
npm run build-apk   # JDK 17 + Android SDK chahiye (ya GitHub Actions auto-build dekh lo)
```
GitHub Actions pe push karte hi free runner APK bana kar artifact mein de deta hai — koi paisa nahi lagta.

> 🍎 **iPhone users:** iOS par APK nahi chalta — Safari mein app kholo → Share ⬆️ → **"Add to Home Screen"** — bilkul app jaisa chalega!

## 💡 Tips

- Chrome/Edge browser mein sabse best result (MP4 download supported)
- Apni awaaz ke liye "🎙️ Meri awaaz bhi record karo" tick karke render ke dauran bolo
- Channel naam daalne se video par watermark-style naam logo aayega
- "▶️ Preview" se pehle dekh lo, pasand aaye tabhi render karo

## 🛠️ Tech (kaise kaam karta hai)

- Poora app **client-side** hai: `index.html` + `style.css` + `app.js` (koi build step nahi)
- Canvas 2D rendering engine: Ken Burns zoom/pan, transitions, film grain, vignette, letterbox
- `canvas.captureStream()` + `MediaRecorder` se real-time video recording
- WebAudio API se live-generated background music (melody + bass + drums, per-mood patterns)
- AI images: `image.pollinations.ai` (free, bina key) → fallback `picsum.photos`
- File size chota hai (~60KB total) — kahin bhi host karo, bas `index.html` khol do

---
Made with ❤️ for creators — **Zherrela Studio** 🎬
