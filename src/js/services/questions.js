import { onAuthStateChanged } from "firebase/auth";
import { get, ref, child } from "firebase/database";
import { auth } from "../firebase/config.js";

import { loadQuestion } from './loadQuestions.js';
import { verificar } from './checkAnswers.js';
import { setResp } from './saveResps.js';
import { mostrarResultado } from '../ui/showResults.js';
import { getSelected } from "./utils.js";
import { saveUserData } from "./setResults.js";
import { atualizarAcertos } from "./getAcertos.js";
import { remove2, markAsnwer } from "./trade.js";
import { getLumens } from "./getResults.js";

let currentQuestion;
var firstQuestion;
let quizLength = 0;
let exp = 0;
let dados;

const nextQuestion = document.getElementById('nextQuestion');
const submit = document.getElementById('submit');
const verifica = document.getElementById('verifica');

// Inicializa o quiz
auth.onAuthStateChanged(async function (user){
    if (user) {
        const uid = user.uid;
        var acertos = await atualizarAcertos(uid);

        const lumens = await getLumens(uid)
        const lumensElement = document.getElementById('lumens');
        lumensElement.innerHTML = "Lumens: " + lumens;

        loadQuestion(uid, acertos, verifica, exp).then(({ questionData, quizLength: length, currentQuestion: questionAtual }) => {
            dados = questionData;
            quizLength = length;
            currentQuestion = questionAtual;
            firstQuestion = currentQuestion;
        });

        verifica.addEventListener('click', () => {
            const answer = getSelected();
            if(answer != undefined || answer != null){
                verificar(currentQuestion, quizLength, acertos, dados, verifica);
            }else{
                alert('Marque alguma das alternativas.')
            }
            
        });

        // Evento do botão de próxima questão
        nextQuestion.addEventListener('click', async () => {
            const answer = getSelected();
            await setResp(uid, currentQuestion);
            if (answer === dados.resposta) {
                acertos++;
                exp += 20;
            }
            
            currentQuestion++;
            if (currentQuestion <= quizLength) {
                loadQuestion(uid ,acertos, verifica, exp).then(({ questionData }) => {
                    dados = questionData;
                });
            } else {
                mostrarResultado(acertos, quizLength, exp);
            }
        });

        // Evento do botão de submit
        submit.addEventListener('click', async () => {
            await setResp(uid, currentQuestion);
            const answer = getSelected();
            if (answer === dados.resposta) {
                acertos++;
                exp += 20;
            }
            currentQuestion++;
            mostrarResultado(acertos, quizLength, exp);
        });

        // Salvando resultados ao clicar no botão de voltar
        const arrow = document.getElementById('back-arrow');
        arrow.addEventListener('click', async () => {

            await saveUserData(uid, currentQuestion, acertos, exp, firstQuestion);
            window.location = "courses.html";
        });

        
        //=============== TRADE ==================

        
        const rm2 = document.getElementById("rm2");
        const markR = document.getElementById("markR");
        
        rm2.addEventListener('click', async () =>{
            await remove2(uid, currentQuestion, exp);
        })

        markR.addEventListener('click', async () =>{
            await markAsnwer(uid, currentQuestion, exp);
        })

    }

});
