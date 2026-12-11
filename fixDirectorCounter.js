
const db = require("./configuration/firebaseConfig");

async function fixDirectorCounter() {
    try {
        const snapshot = await db.collection("directors").get();

        let highestId = 0;

        snapshot.forEach((doc) => {
            const data = doc.data();
            const id = Number(data.directorId ?? doc.id);

            if (Number.isSafeInteger(id) && id > highestId) {
                highestId = id;
            }
        });

        await db.collection("idCounters")
            .doc("directors")
            .set({
                lastId: highestId
            });

        console.log("Director counter repaired successfully!");
        console.log("Last ID:", highestId);
        console.log("Next director ID:", highestId + 1);

    } catch (error) {
        console.error("Failed to repair director counter:", error);
    }
}

fixDirectorCounter();
