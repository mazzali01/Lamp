
import { initNav } from './nav.js';

fetch(`${import.meta.env.BASE_URL}components/nav.html`)
    .then(response => {
        if (!response.ok) throw new Error(`Erro HTTP ${response.status}`);
        return response.text();
    })
    .then(data => {
        document.getElementById('header').innerHTML = data;
        initNav();
    })
    .catch(error => console.error("Erro ao carregar a navbar:", error));