import { ref, set } from "firebase/database";
import { bd } from "../firebase/config.js";
import { getSelected } from './utils.js';

const diffRef = localStorage.getItem('questionRef');

export async function setResp(uid,currentQuestion) {
    const answer = getSelected();
    const resposta = {
        resp: answer
    };

    const answerRef = ref(bd, `userResults/${uid}/${diffRef}/${(currentQuestion)}`);
    await set(answerRef, resposta);
        

}
