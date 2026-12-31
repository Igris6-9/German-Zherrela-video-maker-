# 🎬 Zherrela Studio — Free Unlimited Video Maker (v2)

**Scratch se dobara banaya gaya version** — mobile-first, offline-friendly, aur har step par test kiya gaya.

## ✨ Is version mein kya khaas hai
- **🤖 Bina internet ke bhi video** — auto art backgrounds (8 looks: Cinematic, Anime, Neon, Horror, Nature, Kids, Romantic, Business) har scene ke liye sundar generated background banate hain
- **📸 Apni photo** lagao ya 🌐 **online photo** lao — dono optional hain, art hamesha fallback hai
- **🔍 Ready-Check badge** — app khulte hi batata hai is browser/phone mein video recording chalegi ya nahi (galat browser par pehle hi warning, baad mein surprise nahi!)
- **🎵 Music jo tap se shuru ho** — mobile ki audio bandish ka sahi ilaaj: AudioContext pehle tap par banta aur resume hota hai
- **⏱️ Recording turant shuru** — record dabate hi bina der ke capture, screen band na ho iska wakelock
- **⚠️ Har error Hindi mein screen par** — koi silent failure nahi; buttons hameshes unlock hote hain
- **🎙️ Mic voiceover** (optional), text animations, fade/slide transitions, channel naam
- **📐 9:16 Reels / 16:9 YouTube / 1:1 / 4:5** — mobile par canvas optimize (chhota = smooth recording)

## 🚀 Kholne ke tareeke
1. **Browser link (bina install):** `https://cdn.jsdelivr.net/gh/Igris6-9/German-Zherrela-video-maker-@main/index.html`
   — Chrome mein kholo, bookmark/home-screen par add kar lo. (Permanent apna link chahiye toh repo Settings → Pages → `main` branch on karo.)
2. **Android APK:** Repo root mein **`Zherrela-Studio.apk`** — download karke install karo (Settings → "Install via unknown apps" allow karna pad sakta hai). iPhone: Safari → Share → "Add to Home Screen".
3. **PC par:** `python3 -m http.server 8000` → `http://localhost:8000`

## 📱 Phone par best result ke liye
- **Android Chrome** use karo (Play Store se update) — recording support sabse achha yahi deta hai
- iPhone Safari mein recording band hoti hai (Apple ki limit) — wahan app khulega/preview chalega, video download ke liye Android/PC use karo
- Order: Topic → Script Banao → (3) Style → Preview se suno/dekho → **VIDEO BANAO**

## 🛠️ Test report (v2)
- Simulated-browser end-to-end test: **20/20 passed** — script gen, preview draw, audio start, MediaRecorder flow, blob download, gallery — zero JS errors
- APK: GitHub Actions (free) auto-build karke repo root mein `Zherrela-Studio.apk` commit karta hai

## 🏗️ Structure
`index.html` + `style.css` + `app.js` (koi build step nahi) • Capacitor `android/` project se APK banta hai (`.github/workflows/build-apk.yml`)

---
Made with ❤️ for creators — **Zherrela Studio** 🎬
