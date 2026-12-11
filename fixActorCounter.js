
const db = require("./configuration/firebaseConfig");

async function fixActorCounter() {
    try {
        const snapshot = await db.collection("actors").get();

        let highestId = 0;

        snapshot.forEach((doc) => {
            const data = doc.data();
            const id = Number(data.actorId ?? doc.id);

            if (Number.isSafeInteger(id) && id > highestId) {
                highestId = id;
            }
        });

        await db.collection("idCounters")
            .doc("actors")
            .set({
                lastId: highestId
            });

        console.log("Actor counter repaired successfully!");
        console.log("Last ID:", highestId);
        console.log("Next actor ID:", highestId + 1);

    } catch (error) {
        console.error("Failed to repair actor counter:", error);
    }
}

fixActorCounter();
