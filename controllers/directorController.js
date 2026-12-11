
const { db, generateNumericId, applyQueryParams } =
    require("./controllerHelpers");

// GET ALL DIRECTORS
const getAllDirectors = async (req, res) => {
    try {
        const snapshot = await db.collection("directors").get();

        const directors = snapshot.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id
        }));

        return res.status(200).json(applyQueryParams(directors, req.query, res));
    } catch (error) {
        console.error("GET ALL DIRECTORS ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// GET DIRECTOR BY ID
const getDirectorById = async (req, res) => {
    try {
        const doc = await db.collection("directors")
            .doc(req.params.id)
            .get();

        if (!doc.exists) {
            return res.status(404).json({
                message: "Director not found."
            });
        }

        return res.status(200).json({
            ...doc.data(),
            id: doc.id
        });
    } catch (error) {
        console.error("GET DIRECTOR BY ID ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// POST - CREATE DIRECTOR
const createDirector = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            nationality,
            birthyear
        } = req.body;

        if (
            typeof firstName !== "string" || !firstName.trim() ||
            typeof lastName !== "string" || !lastName.trim()
        ) {
            return res.status(400).json({
                message: "First name and last name are required."
            });
        }

        const directorId = await generateNumericId("directors");

        const directorData = {
            directorId,
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            nationality: nationality || "",
            birthyear: birthyear ?? null,
            userId: req.user.uid
        };

        await db.collection("directors")
            .doc(String(directorId))
            .set(directorData);

        return res.status(201).json({
            message: "Director created successfully.",
            id: String(directorId),
            ...directorData
        });
    } catch (error) {
        console.error("CREATE DIRECTOR ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// PUT - UPDATE DIRECTOR
const updateDirector = async (req, res) => {
    return patchDirector(req, res);
};

// PATCH - PARTIALLY UPDATE DIRECTOR
const patchDirector = async (req, res) => {
    try {
        const directorRef = db.collection("directors")
            .doc(req.params.id);

        const directorDoc = await directorRef.get();

        if (!directorDoc.exists) {
            return res.status(404).json({
                message: "Director not found."
            });
        }

        const allowedFields = [
            "firstName",
            "lastName",
            "nationality",
            "birthyear"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid director fields provided."
            });
        }

        for (const field of ["firstName", "lastName"]) {
            if (
                updates[field] !== undefined &&
                (typeof updates[field] !== "string" ||
                    !updates[field].trim())
            ) {
                return res.status(400).json({
                    message: `${field} must be a non-empty string.`
                });
            }

            if (updates[field] !== undefined) {
                updates[field] = updates[field].trim();
            }
        }

        await directorRef.update(updates);

        const updatedDoc = await directorRef.get();

        return res.status(200).json({
            message: "Director updated successfully.",
            id: updatedDoc.id,
            ...updatedDoc.data()
        });
    } catch (error) {
        console.error("UPDATE DIRECTOR ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// DELETE DIRECTOR
const deleteDirector = async (req, res) => {
    try {
        const directorRef = db.collection("directors")
            .doc(req.params.id);

        const directorDoc = await directorRef.get();

        if (!directorDoc.exists) {
            return res.status(404).json({
                message: "Director not found."
            });
        }

        const directorId = Number(req.params.id);

        const movies = await db.collection("movies")
            .where("directorId", "==", directorId)
            .get();

        if (!movies.empty) {
            return res.status(409).json({
                message: "Cannot delete this director because they are assigned to existing movies."
            });
        }

        await directorRef.delete();

        return res.status(200).json({
            message: "Director deleted successfully."
        });
    } catch (error) {
        console.error("DELETE DIRECTOR ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// EXPORT
module.exports = {
    getAllDirectors,
    getDirectorById,
    createDirector,
    updateDirector,
    patchDirector,
    deleteDirector
};
