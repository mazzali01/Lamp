import { ref, get, child, update } from "firebase/database";
import { onAuthStateChanged} from "firebase/auth";
import { bd, auth } from "../firebase/config.js";
import { getDados } from "./utils.js";

const inputs = document.querySelectorAll("input[type='radio']");
const labels = document.querySelectorAll('.label-resp');
        
const rm2 = document.getElementById("rm2");
const markR = document.getElementById("markR");

const inputLabelMap = {};
inputs.forEach(input => {
    const id = input.id;
    const label = document.querySelector(`label[for='${id}']`);
    inputLabelMap[id] = label;
});

export async function remove2(uid, currentQuestion, exp) {
    const topic = localStorage.getItem('topic');
    const diff  = localStorage.getItem('diff');
    
    const questionRef   = ref(bd, `questions/${topic}/${diff}/${currentQuestion}`);
    const lumensRef     = ref(bd, `user/${uid}`);
    const userData = await getDados(lumensRef);

    const lumensChild = child(lumensRef, 'Lumens')
    const lumensData  = await getDados(lumensChild)
    var lumens = exp + lumensData;

    const questionData = await getDados(questionRef);
    const resp = questionData.resposta;

    if(lumens >= 500){
        lumens -= 500;
        rm2.setAttribute('class', 'tradeV');

        await update(lumensRef, {Lumens: lumens})

        let contador = 2 ; 
        for(let i = 0; i < contador; i++){
            const random = Math.floor(Math.random() * inputs.length);
            const input = inputs[random];
            const label = inputLabelMap[input.id]
    
            if(input.value != resp &&  label.style.display != 'none'){
                label.style.display = 'none';
            }else{
                contador ++;
            }
    
        }

    }else{
        rm2.setAttribute('class', 'tradeF');
    }
} 

export async function markAsnwer(uid, currentQuestion, exp){
    const topic = localStorage.getItem('topic');
    const diff  = localStorage.getItem('diff');
    
    const questionRef   = ref(bd, `questions/${topic}/${diff}/${currentQuestion}`);
    const lumensRef     = ref(bd, `user/${uid}`);
    const userData      = await getDados(lumensRef);

    const lumensChild = child(lumensRef, 'Lumens')
    const lumensData  = await getDados(lumensChild)
    var lumens = exp + lumensData;

    const questionData = await getDados(questionRef);
    const resp = questionData.resposta;

    if(lumens >= 2000){
        lumens -= 2000;
        markR.setAttribute('class', 'tradeV')

        await update(lumensRef, {Lumens: lumens})

        let asnwer;
        inputs.forEach(input =>{
            if(input.value == resp){
                asnwer = input
                asnwer.checked = true;
            }
            
            if(input.value != resp){
                const label = inputLabelMap[input.id]
                input.disabled = true;
            }
        })


    }else{
        markR.setAttribute('class', 'tradeF')
    }


}