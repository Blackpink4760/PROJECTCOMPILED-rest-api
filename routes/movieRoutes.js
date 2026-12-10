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

router.get("/", getAllMovies);
router.get("/:id", getMovieById);
router.post("/", createMovie);
router.put("/:id", updateMovie);
router.patch("/:id", patchMovie);
router.delete("/:id", deleteMovie);

module.exports = router;