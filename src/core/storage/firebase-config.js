// Runtime Steam Firebase config can be injected via AppFiles/js/steam-firebase-config.js
// (extracted automatically from the user's original Steam installation by the patcher),
// falling back to build-time FIREBASE_CONFIG or null.
const defaultFirebaseConfig = {
  "apiKey": null,
  "authDomain": null,
  "databaseURL": null,
  "projectId": null,
  "storageBucket": null,
  "messagingSenderId": null,
  "appId": null,
};

export const firebaseConfig =
  (typeof window !== "undefined" && window.__AD_FIREBASE_CONFIG__) || defaultFirebaseConfig;
