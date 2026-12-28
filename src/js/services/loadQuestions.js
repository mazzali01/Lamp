import { ref, get } from "firebase/database";
import { bd } from "../firebase/config.js";
import { reset, getDados } from "./utils.js";
import { checkPreviousAnswer } from "./checkAnswers.js";
import { mostrarResultado } from "../ui/showResults.js";
import { getLastQuestion } from "./getLastQuestion.js";

const enunciado = document.getElementById("enunciado");
const labels = document.querySelectorAll(".label-resp");
const nextQuestion = document.getElementById("nextQuestion");
const submit = document.getElementById("submit");
const verificaEl = document.getElementById("verifica");
const fonte = document.getElementById("fonte");
const comando = document.getElementById("comando");
const trade = document.querySelector(".trade");
const rm2 = document.getElementById("rm2");
const markR = document.getElementById("markR");

function getQuizContext() {
    const topic = localStorage.getItem("topic");
    const diff = localStorage.getItem("diff");
    const diffRef =
        localStorage.getItem("questionRef") ||
        (topic && diff ? `questions/${topic}/${diff}` : null);
    return { topic, diff, diffRef };
}

// Usa get() em vez de onValue() (sem listener aberto) e snapshot.size
// para não contar o índice 0 (null) que o RTDB cria em chaves numéricas
const getLength = async (diffRef) => {
    if (!diffRef) return 0;
    const snapshot = await get(ref(bd, diffRef));
    return snapshot.exists() ? snapshot.size : 0;
};

// Função para carregar uma questão
export async function loadQuestion(uid, acertos, verifica = verificaEl, exp) {
    try {
        const { topic, diff, diffRef } = getQuizContext();
        if (!topic || !diff || !diffRef) {
            mostrarResultado(acertos, 0, exp);
            return { currentQuestion: 1, quizLength: 0 };
        }

        const quizLength = await getLength(diffRef);
        const lastQuestion = await getLastQuestion(uid, topic, diff);

        const parsedLast = lastQuestion !== null ? parseInt(lastQuestion, 10) : NaN;
        const currentQuestion = Number.isNaN(parsedLast) ? 1 : parsedLast + 1;

        if (currentQuestion <= quizLength) {
            if (trade) trade.style.display = "flex";
            if (rm2) rm2.className = "";
            if (markR) markR.className = "";

            labels.forEach((label) => {
                label.style.display = "flex";
            });

            const questionRef = ref(bd, `questions/${topic}/${diff}/${currentQuestion}`);
            const questionData = await getDados(questionRef);

            if (fonte) fonte.innerText = questionData.fonte ?? "";
            if (enunciado) enunciado.innerHTML = questionData.enunciado ?? "";
            if (comando) comando.innerHTML = questionData.comando ?? "";

            const altKeys = ["a", "b", "c", "d", "e"];
            altKeys.forEach((key, index) => {
                if (labels[index]) {
                    labels[index].innerHTML = questionData.alternativas?.[key] ?? "";
                }
            });

            reset();

            if (nextQuestion) nextQuestion.style.display = "none";
            if (submit) submit.style.display = "none";
            if (verifica) verifica.style.display = "none";

            if (currentQuestion === quizLength && verifica) {
                verifica.style.display = "flex";
            }

            checkPreviousAnswer(
                uid,
                diffRef,
                currentQuestion,
                questionData,
                quizLength,
                verifica,
                acertos
            );

            return {
                questionData,
                quizLength,
                currentQuestion
            };
        }

        mostrarResultado(acertos, quizLength, exp);
        return { currentQuestion, quizLength };
    } catch (error) {
        console.error("Ocorreu um erro ao carregar o questionário:", error);
        throw error;
    }
}