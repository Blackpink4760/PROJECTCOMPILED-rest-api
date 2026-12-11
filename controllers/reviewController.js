
const { db, generateNumericId, applyQueryParams } =
    require("./controllerHelpers");

// GET ALL REVIEWS
const getAllReviews = async (req, res) => {
    try {
        const snapshot = await db.collection("reviews").get();

        const reviews = snapshot.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id
        }));

        return res.status(200).json(applyQueryParams(reviews, req.query, res));
    } catch (error) {
        console.error("GET ALL REVIEWS ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// GET REVIEW BY ID
const getReviewById = async (req, res) => {
    try {
        const doc = await db.collection("reviews")
            .doc(req.params.id)
            .get();

        if (!doc.exists) {
            return res.status(404).json({
                message: "Review not found."
            });
        }

        return res.status(200).json({
            ...doc.data(),
            id: doc.id
        });
    } catch (error) {
        console.error("GET REVIEW BY ID ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// POST - CREATE REVIEW
const createReview = async (req, res) => {
    try {
        const {
            movieId,
            reviewerName,
            rating,
            comment,
            reviewDate
        } = req.body;

        if (
            movieId === undefined ||
            typeof reviewerName !== "string" ||
            !reviewerName.trim() ||
            rating === undefined ||
            typeof comment !== "string" ||
            !comment.trim()
        ) {
            return res.status(400).json({
                message: "Movie ID, reviewer name, rating, and comment are required."
            });
        }

        const numericMovieId = Number(movieId);

        if (!Number.isSafeInteger(numericMovieId) || numericMovieId <= 0) {
            return res.status(400).json({
                message: "Invalid movie ID."
            });
        }

        const movieDoc = await db.collection("movies")
            .doc(String(numericMovieId))
            .get();

        if (!movieDoc.exists) {
            return res.status(404).json({
                message: "The movie for this review was not found."
            });
        }

        if (
            typeof rating !== "number" ||
            rating < 0 ||
            rating > 5
        ) {
            return res.status(400).json({
                message: "Rating must be a number between 0 and 5."
            });
        }

        const reviewId = await generateNumericId("reviews");

        const reviewData = {
            reviewId,
            movieId: numericMovieId,
            reviewerName: reviewerName.trim(),
            rating,
            comment: comment.trim(),
            reviewDate: reviewDate || new Date().toISOString(),
            userId: req.user.uid
        };

        await db.collection("reviews")
            .doc(String(reviewId))
            .set(reviewData);

        return res.status(201).json({
            message: "Review created successfully.",
            id: String(reviewId),
            ...reviewData
        });

    } catch (error) {
        console.error("CREATE REVIEW ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// PUT - UPDATE REVIEW
const updateReview = async (req, res) => {
    return patchReview(req, res);
};

// PATCH - PARTIALLY UPDATE REVIEW
const patchReview = async (req, res) => {
    try {
        const reviewRef = db.collection("reviews")
            .doc(req.params.id);

        const reviewDoc = await reviewRef.get();

        if (!reviewDoc.exists) {
            return res.status(404).json({
                message: "Review not found."
            });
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
            const numericMovieId = Number(updates.movieId);

            if (
                !Number.isSafeInteger(numericMovieId) ||
                numericMovieId <= 0
            ) {
                return res.status(400).json({
                    message: "Invalid movie ID."
                });
            }

            const movieDoc = await db.collection("movies")
                .doc(String(numericMovieId))
                .get();

            if (!movieDoc.exists) {
                return res.status(404).json({
                    message: "The movie for this review was not found."
                });
            }

            updates.movieId = numericMovieId;
        }

        await reviewRef.update(updates);

        const updatedDoc = await reviewRef.get();

        return res.status(200).json({
            message: "Review updated successfully.",
            id: updatedDoc.id,
            ...updatedDoc.data()
        });

    } catch (error) {
        console.error("UPDATE REVIEW ERROR:", error);
        return res.status(500).json({ message: error.message });
    }
};

// DELETE REVIEW
const deleteReview = async (req, res) => {
    try {
        const reviewRef = db.collection("reviews")
            .doc(req.params.id);

        const reviewDoc = await reviewRef.get();

        if (!reviewDoc.exists) {
            return res.status(404).json({
                message: "Review not found."
            });
        }

        await reviewRef.delete();

        return res.status(200).json({
            message: "Review deleted successfully."
        });

    } catch (error) {
        console.error("DELETE REVIEW ERROR:", error);
        return res.status(500).json({ message: error.message });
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
