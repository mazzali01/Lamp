import { ref, child, get, set} from "firebase/database";
import { bd, auth } from "../firebase/config.js";

const subjects = document.querySelectorAll('.subject');

auth.onAuthStateChanged(async (user) =>{
    if (!user) return;
    const uid = user.uid;

    subjects.forEach(subject => {
        const topic = subject.id;
        setPerc(uid, topic)
    })
});


async function getDataTotal(uid, topic){
    const dataRef  = ref(bd, `userResults/${uid}/questions/${topic}`);

    const snapshot = await get(dataRef);
    var questionLength = 0;
    if(snapshot){
        snapshot.forEach(dificuldade =>{
            const data = dificuldade.val();
            
            questionLength += ((data.length) - 1);
        })
            
    }
    return questionLength   
}


async function getTopicLength(topic){
    const dataRef  = ref(bd, `questions/${topic}`);

    const snapshot = await get(dataRef);
    var topicLength = 0;
    if(snapshot){
        snapshot.forEach( dificuldade =>{
            const data = dificuldade.val();
            topicLength += (data.length) - 1;//menos 1 pq no meu banco de dados eu atribui 1 aos valores para facilitar o entendimento
        })
            
    }
    return topicLength   
}

async function calcPerc(questionLength, topicLength){
    var percentual = (questionLength/topicLength)*100;
    
    
    if(!isFinite(percentual)  || percentual <= 0 || isNaN(percentual)  ){
        percentual = 0;
    }
    
    return percentual.toFixed(0) + '%'
}

async function setPerc(uid, topic){
    const questionLength = await getDataTotal(uid, topic);

    const topicLength = await getTopicLength(topic);

    const percentual = await calcPerc(questionLength, topicLength);

    const subject = document.querySelector(`.subject[id='${topic}']`);
    const percElement = subject.lastElementChild;
    percElement.innerHTML = percentual;


}