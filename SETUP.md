# The Sims Party — Setup Guide

## One-time Firebase Setup

### 1. Create Firebase project
- Go to [console.firebase.google.com](https://console.firebase.google.com)
- Click "Add project" → name it `uid-sims`
- Skip Google Analytics if you want

### 2. Enable Realtime Database
- Left sidebar → Build → Realtime Database → Create database
- Choose a location (us-central1 is fine)
- Start in **test mode** (rules allow read/write — fine for a party)

### 3. Enable Firebase Hosting
- Left sidebar → Build → Hosting → Get started → follow the prompts

### 4. Get your web app config
- Project Settings (⚙️ icon) → Your apps → Add app → Web (</>) 
- Register app, copy the `firebaseConfig` object

### 5. Paste config into the app
Edit `public/firebase-config.js` and replace every `YOUR_*` value with the real ones.

### 6. Install Firebase CLI and deploy
```bash
npm install -g firebase-tools
firebase login
firebase deploy
```

Your app will be live at `https://uid-sims.web.app`

---

## Party night setup

| Role | Device | URL |
|------|--------|-----|
| **Player** (outside) | Phone/tablet | `https://uid-sims.web.app/controller` |
| **Sim display** (inside room) | Laptop/TV projected on wall | `https://uid-sims.web.app/display` |

- Open `/display` on the in-room screen and go fullscreen (F11 / Cmd+Ctrl+F)
- Give the "Player" the `/controller` URL on their phone
- The Player sends instructions; the Sim sees them update live on the wall

## Features
- **8 moods** (Fine, Happy, Sad, Angry, Flirty, Embarrassed, Uncomfortable, Bored)
- **6 needs** with sliders (Hunger, Energy, Social, Fun, Hygiene, Bladder)
- **12 quick action buttons** (Eat, Sleep, Shower, Dance, etc.)
- **Custom instructions** — type anything
- **Speech bubble** — makes text pop up on the Sim's screen for 8 seconds
- Real-time sync via Firebase (< 200ms latency)
