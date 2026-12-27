
import { auth } from "./config.js";
import { verifica } from "./verificacao.js";
// Usando getAuth aqui

document.addEventListener('DOMContentLoaded', function() {
    auth.onAuthStateChanged((user) =>{
        if(verifica){//se a verificação estiver ativa o usuario precisará estar logado para acessar certas paginas
            const currentUser = auth.currentUser;

            //verifica se tem um usuario logado.
            if(user){
                console.log("Usuario logado: " + user.uid);
            }else{
                console.log('Não há usuario logado logado');
                alert("você precisa estar logado para acessar essa pagina, realize o seu cadastro!");
                window.location = 'cadastro.html';
            }
        }
        
    })
});