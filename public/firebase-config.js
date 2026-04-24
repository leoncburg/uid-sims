// ── REPLACE THESE WITH YOUR FIREBASE PROJECT VALUES ──
// Get them from: Firebase Console → Project Settings → Your apps → Web app
const FIREBASE_CONFIG = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL:       "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID"
};

// Default game state
const DEFAULT_STATE = {
  instruction: "Waiting for instructions...",
  mood: "fine",
  bubble: "",
  bubbleVisible: false,
  needs: {
    hunger:  75,
    energy:  80,
    social:  60,
    fun:     50,
    hygiene: 90,
    bladder: 40
  }
};
