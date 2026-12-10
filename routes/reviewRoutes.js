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

router.get("/", getAllReviews);
router.get("/:id", getReviewById);
router.post("/", createReview);
router.put("/:id", updateReview);
router.patch("/:id", patchReview);
router.delete("/:id", deleteReview);

module.exports = router;