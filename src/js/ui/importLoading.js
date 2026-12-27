import { ref } from "firebase/database";
import { onAuthStateChanged } from "firebase/auth";
import { bd, auth } from "../firebase/config.js";
import getDados from "../services/getDados.js";

// Função para exibir a tela de loading
function showLoadingScreen() {
    fetch(`${import.meta.env.BASE_URL}components/loading.html`)
        .then(response => response.text())
        .then(data => {
            document.querySelector('.loadingScreen').innerHTML = data;
            const logo = document.querySelector('.loadingScreen .image img');
            if (logo) {
                logo.src = new URL('../../assets/img/newLampSFW.png', import.meta.url).href;
            }
            document.body.classList.add('no-scroll'); // Adiciona a classe no-scroll ao body
        })
        .catch(error => {
            console.error("Erro ao carregar a tela de carregamento: ", error);
        });
}

// Função para ocultar a tela de loading
function hideLoadingScreen() {
    const loadingScreen = document.querySelector('.loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.display = 'none';
        loadingScreen.remove();
        document.body.classList.remove('no-scroll');
    }
}

// Exibir a tela de loading
showLoadingScreen();

auth.onAuthStateChanged((user) => {
    if (user) {
        const userRef = ref(bd, 'user/' + user.uid);
        getDados(userRef)
            .then(() => {
                // Ocultar a tela de loading após carregar os dados
                setTimeout(hideLoadingScreen, 1200);
            })
            .catch(error => {
                console.log("Erro ao obter dados do Firebase: ", error.message);
                // Ocultar a tela de loading mesmo em caso de erro
                setTimeout(hideLoadingScreen, 1200);
            });
    } else {
        // Se não houver um usuário autenticado, oculta a tela de loading após 2 segundos
        setTimeout(hideLoadingScreen, 1200);
    }
});