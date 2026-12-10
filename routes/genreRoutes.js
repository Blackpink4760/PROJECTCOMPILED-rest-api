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

router.get("/", getAllGenres);
router.get("/:id", getGenreById);
router.post("/", createGenre);
router.put("/:id", updateGenre);
router.patch("/:id", patchGenre);
router.delete("/:id", deleteGenre);

module.exports = router;