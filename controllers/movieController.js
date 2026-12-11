
const db = require("../configuration/firebaseConfig");
const { generateNumericId, applyQueryParams } = require("./controllerHelpers");

// GET ALL MOVIES
const getAllMovies = async (req, res) => {
    try {
        const snapshot = await db.collection("movies").get();

        const movies = snapshot.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id
        }));

        res.status(200).json(applyQueryParams(movies, req.query, res));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET MOVIE BY ID
const getMovieById = async (req, res) => {
    try {
        const doc = await db.collection("movies").doc(req.params.id).get();

        if (!doc.exists) {
            return res.status(404).json({ message: "Movie not found." });
        }

        res.status(200).json({ ...doc.data(), id: doc.id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST - CREATE ONE MOVIE
const createMovie = async (req, res) => {
    try {
        const userId = req.user.uid;

        const {
            title,
            description,
            releaseYear,
            genreId,
            genreIds,
            directorId,
            duration,
            rating,
            receivedOscar,
            posterURL,
            trailerUrl
        } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Movie title is required."
            });
        }

        const movieId = await generateNumericId("movies");

        const movieData = {
            movieId,
            title: title.trim(),
            description: description || "",
            releaseYear: releaseYear ?? null,
            genreId: genreId ?? null,
            genreIds: Array.isArray(genreIds) ? genreIds : [],
            directorId: directorId ?? null,
            duration: duration ?? null,
            rating: rating ?? null,
            receivedOscar: receivedOscar ?? false,
            posterURL: posterURL || "",
            trailerUrl: trailerUrl || "",
            userId
        };

        await db.collection("movies")
            .doc(String(movieId))
            .set(movieData);

        res.status(201).json({
            message: "Movie created successfully.",
            id: String(movieId),
            ...movieData
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message
        });
    }
};

// PUT - UPDATE MOVIE
const updateMovie = async (req, res) => {
    return patchMovie(req, res);
};

// PATCH - PARTIALLY UPDATE MOVIE
const patchMovie = async (req, res) => {
    try {
        const movieRef = db.collection("movies").doc(req.params.id);
        const movieDoc = await movieRef.get();

        if (!movieDoc.exists) {
            return res.status(404).json({
                message: "Movie not found."
            });
        }

        const allowedFields = [
            "title",
            "description",
            "releaseYear",
            "genreId",
            "genreIds",
            "directorId",
            "duration",
            "rating",
            "receivedOscar",
            "posterURL",
            "trailerUrl"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid movie fields provided."
            });
        }

        if (
            updates.title !== undefined &&
            (typeof updates.title !== "string" || !updates.title.trim())
        ) {
            return res.status(400).json({
                message: "Invalid movie title."
            });
        }

        if (updates.title !== undefined) {
            updates.title = updates.title.trim();
        }

        if (
            updates.genreIds !== undefined &&
            !Array.isArray(updates.genreIds)
        ) {
            return res.status(400).json({
                message: "genreIds must be an array."
            });
        }

        if (
            updates.receivedOscar !== undefined &&
            typeof updates.receivedOscar !== "boolean"
        ) {
            return res.status(400).json({
                message: "receivedOscar must be true or false."
            });
        }

        await movieRef.update(updates);

        const updatedDoc = await movieRef.get();

        res.status(200).json({
            message: "Movie updated successfully.",
            id: updatedDoc.id,
            ...updatedDoc.data()
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message
        });
    }
};

// DELETE MOVIE AND ITS RELATED RECORDS
const deleteMovie = async (req, res) => {
    try {
        const movieRef = db.collection("movies").doc(req.params.id);
        const movieDoc = await movieRef.get();

        if (!movieDoc.exists) {
            return res.status(404).json({
                message: "Movie not found."
            });
        }

        const relatedCollections = ["movieActors", "reviews"];

        for (const collectionName of relatedCollections) {
            const snapshot = await db.collection(collectionName)
                .where("movieId", "==", Number(req.params.id))
                .get();

            for (let i = 0; i < snapshot.docs.length; i += 450) {
                const batch = db.batch();

                snapshot.docs.slice(i, i + 450).forEach((doc) => {
                    batch.delete(doc.ref);
                });

                await batch.commit();
            }
        }

        await movieRef.delete();

        res.status(200).json({
            message: "Movie deleted successfully."
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message
        });
    }
};

// EXPORT
module.exports = {
    getAllMovies,
    getMovieById,
    createMovie,
    updateMovie,
    patchMovie,
    deleteMovie
};
