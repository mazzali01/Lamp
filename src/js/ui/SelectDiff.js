import { ref } from "firebase/database";
import { setRef } from "../services/diffRef.js";
//functins para abrir e fechar a janela de dificuldade
var topic;
function fechar(){
    const diff = document.querySelector('.diff-box')
    diff.style.display = 'none';
}

function abrir(subject){
    const diff = document.querySelector('.diff-box')
    diff.style.display = 'flex';
    topic = subject.id;
}

//abrindo e fechando
const subject = document.querySelectorAll('.subject');
subject.forEach(subject => {
    subject.addEventListener('click', () =>{
        abrir(subject)
    })    
});

const exit = document.querySelector('.exit');
exit.addEventListener('click', () =>{
    fechar();
});

//definindo a referencia da dificuldade de acordo com a selecionada

const inputs = document.querySelectorAll("input[type='radio']");
inputs.forEach((input) =>{

    input.addEventListener('click', () =>{
        setRef(topic, input.value)
        
        fechar()
        window.location = 'quizzes.html'
    });

})






