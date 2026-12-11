
const db = require("../configuration/firebaseConfig");
const { getAuth } = require("firebase-admin/auth");
const { applyQueryParams } = require("./controllerHelpers");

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

// GET ALL MOVIE-ACTOR RECORDS
const getAllMovieActors = async (req, res) => {
    try {
        const snapshot = await db.collection("movieActors").get();

        const movieActors = snapshot.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id
        }));

        return res.status(200).json(applyQueryParams(movieActors, req.query, res));

    } catch (error) {
        console.error("Get all movie actors error:", error);

        return res.status(500).json({
            message: "Error retrieving movie actors",
            error: error.message
        });
    }
};

// GET MOVIE-ACTOR RECORD BY ID
const getMovieActorById = async (req, res) => {
    try {
        const movieActorDoc = await db
            .collection("movieActors")
            .doc(req.params.id)
            .get();

        if (!movieActorDoc.exists) {
            return res.status(404).json({
                message: "Movie actor record not found"
            });
        }

        return res.status(200).json({
            id: movieActorDoc.id,
            ...movieActorDoc.data()
        });

    } catch (error) {
        console.error("Get movie actor by ID error:", error);

        return res.status(500).json({
            message: "Error retrieving movie actor",
            error: error.message
        });
    }
};

// CREATE MOVIE-ACTOR RECORD
const createMovieActor = async (req, res) => {
    try {
        const userId = await verifyUser(req);

        const { movieId, actorId, characterName } = req.body;

        if (!movieId || !actorId) {
            return res.status(400).json({
                message: "Movie ID and actor ID are required."
            });
        }

        // CHECK IF THE MOVIE EXISTS
        const movieDoc = await db
            .collection("movies")
            .doc(String(movieId))
            .get();

        if (!movieDoc.exists) {
            return res.status(404).json({
                message: "Movie not found."
            });
        }

        // CHECK IF THE ACTOR EXISTS
        const actorDoc = await db
            .collection("actors")
            .doc(String(actorId))
            .get();

        if (!actorDoc.exists) {
            return res.status(404).json({
                message: "Actor not found."
            });
        }

        // CREATE THE RECORD AND RESERVE ITS NUMERIC ID
        const counterRef = db.collection("idCounters").doc("movieActors");

        const movieActor = await db.runTransaction(async (transaction) => {
            const counterDoc = await transaction.get(counterRef);

            let nextId = counterDoc.exists
                ? Number(counterDoc.data().lastAssigned || 0) + 1
                : 1;

            let movieActorRef;
            let movieActorDoc;

            while (true) {
                movieActorRef = db
                    .collection("movieActors")
                    .doc(String(nextId));

                movieActorDoc = await transaction.get(movieActorRef);

                if (!movieActorDoc.exists) break;

                nextId++;
            }

            const movieActorId = String(nextId);

            const movieActorData = {
                movieActorId,
                movieId: String(movieId),
                actorId: String(actorId),
                characterName: characterName?.trim() || "",
                userId
            };

            transaction.set(movieActorRef, movieActorData);

            transaction.set(counterRef, {
                lastAssigned: nextId
            });

            return {
                id: movieActorId,
                ...movieActorData
            };
        });

        return res.status(201).json({
            message: "Movie-actor record created successfully!",
            movieActor
        });

    } catch (error) {
        console.error("Create movie actor error:", error);

        return res.status(error.status || 500).json({
            message: "Error creating movie actor",
            error: error.message
        });
    }
};

// DELETE ONE MOVIE-ACTOR RECORD
const deleteMovieActor = async (req, res) => {
    try {
        await verifyUser(req);

        const movieActorRef = db
            .collection("movieActors")
            .doc(req.params.id);

        const movieActorDoc = await movieActorRef.get();

        if (!movieActorDoc.exists) {
            return res.status(404).json({
                message: "Movie-actor record not found."
            });
        }

        await movieActorRef.delete();

        return res.status(200).json({
            message: "Movie-actor record deleted successfully!"
        });

    } catch (error) {
        console.error("Delete movie actor error:", error);

        return res.status(error.status || 500).json({
            message: "Error deleting movie actor",
            error: error.message
        });
    }
};

// DELETE ALL ACTOR CONNECTIONS FOR ONE MOVIE
const deleteMovieActorsByMovieId = async (req, res) => {
    try {
        await verifyUser(req);

        const snapshot = await db
            .collection("movieActors")
            .where("movieId", "==", String(req.params.movieId))
            .get();

        if (snapshot.empty) {
            return res.status(200).json({
                message: "No actor connections found for this movie.",
                deletedCount: 0
            });
        }

        // Firestore batches support up to 500 operations.
        let deletedCount = 0;
        const docs = snapshot.docs;

        for (let i = 0; i < docs.length; i += 500) {
            const batch = db.batch();
            const chunk = docs.slice(i, i + 500);

            chunk.forEach((doc) => batch.delete(doc.ref));

            await batch.commit();
            deletedCount += chunk.length;
        }

        return res.status(200).json({
            message: "Movie actor connections deleted successfully!",
            deletedCount
        });

    } catch (error) {
        console.error("Delete movie actors by movie ID error:", error);

        return res.status(error.status || 500).json({
            message: "Error deleting movie actor connections",
            error: error.message
        });
    }
};

// EXPORT FUNCTIONS
module.exports = {
    getAllMovieActors,
    getMovieActorById,
    createMovieActor,
    deleteMovieActor,
    deleteMovieActorsByMovieId
};
