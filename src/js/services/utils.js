import { ref, onValue } from "firebase/database";

export function reset() {
    const inputs = document.querySelectorAll("input[type='radio']");
    const result = document.querySelector('.resultado');
    result.style.display = 'none';
    inputs.forEach((input) => {
        input.checked = false;
        input.disabled = false;
        input.classList.remove('correto', 'incorreto');
    });
}

export function getSelected() {
    let answer;
    const inputs = document.querySelectorAll("input[type='radio']");
    inputs.forEach((input) => {
        if (input.checked) {
            answer = input.value;
        }
    });
    return answer;
}

import { get } from "firebase/database";

export function getDados(dataRef) {
    return get(dataRef).then((snapshot) => {
        if (snapshot.exists()) {
            return snapshot.val();
        }
        throw new Error("Dados não encontrados");
    });
}
