import { ref, query, orderByKey, limitToLast, get } from "firebase/database";
import { bd } from "../firebase/config.js";

// Configuração do Firebase
// Inicializando o Firebase
// Função para obter a última questão respondida pelo usuário
export async function getLastQuestion(uid, topic, diff) {
    const questionsRef = ref(bd, `userResults/${uid}/questions/${topic}/${diff}`);
    const lastQuestionQuery = await query(questionsRef, orderByKey(), limitToLast(1));
    try {
        const snapshot = await get(lastQuestionQuery);
        if (snapshot.exists()) {
            let lastQuestionKey;
            snapshot.forEach(childSnapshot => {
                lastQuestionKey = childSnapshot.key;
            });
            return parseInt(lastQuestionKey); // Certifique-se de que está retornando um número
        } else {
            return null;
        }
    } catch (error) {
        console.error("Erro ao obter a última questão:", error);
        throw error;
    }
}
