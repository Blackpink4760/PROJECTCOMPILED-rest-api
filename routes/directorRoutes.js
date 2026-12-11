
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

const { verifyUser } = require("../controllers/controllerHelpers");

// CHECK IMPORTS
console.log("verifyUser:", typeof verifyUser);
console.log("createDirector:", typeof createDirector);

// PUBLIC ROUTES
router.get("/", getAllDirectors);
router.get("/:id", getDirectorById);

// PROTECTED ROUTES
router.post("/", verifyUser, createDirector);
router.put("/:id", verifyUser, updateDirector);
router.patch("/:id", verifyUser, patchDirector);
router.delete("/:id", verifyUser, deleteDirector);

module.exports = router;
