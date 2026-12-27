import { ref, get, child, onValue, query, orderByKey, limitToLast } from "firebase/database";
import { onAuthStateChanged } from "firebase/auth";
import { getTotalGeral, getLumens, getAcertos, getWeekProgress, getTopFour } from "./getResults.js";

const numTasks = document.getElementById('numTasks');
const numLumens = document.getElementById('numLumens');

function getResults(user) {
    return new Promise(async (resolve, reject) => {
        if (user) {
            try {
                const uid = user.uid;
                const tasks = await getTotalGeral(uid);
                const lumens = await getLumens(uid);

                numTasks.innerHTML = tasks;
                numLumens.innerHTML = lumens;

                const acertos = await getAcertos(uid);

                const weekProgress = await getWeekProgress(uid);

                const melhores = await getTopFour(uid);

                const results = {
                    tasks, acertos, weekProgress, melhores 
                };

                resolve(results);
            } catch (error) {
                reject(error);
            }
        } else {
            reject('No user is signed in');
        }
    });
}



export { getResults };
