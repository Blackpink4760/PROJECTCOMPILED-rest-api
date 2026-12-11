
const db = require("../configuration/firebaseConfig");
const { applyQueryParams } = require("./controllerHelpers");

// GET ALL ID COUNTERS
const getAllIdCounters = async (req, res) => {
    try {
        const snapshot = await db.collection("idCounters").get();

        const idCounters = snapshot.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id
        }));

        res.status(200).json(applyQueryParams(idCounters, req.query, res));

    } catch (error) {
        res.status(500).json({
            message: "Error retrieving ID counters",
            error: error.message
        });
    }
};

// GET ID COUNTER BY ID
const getIdCounterById = async (req, res) => {
    try {
        const id = req.params.id;
        const idCounterRef = db.collection("idCounters").doc(id);
        const idCounter = await idCounterRef.get();

        if (!idCounter.exists) {
            return res.status(404).json({
                message: "ID counter not found"
            });
        }

        res.status(200).json({
            id: idCounter.id,
            ...idCounter.data()
        });

    } catch (error) {
        res.status(500).json({
            message: "Error retrieving ID counter",
            error: error.message
        });
    }
};

module.exports = {
    getAllIdCounters,
    getIdCounterById
};
