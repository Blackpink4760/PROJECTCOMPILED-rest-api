
const { getAuth } = require("firebase-admin/auth");
const serviceAccount = require("./credentials/ServiceAccountKey(2).json");
require("./configuration/firebaseConfig");
console.log("Backend Firebase Project:", serviceAccount.project_id);

async function revokeTokens() {
    const uid = process.argv[2] || "2P3KAhtVvnRGolWBN1eeW6ZcSw32";

    try {
        if (!uid.trim()) {
            throw new Error("A Firebase user UID is required.");
        }

        await getAuth().revokeRefreshTokens(uid);

        console.log("Refresh tokens revoked successfully!");

    } catch (error) {
        console.error("Error revoking tokens:", error);
        process.exitCode = 1;
    }
}

revokeTokens();