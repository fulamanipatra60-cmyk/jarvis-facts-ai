# Jarvis Facts AI — ₹0 Free Setup Guide (Sirf Android Phone Se!)

**Total Kharcha: ₹0 (Zero Credit Card, Zero Billing, Zero Laptop!)**

Ye poora setup tum apne Android phone ke **Chrome browser** se kar sakte ho.

---

## Step 1: FREE Gemini API Key Lo (2 Minute)
1. Phone Chrome mein kholo: **https://aistudio.google.com/apikey**
2. Apni Google (Gmail) account se sign in karo.
3. **"Create API key"** par tap karo (koi card nahi mangega!).
4. Key (`AIzaSy...`) copy karke Notes app mein safe save kar lo.
   - **Important:** Ye key kisi ko bhejna mat aur kisi public GitHub file mein paste mat karna!

---

## Step 2: Jarvis App Ko FREE GitHub Pages Par Online Karo (5 Minute)
1. Chrome mein **https://github.com** kholo aur free account banao (agar nahi hai).
2. **"New repository"** banao:
   - Name: `jarvis-facts-ai`
   - Visibility: **Public** (GitHub Pages free milne ke liye!)
3. Repo ke andar **"Add file" → "Upload files"** tap karke is folder ki saari files upload kar do (`index.html`, `styles.css`, `app.js`, `manifest.json`, `sw.js`, `icons/`, `data/`, `scripts/`, `.github/`).
4. Repo ke **Settings → Pages** mein jao:
   - Source: **Deploy from a branch**
   - Branch: `main` / `(root)` → **Save**
5. 1–2 minute baad tumhara **FREE permanent app link** mil jayega:
   `https://<tumhara-username>.github.io/jarvis-facts-ai/`
6. Us link ko Chrome mein kholo → top-right **⋮ menu → "Add to Home screen"** tap karo!
   - Ab **Jarvis AI** ek real Android app ki tarah tumhare Home Screen pe aa jayega!

---

## Step 3: FREE YouTube Data API v3 Connect Karo (No Billing!)
1. Chrome mein **⋮ → Desktop site** ON karke kholo: **https://console.cloud.google.com/**
2. **Billing / Free Trial popup aaye to SKIP/Close kar dena — bilkul paise nahi lagte!**
3. Upar project dropdown → **New Project** → naam: `Jarvis Facts` → **Create**.
4. Left menu → **APIs & Services → Library** → search **YouTube Data API v3** → **Enable**.
5. **APIs & Services → OAuth consent screen**:
   - User Type: **External** → **Create**
   - App name: `Jarvis Facts AI`, apna Gmail email daal kar Save & Continue karo.
   - **Test Users** step mein apna **YouTube channel wala Gmail ID** add karna **MAT BHOOLNA!** (warna login block hoga).
6. **APIs & Services → Credentials → Create Credentials → OAuth client ID**:
   - Application type: **Web application**
   - **Authorized JavaScript origins** mein ye exact origin add karo (aakhir mein `/` mat lagana!):
     `https://<tumhara-username>.github.io`
   - **Create** → **Client ID** (`xxxx.apps.googleusercontent.com`) copy kar lo.
7. *(Optional Research Search ke liye):* **Create Credentials → API key** → use sirf **YouTube Data API v3** par restrict karke copy kar lo.

---

## Step 4: App Ke Andar Keys Daalo (Sirf Tumhare Phone Mein Save!)
1. Apna installed **Jarvis AI** app kholo → **Jarvis → ₹0 Setup Guide** tab par jao.
2. **Gemini API Key** paste karke **Save & Test Gemini Key** dabao (`✅ Success` aayega!).
3. **Google OAuth Client ID** (aur optional YouTube API Key) paste karke **Save & Connect YouTube** dabao → apna Gmail choose karo → **Allow**.
4. Bas! Ab:
   - **Aaj / Script:** Daily trending Hinglish facts + pure voiceover script (**zero editing tips!**)
   - **Upload:** Gallery se video & thumbnail pick → title/desc/tags auto-fill → seedha YouTube upload!
   - **Manage → Smart Comments:** Question/funny/praise pe **auto-reply**, sirf unclear language/sensitive comment pe **permission queue**!
   - **Manage → Research Mode:** Cross-platform score (YT Shorts vs IG Reels vs FB Reels)!

---

## Step 5 (Optional): FREE 24/7 Auto-Bot (Phone Band Ho Tab Bhi!)
Agar tum chahte ho ki Jarvis roz **subah 7 baje khud script bana kar rakhe** aur **har 2 ghante naye comments reply kar de**:
1. GitHub repo → **Settings → Secrets and variables → Actions → New repository secret**:
   - `GEMINI_API_KEY` → apni Google AI Studio key
   - *(Optional auto-comments ke liye):*
     - `YT_CLIENT_ID`
     - `YT_CLIENT_SECRET`
     - `YT_REFRESH_TOKEN` (OAuth Playground `https://developers.google.com/oauthplayground` se ek baar apna Client ID/Secret daal kar `youtube.force-ssl` aur `youtube.readonly` scope authorize karke free mein milta hai!)
     - `YT_API_KEY`
2. Repo ke **Actions** tab mein jaao → **Jarvis Free 24/7 Automation** enable karo → **Run workflow** dabake test kar lo!

---

## 3 Zaroori Baatein (Honest Reality Checks)
1. **Upload "Private" kyun hota hai?** Personal unverified API app se upload hone wala video YouTube security ke liye **Private** rakhta hai. Jarvis video + title + description + tags + thumbnail sab upload kar deta hai — tumhe bas diye gaye **YouTube Studio link** pe jaake 5 second mein **Public** dabana hai.
2. **Keys Safe Rakho:** App mein daali hui keys sirf tumhare phone ke `localStorage` mein rehti hain, kisi server pe nahi jaati. GitHub repo mein kabhi key file commit mat karna (sirf GitHub Secrets use karo!).
3. **Long Videos Later:** Jab subscribers badh jayein, Script tab mein **"Future Long Video Mode (3–5 min)"** switch ON kar dena — poora app ready hai!
