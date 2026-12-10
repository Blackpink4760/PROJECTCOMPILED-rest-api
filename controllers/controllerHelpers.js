
const db = require("../configuration/firebaseConfig");
const { getAuth } = require("firebase-admin/auth");

// VERIFY FIREBASE USER
const verifyUser = async (req) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        const error = new Error("Authentication token is required.");
        error.status = 401;
        throw error;
    }

    const token = authHeader.split(" ")[1];

    const decodedToken = await getAuth().verifyIdToken(token);

    const userDoc = await db
        .collection("users")
        .doc(decodedToken.uid)
        .get();

    if (!userDoc.exists || !userDoc.data().userId) {
        const error = new Error("User ID record not found.");
        error.status = 404;
        throw error;
    }

    return String(userDoc.data().userId);
};

// GENERATE NUMERIC ID
const generateId = async (collectionName) => {
    const counterRef = db.collection("idCounters").doc(collectionName);

    return await db.runTransaction(async (transaction) => {
        const counterDoc = await transaction.get(counterRef);

        let newId = 1;

        if (counterDoc.exists) {
            newId = Number(counterDoc.data().lastId || 0) + 1;
        }

        transaction.set(counterRef, { lastId: newId });

        return newId;
    });
};

// HANDLE ERRORS
const handleError = (res, error, message) => {
    console.error(message, error);

    res.status(error.status || 500).json({
        message: error.message || message
    });
};

// EXPORT FUNCTIONS
module.exports = {
    db,
    verifyUser,
    generateId,
    handleError
};
