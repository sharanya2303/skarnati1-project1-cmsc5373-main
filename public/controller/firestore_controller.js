import {
    getFirestore,
    collection, addDoc, 
    query, where, orderBy, getDocs, 
    limit, deleteDoc
} from "https://www.gstatic.com/firebasejs/11.2.0/firebase-firestore.js";

import { app } from "./firebase_core.js";

const DiceRollGameCollection = 'dicegame_collection';
const db = getFirestore(app);

export async function getUserGameState(userEmail) {
    try {
        const q = query(
            collection(db, DiceRollGameCollection),
            where("email", "==", userEmail),
            orderBy("timestamp", "desc"),
            limit(1)
        );

        const querySnapShot = await getDocs(q);
        if (!querySnapShot.empty) {
            console.log("Retrieved game state:", querySnapShot.docs[0].data());
            return querySnapShot.docs[0].data();
        } else {
            console.log("No previous game state found.");
            return null; // No game state found
        }
    } catch (error) {
        console.error("Error getting user game state:", error);
        throw error;
    }
}

export async function addDiceRollGameRecord(record) {
    try {
        await addDoc(collection(db, DiceRollGameCollection), record);
        console.log("Record added successfully");
    } catch (error) {
        console.error("Error adding record:", error);
    }
}


export async function getAllPlayRecords(email) {
    try {
        const recordList = [];
        const q = query(
            collection(db, DiceRollGameCollection),  
            where("email", "==", email),
            orderBy("timestamp", "desc")
        );

        const querySnapShot = await getDocs(q);
        querySnapShot.forEach(doc => {
            const { bet, won, balance, timestamp } = doc.data();
            recordList.push({ bet, won, balance, timestamp });
        });

        return recordList;
    } catch (error) {
        console.error("Error fetching play records:", error);
        throw error;
    }
}


export async function deleteAllPlayRecords(email) {
    try {
        const q = query(
            collection(db, DiceRollGameCollection),  
            where("email", "==", email)
        );
        const querySnapshot = await getDocs(q);

        const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
        await Promise.all(deletePromises);

        console.log("All play records deleted successfully.");
    } catch (e) {
        console.error("Error deleting play records:", e);
        throw e;
    }
}
