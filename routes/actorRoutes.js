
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

const { verifyUser } = require("../controllers/controllerHelpers");

// CHECK IMPORTS
console.log("verifyUser:", typeof verifyUser);
console.log("createActor:", typeof createActor);

// PUBLIC ROUTES
router.get("/", getAllActors);
router.get("/:id", getActorById);

// PROTECTED ROUTES
router.post("/", verifyUser, createActor);
router.put("/:id", verifyUser, updateActor);
router.patch("/:id", verifyUser, patchActor);
router.delete("/:id", verifyUser, deleteActor);

module.exports = router;
