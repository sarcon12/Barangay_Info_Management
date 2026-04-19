// --- FIREBASE CONFIG (Optional for local testing) ---
const firebaseConfig = {
  apiKey: "REPLACE_ME",
  authDomain: "REPLACE_ME",
  databaseURL: "REPLACE_ME",
  projectId: "REPLACE_ME",
  storageBucket: "REPLACE_ME",
  messagingSenderId: "REPLACE_ME",
  appId: "REPLACE_ME"
};

// --- HYBRID DATABASE LOGIC ---
const isFirebaseSetup = firebaseConfig.apiKey !== "REPLACE_ME";

if (isFirebaseSetup) {
    firebase.initializeApp(firebaseConfig);
    console.log("Using Cloud Database (Firebase)");
} else {
    console.log("Using Local Storage (Demo Mode)");
}

async function apiGet(endpoint) {
    if (isFirebaseSetup) {
        try {
            const snapshot = await firebase.database().ref(endpoint).once('value');
            return snapshot.exists() ? snapshot.val() : [];
        } catch (e) { console.error(e); return []; }
    } else {
        return JSON.parse(localStorage.getItem(endpoint) || "[]");
    }
}

async function apiPost(endpoint, data) {
    if (isFirebaseSetup) {
        try {
            await firebase.database().ref(endpoint).set(data);
            return { success: true };
        } catch (e) { console.error(e); return { success: false }; }
    } else {
        localStorage.setItem(endpoint, JSON.stringify(data));
        return { success: true };
    }
}
