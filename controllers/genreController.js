
const { db, generateNumericId, applyQueryParams } =
    require("./controllerHelpers");

// GET ALL GENRES
const getAllGenres = async (req, res) => {
    try {
        const snapshot = await db.collection("genres").get();

        const genres = snapshot.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id
        }));

        return res.status(200).json(applyQueryParams(genres, req.query, res));

    } catch (error) {
        console.error("GET ALL GENRES ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// GET GENRE BY ID
const getGenreById = async (req, res) => {
    try {
        const doc = await db.collection("genres").doc(req.params.id).get();

        if (!doc.exists) {
            return res.status(404).json({
                message: "Genre not found."
            });
        }

        return res.status(200).json({
            ...doc.data(),
            id: doc.id
        });

    } catch (error) {
        console.error("GET GENRE BY ID ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// POST - CREATE GENRE
const createGenre = async (req, res) => {
    try {
        const { genreName, description } = req.body;

        if (typeof genreName !== "string" || !genreName.trim()) {
            return res.status(400).json({
                message: "Genre name is required."
            });
        }

        const genreId = await generateNumericId("genres");

        const genreData = {
            genreId,
            genreName: genreName.trim(),
            description: description || "",
            userId: req.user.uid
        };

        await db.collection("genres")
            .doc(String(genreId))
            .set(genreData);

        return res.status(201).json({
            message: "Genre created successfully.",
            id: String(genreId),
            ...genreData
        });

    } catch (error) {
        console.error("CREATE GENRE ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// PUT - UPDATE GENRE
const updateGenre = async (req, res) => {
    return patchGenre(req, res);
};

// PATCH - PARTIALLY UPDATE GENRE
const patchGenre = async (req, res) => {
    try {
        const genreRef = db.collection("genres").doc(req.params.id);
        const genreDoc = await genreRef.get();

        if (!genreDoc.exists) {
            return res.status(404).json({
                message: "Genre not found."
            });
        }

        const allowedFields = ["genreName", "description"];
        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid genre fields provided."
            });
        }

        if (
            updates.genreName !== undefined &&
            (typeof updates.genreName !== "string" ||
                !updates.genreName.trim())
        ) {
            return res.status(400).json({
                message: "Genre name must be a non-empty string."
            });
        }

        if (updates.genreName !== undefined) {
            updates.genreName = updates.genreName.trim();
        }

        await genreRef.update(updates);

        const updatedDoc = await genreRef.get();

        return res.status(200).json({
            message: "Genre updated successfully.",
            id: updatedDoc.id,
            ...updatedDoc.data()
        });

    } catch (error) {
        console.error("UPDATE GENRE ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// DELETE GENRE
const deleteGenre = async (req, res) => {
    try {
        const genreRef = db.collection("genres").doc(req.params.id);
        const genreDoc = await genreRef.get();

        if (!genreDoc.exists) {
            return res.status(404).json({
                message: "Genre not found."
            });
        }

        const genreId = Number(req.params.id);

        const moviesUsingGenre = await db.collection("movies")
            .where("genreId", "==", genreId)
            .get();

        const moviesUsingGenreArray = await db.collection("movies")
            .where("genreIds", "array-contains", genreId)
            .get();

        if (!moviesUsingGenre.empty || !moviesUsingGenreArray.empty) {
            return res.status(409).json({
                message: "Cannot delete this genre because it is assigned to existing movies."
            });
        }

        await genreRef.delete();

        return res.status(200).json({
            message: "Genre deleted successfully."
        });

    } catch (error) {
        console.error("DELETE GENRE ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// EXPORT FUNCTIONS
module.exports = {
    getAllGenres,
    getGenreById,
    createGenre,
    updateGenre,
    patchGenre,
    deleteGenre
};
