
const express = require("express");
const router = express.Router();

const {
    getAllMovies,
    getMovieById,
    createMovie,
    updateMovie,
    patchMovie,
    deleteMovie
} = require("../controllers/movieController");

const { verifyUser } = require("../controllers/controllerHelpers");

// CHECK IMPORTS
console.log("verifyUser:", typeof verifyUser);
console.log("createMovie:", typeof createMovie);

// GET - PUBLIC ROUTES
router.get("/", getAllMovies);
router.get("/:id", getMovieById);

// PROTECTED ROUTES
router.post("/", verifyUser, createMovie);
router.put("/:id", verifyUser, updateMovie);
router.patch("/:id", verifyUser, patchMovie);
router.delete("/:id", verifyUser, deleteMovie);

module.exports = router;
