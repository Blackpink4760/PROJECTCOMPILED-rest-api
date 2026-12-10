const express = require("express");
const router = express.Router();

const {
    getAllActors,
    getActorById,
    createActor,
    updateActor,
    patchActor,
    deleteActor
} = require("../controllers/actorController");

router.get("/", getAllActors);
router.get("/:id", getActorById);
router.post("/", createActor);
router.put("/:id", updateActor);
router.patch("/:id", patchActor);
router.delete("/:id", deleteActor);

module.exports = router;