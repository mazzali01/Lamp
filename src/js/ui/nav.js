import { auth } from "../firebase/config.js";
import { getPFP } from "../services/getPFP.js";
import { initThemeToggle } from "./theme.js";

export function initNav() {
    const list = document.getElementById("lista");
    if (!list) return;
    initThemeToggle();

    auth.onAuthStateChanged((user) => {
        if (user) {
            const dashLi = document.createElement("li");
            const dashA = document.createElement("a");
            dashA.setAttribute("href", "dashboard.html");
            dashA.innerText = "Dashboard";
            dashLi.appendChild(dashA);

            // TODO: decidir se "store" (Fichas Girino) deve voltar a ser adicionado em list
            const store = document.createElement("li");
            const storeLink = document.createElement("a");
            store.setAttribute("id", "store");
            storeLink.innerText = "Fichas Girino";
            storeLink.setAttribute("href", "store.html");
            store.appendChild(storeLink);

            const profileLi = document.createElement("li");
            profileLi.setAttribute("id", "PFPli");
            const profileA = document.createElement("a");
            profileA.setAttribute("href", "profile.html");
            const profileImg = document.createElement("img");
            profileImg.setAttribute("id", "pfpNav");

            getPFP(user);
            profileA.appendChild(profileImg);
            profileLi.appendChild(profileA);

            const logoutLi = document.createElement("li");
            const logoutA = document.createElement("a");
            logoutA.setAttribute("id", "logout");
            logoutA.innerText = "Sair";
            logoutLi.appendChild(logoutA);

            logoutLi.addEventListener("click", (event) => {
                event.preventDefault();
                auth.signOut()
                    .then(() => {
                        window.location = "../index.html";
                    })
                    .catch((error) => {
                        alert("Não foi possível realizar o logout, tente novamente mais tarde.\nErro: " + error.message);
                    });
            });

            list.appendChild(dashLi);
            list.appendChild(logoutLi);
            list.appendChild(profileLi);
        } else {
            const loginLi = document.createElement("li");
            const loginA = document.createElement("a");
            loginA.setAttribute("href", "login.html");
            loginA.innerText = "Entrar";

            const cadastroLi = document.createElement("li");
            const cadastroA = document.createElement("a");
            cadastroA.setAttribute("href", "cadastro.html");
            cadastroA.innerText = "Cadastrar-se";

            loginLi.appendChild(loginA);
            cadastroLi.appendChild(cadastroA);
            list.appendChild(cadastroLi);
            list.appendChild(loginLi);
        }
    });
}
