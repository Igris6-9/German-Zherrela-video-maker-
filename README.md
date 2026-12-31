# 🎬 Zherrela Studio — Free Unlimited Video Maker (v3)

**Internet AI Photos + HD quality.** Mobile 📱 aur PC 💻 dono par, bina watermark, bina sign-up, bilkul FREE.

## ✨ Features (v3)
- **🤖 Internet AI Photos** — har scene ke liye internet se photo banti hai (Pollinations AI), scene ki kahani + look ke hisaab se. 3 photos ek saath load hoti hain, cache ho jati hain (dobara render par dobara wait nahi)
- **Fallback har step par:** AI Photo → Fast Online Photo → 🎨 Auto Art (bina internet bhi video banegi)
- **📺 HD Resolution** — 16:9 par 1920×1080, 9:16 par 1080×1920 (phone par smooth 720p optimize)
- **🎬 Pro look** — cinematic letterbox, film grain, subtitle pill (photo par bhi text saaf), zoom/slide/fade transitions, end card par channel naam
- **🎵 Music** — tap-safe audio (mobile par pakka shuru hota hai), look ke hisaab se mood, end mein soft fade
- **🔍 Ready-Check badge** — app khulte hi pata chalega is browser mein recording chalegi ya nahi
- **🎙️ Mic voiceover** (optional), 5 templates (Kahani, Motivation, Horror, Baccho ki Kahani, Product Ad), offline script generator

## 🚀 Kholne ke tareeke
1. **Browser link:** https://cdn.jsdelivr.net/gh/Igris6-9/German-Zherrela-video-maker-@main/index.html
   — Chrome mein kholo, "Add to Home screen" kar lo. (Permanent link chahiye toh Settings → Pages → `main` on karo.)
2. **Android APK:** Repo root mein **`Zherrela-Studio.apk`** (3.7 MB) — download → Install (Settings → "Install via unknown apps" allow karna pad sakta hai). iPhone: Safari → Share → "Add to Home Screen".
3. **PC par:** `python3 -m http.server 8000` → `http://localhost:8000`

## 📱 Kaise banegi first-class video
1. Topic likho → **Script Banao** (ya template chip dabao)
2. **Style (Look)** chuno — photo usi style mein banegi
3. **Preview** dabao — pehli baar AI photos banengi (har photo ~5–20 sec, internet chahiye), uske baad turant chalegi
4. **🎬 VIDEO BANAO** — download ready!

## ⚠️ Note
- Video recording ke liye **Android Chrome best** hai (upar Ready-Check mein ✅ dikhna chahiye). iPhone Safari mein recording Apple band rakhta hai.
- AI Photos ko internet chahiye; net band ho toh Auto Art se video phir bhi banegi.

## 🛠️ Test report
- Simulated-browser end-to-end test: **18/18 passed** — AI photo auto-load, HD canvas sizes, photo cache, preview, music, MediaRecorder flow, download — zero JS errors
- APK: GitHub Actions (free) auto-build; har push par naya `Zherrela-Studio.apk` repo root mein commit hota hai

## 🏗️ Structure
`index.html` + `style.css` + `app.js` (no build step) • Capacitor `android/` + `.github/workflows/build-apk.yml` se APK

---
Made with ❤️ for creators — **Zherrela Studio** 🎬
