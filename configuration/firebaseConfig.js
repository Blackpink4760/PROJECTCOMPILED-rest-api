
const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

// Import Service Account Key
const serviceAccount = require("../credentials/ServiceAccountKey(2).json");

// Initialize Firebase Admin
initializeApp({
    credential: cert(serviceAccount)
});

// Connect to Firestore
const db = getFirestore();

// Export Firestore Database
module.exports = db;
