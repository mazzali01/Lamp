import { initNav } from './nav.js';

const lampLogo = `${import.meta.env.BASE_URL}assets/newLampSF01.png`;

fetch(`${import.meta.env.BASE_URL}components/nav.html`)
    .then(response => {
        if (!response.ok) throw new Error(`Erro HTTP ${response.status}`);
        return response.text();
    })
    .then(data => {
        const header = document.getElementById('header');
        if (!header) return;
        header.innerHTML = data;

        const logoImg = document.querySelector('#nav .nav-logo, #nav img');
        if (logoImg) logoImg.src = lampLogo;

        initNav();
    })
    .catch(error => console.error("Erro ao carregar a navbar:", error));