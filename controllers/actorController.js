
const { db, generateNumericId, applyQueryParams } =
    require("./controllerHelpers");

// GET ALL ACTORS
const getAllActors = async (req, res) => {
    try {
        const snapshot = await db.collection("actors").get();

        const actors = snapshot.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id
        }));

        return res.status(200).json(applyQueryParams(actors, req.query, res));
    } catch (error) {
        console.error("GET ALL ACTORS ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// GET ACTOR BY ID
const getActorById = async (req, res) => {
    try {
        const doc = await db.collection("actors")
            .doc(req.params.id)
            .get();

        if (!doc.exists) {
            return res.status(404).json({
                message: "Actor not found."
            });
        }

        return res.status(200).json({
            ...doc.data(),
            id: doc.id
        });
    } catch (error) {
        console.error("GET ACTOR BY ID ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// POST - CREATE ACTOR
const createActor = async (req, res) => {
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

        const actorId = await generateNumericId("actors");

        const actorData = {
            actorId,
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            nationality: nationality || "",
            birthyear: birthyear ?? null,
            userId: req.user.uid
        };

        await db.collection("actors")
            .doc(String(actorId))
            .set(actorData);

        return res.status(201).json({
            message: "Actor created successfully.",
            id: String(actorId),
            ...actorData
        });

    } catch (error) {
        console.error("CREATE ACTOR ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// PUT - UPDATE ACTOR
const updateActor = async (req, res) => {
    return patchActor(req, res);
};

// PATCH - PARTIALLY UPDATE ACTOR
const patchActor = async (req, res) => {
    try {
        const actorRef = db.collection("actors").doc(req.params.id);
        const actorDoc = await actorRef.get();

        if (!actorDoc.exists) {
            return res.status(404).json({
                message: "Actor not found."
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
                message: "No valid actor fields provided."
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

        await actorRef.update(updates);

        const updatedDoc = await actorRef.get();

        return res.status(200).json({
            message: "Actor updated successfully.",
            id: updatedDoc.id,
            ...updatedDoc.data()
        });

    } catch (error) {
        console.error("UPDATE ACTOR ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// DELETE ACTOR AND ITS MOVIE ASSOCIATIONS
const deleteActor = async (req, res) => {
    try {
        const actorRef = db.collection("actors").doc(req.params.id);
        const actorDoc = await actorRef.get();

        if (!actorDoc.exists) {
            return res.status(404).json({
                message: "Actor not found."
            });
        }

        const actorId = Number(req.params.id);

        const snapshot = await db.collection("movieActors")
            .where("actorId", "==", actorId)
            .get();

        for (let i = 0; i < snapshot.docs.length; i += 450) {
            const batch = db.batch();

            snapshot.docs.slice(i, i + 450).forEach((doc) => {
                batch.delete(doc.ref);
            });

            await batch.commit();
        }

        await actorRef.delete();

        return res.status(200).json({
            message: "Actor and related movie associations deleted successfully."
        });

    } catch (error) {
        console.error("DELETE ACTOR ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// EXPORT FUNCTIONS
module.exports = {
    getAllActors,
    getActorById,
    createActor,
    updateActor,
    patchActor,
    deleteActor
};
