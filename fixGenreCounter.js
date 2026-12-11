
const db = require("./configuration/firebaseConfig");

async function fixGenreCounter() {
    try {
        // Get all existing genres
        const snapshot = await db.collection("genres").get();

        let highestId = 0;

        snapshot.forEach((doc) => {
            const data = doc.data();
            const id = Number(data.genreId ?? doc.id);

            if (Number.isSafeInteger(id) && id > highestId) {
                highestId = id;
            }
        });

        // Repair the genre counter
        await db.collection("idCounters")
            .doc("genres")
            .set({
                lastId: highestId
            });

        console.log("Genre counter repaired successfully!");
        console.log("Last ID:", highestId);
        console.log("Next genre ID:", highestId + 1);

    } catch (error) {
        console.error("Failed to repair genre counter:", error);
    }
}

fixGenreCounter();
