
const express = require("express");
const router = express.Router();

const {
    getAllIdCounters,
    getIdCounterById
} = require("../controllers/idCounterController");

router.get("/", getAllIdCounters);
router.get("/:id", getIdCounterById);

module.exports = router;
