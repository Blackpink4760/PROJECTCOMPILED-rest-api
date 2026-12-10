const express = require("express");
const router = express.Router();

const {
    getAllDirectors,
    getDirectorById,
    createDirector,
    updateDirector,
    patchDirector,
    deleteDirector
} = require("../controllers/directorController");

router.get("/", getAllDirectors);
router.get("/:id", getDirectorById);
router.post("/", createDirector);
router.put("/:id", updateDirector);
router.patch("/:id", patchDirector);
router.delete("/:id", deleteDirector);

module.exports = router;