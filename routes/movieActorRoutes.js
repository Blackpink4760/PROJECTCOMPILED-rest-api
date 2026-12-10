
const express = require("express");
const router = express.Router();

const {
    getAllMovieActors,
    getMovieActorById,
    createMovieActor,
    deleteMovieActor,
    deleteMovieActorsByMovieId
} = require("../controllers/movieActorController");

router.get("/", getAllMovieActors);
router.get("/:id", getMovieActorById);

router.post("/", createMovieActor);

// Keep this route before DELETE /:id
router.delete("/movie/:movieId", deleteMovieActorsByMovieId);
router.delete("/:id", deleteMovieActor);

module.exports = router;
