
const db = require("./configuration/firebaseConfig");

async function fixReviewCounter() {
    try {
        const snapshot = await db.collection("reviews").get();

        let highestId = 0;

        snapshot.forEach((doc) => {
            const data = doc.data();
            const id = Number(data.reviewId ?? doc.id);

            if (Number.isSafeInteger(id) && id > highestId) {
                highestId = id;
            }
        });

        await db.collection("idCounters")
            .doc("reviews")
            .set({
                lastId: highestId
            });

        console.log("Review counter repaired successfully!");
        console.log("Last ID:", highestId);
        console.log("Next review ID:", highestId + 1);

    } catch (error) {
        console.error("Failed to repair review counter:", error);
    }
}

fixReviewCounter();
