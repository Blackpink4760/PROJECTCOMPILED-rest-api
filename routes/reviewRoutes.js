
const express = require("express");
const router = express.Router();

const {
    getAllReviews,
    getReviewById,
    createReview,
    updateReview,
    patchReview,
    deleteReview
} = require("../controllers/reviewController");

const { verifyUser } = require("../controllers/controllerHelpers");

// PUBLIC ROUTES
router.get("/", getAllReviews);
router.get("/:id", getReviewById);

// PROTECTED ROUTES
router.post("/", verifyUser, createReview);
router.put("/:id", verifyUser, updateReview);
router.patch("/:id", verifyUser, patchReview);
router.delete("/:id", verifyUser, deleteReview);

module.exports = router;
