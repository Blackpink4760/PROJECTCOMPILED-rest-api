
const path = require("path");
const { initializeApp, applicationDefault } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

process.env.GOOGLE_APPLICATION_CREDENTIALS =
    process.env.GOOGLE_APPLICATION_CREDENTIALS ||
    path.resolve(__dirname, "../credentials/ServiceAccountKey(2).json");

// Initialize Firebase Admin using application default credentials.
initializeApp({
    credential: applicationDefault(),
});

// Connect to Firestore
const db = getFirestore();

// Export Firestore Database
module.exports = db;
