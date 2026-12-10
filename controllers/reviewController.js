const { db, verifyUser, generateNumericId } =
    require("./controllerHelpers");

// GET ALL REVIEWS
const getAllReviews = async (req, res) => {
    try {
        const snapshot = await db.collection("reviews").get();

        const reviews = snapshot.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id
        }));

        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET REVIEW BY ID
const getReviewById = async (req, res) => {
    try {
        const doc = await db.collection("reviews").doc(req.params.id).get();

        if (!doc.exists) {
            return res.status(404).json({ message: "Review not found." });
        }

        res.status(200).json({ ...doc.data(), id: doc.id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST - CREATE REVIEW
const createReview = async (req, res) => {
    try {
        const userId = await verifyUser(req);

        const {
            movieId,
            reviewerName,
            rating,
            comment,
            reviewDate
        } = req.body;

        if (!movieId || !reviewerName || rating === undefined || !comment) {
            return res.status(400).json({
                message: "Movie ID, reviewer name, rating, and comment are required."
            });
        }

        const movieDoc = await db.collection("movies")
            .doc(String(movieId))
            .get();

        if (!movieDoc.exists) {
            return res.status(404).json({
                message: "The movie for this review was not found."
            });
        }

        if (typeof rating !== "number" || rating < 0 || rating > 5) {
            return res.status(400).json({
                message: "Rating must be a number between 0 and 5."
            });
        }

        const reviewId = await generateNumericId("reviews");

        const reviewData = {
            reviewId,
            movieId: Number(movieId),
            reviewerName: String(reviewerName).trim(),
            rating,
            comment: String(comment).trim(),
            reviewDate: reviewDate || new Date().toISOString(),
            userId
        };

        await db.collection("reviews")
            .doc(String(reviewId))
            .set(reviewData);

        res.status(201).json({
            message: "Review created successfully.",
            id: String(reviewId),
            ...reviewData
        });
    } catch (error) {
        res.status(error.status || 500).json({ message: error.message });
    }
};

// PUT - UPDATE REVIEW
const updateReview = async (req, res) => {
    return patchReview(req, res);
};

// PATCH - PARTIALLY UPDATE REVIEW
const patchReview = async (req, res) => {
    try {
        await verifyUser(req);

        const reviewRef = db.collection("reviews").doc(req.params.id);
        const reviewDoc = await reviewRef.get();

        if (!reviewDoc.exists) {
            return res.status(404).json({ message: "Review not found." });
        }

        const allowedFields = [
            "movieId",
            "reviewerName",
            "rating",
            "comment",
            "reviewDate"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid review fields provided."
            });
        }

        if (updates.rating !== undefined) {
            if (
                typeof updates.rating !== "number" ||
                updates.rating < 0 ||
                updates.rating > 5
            ) {
                return res.status(400).json({
                    message: "Rating must be a number between 0 and 5."
                });
            }
        }

        if (updates.reviewerName !== undefined) {
            if (
                typeof updates.reviewerName !== "string" ||
                !updates.reviewerName.trim()
            ) {
                return res.status(400).json({
                    message: "Reviewer name cannot be empty."
                });
            }

            updates.reviewerName = updates.reviewerName.trim();
        }

        if (updates.comment !== undefined) {
            if (
                typeof updates.comment !== "string" ||
                !updates.comment.trim()
            ) {
                return res.status(400).json({
                    message: "Comment cannot be empty."
                });
            }

            updates.comment = updates.comment.trim();
        }

        if (updates.movieId !== undefined) {
            const movieDoc = await db.collection("movies")
                .doc(String(updates.movieId))
                .get();

            if (!movieDoc.exists) {
                return res.status(404).json({
                    message: "The movie for this review was not found."
                });
            }

            updates.movieId = Number(updates.movieId);
        }

        await reviewRef.update(updates);

        const updatedDoc = await reviewRef.get();

        res.status(200).json({
            message: "Review updated successfully.",
            id: updatedDoc.id,
            ...updatedDoc.data()
        });
    } catch (error) {
        res.status(error.status || 500).json({ message: error.message });
    }
};

// DELETE REVIEW
const deleteReview = async (req, res) => {
    try {
        await verifyUser(req);

        const reviewRef = db.collection("reviews").doc(req.params.id);
        const reviewDoc = await reviewRef.get();

        if (!reviewDoc.exists) {
            return res.status(404).json({ message: "Review not found." });
        }

        await reviewRef.delete();

        res.status(200).json({
            message: "Review deleted successfully."
        });
    } catch (error) {
        res.status(error.status || 500).json({ message: error.message });
    }
};

module.exports = {
    getAllReviews,
    getReviewById,
    createReview,
    updateReview,
    patchReview,
    deleteReview
};