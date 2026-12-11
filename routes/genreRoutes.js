
const express = require("express");
const router = express.Router();

const {
    getAllGenres,
    getGenreById,
    createGenre,
    updateGenre,
    patchGenre,
    deleteGenre
} = require("../controllers/genreController");

const { verifyUser } = require("../controllers/controllerHelpers");

// CHECK IMPORTS
console.log("verifyUser:", typeof verifyUser);
console.log("createGenre:", typeof createGenre);

// PUBLIC ROUTES
router.get("/", getAllGenres);
router.get("/:id", getGenreById);

// PROTECTED ROUTES
router.post("/", verifyUser, createGenre);
router.put("/:id", verifyUser, updateGenre);
router.patch("/:id", verifyUser, patchGenre);
router.delete("/:id", verifyUser, deleteGenre);

module.exports = router;
