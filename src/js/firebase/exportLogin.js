
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./config.js";

const button = document.getElementById('bt_login');
const email = document.getElementById('email');
const senha = document.getElementById('senha');

//cria a function de login para exportala em diversas paginas
function logar(e){
    e.preventDefault();
    const userEmail = email.value;
    const userSenha = senha.value;
    loginUser(auth ,userEmail, userSenha);
}



function loginUser(auth, userEmail, userSenha){
    signInWithEmailAndPassword(auth, userEmail, userSenha).then((userCredential) =>{//entra na conta do user
        console.log("login bem sucedido: " + userCredential.user);
        localStorage.setItem('logado', true)

        }).then(() =>{
            const user = auth.currentUser;
            if(user){// se existir um user ele será levado para a tela de dashboard
                localStorage.setItem('localUser', user);
                window.location = 'dashboard.html';
            }else{
                alert("Erro ao realizar o login")
            }
        }).catch(error =>{
            console.error("Erro ao realizar o login: " + error);
            if(error.code == 'auth/invalid-credential' ){
                alert("Email ou senha incorreto, tente novamente")
            } else {
                alert("Não foi possível entrar. Verifique sua conexão e tente novamente.");
            }
            email.value = '';
            senha.value = '';
        })
}


export {logar, loginUser}

//esse arquivo serve somente para exportar o login para ser utilizado em qualquer arquivo que necessitar, foi a unica maneira de exportar uma function que eu consegui fazer funcionar.