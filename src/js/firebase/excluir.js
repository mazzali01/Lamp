import { set, ref } from "firebase/database";
import { bd, auth } from "./config.js";
import { mod } from "./verificacao.js";
//cria variaveis relacionadas ao banco de dados
const button = document.getElementById("excluir");
button.addEventListener("click", (e) =>{
    let resp = confirm('Certeza que deseja excluir a sua conta?');
    const user = auth.currentUser;
    if(resp){// se o user tiver certeza que deseja excluir a sua conta o seguite codigo será executado
        
        e.preventDefault();
        mod(false);// modifica o valor da verificação, cancelando ela.
    
        const senha = prompt('para excluir sua conta, precisamos que infome a sua senha')
    
        auth.signOut().then(() =>{//tira o user de sua conta para poder loga-lo novamente
            signInWithEmailAndPassword(auth, user.email, senha).then(() =>{//reliza um login para verificar a segurança da exclusão de conta
                user.delete().then(() =>{//deleta user
                    const userRef = ref(bd, 'user/' + user.uid);
                    const userResultsRef = ref(bd, `userResults/${user.uid}`)
                    set(userRef, null).then(() =>{//apaga dados do banco
                        console.log('dados excluidos com sucesso');
                        set(userResultsRef, null).then( ()=> {
                            console.log('resultados excluídos com sucesso')
                        });
                    }).catch((error) =>{
                        console.log('erro ao excluir dados: ' + error.message);
                        alert('não conseguimos excluir a sua conta, tente novamente mais tarde.')
                    });
                    window.location = '../index.html';

                }).catch((error) =>{
                    console.log('erro ao excluir usuário: ' + error.message);
                    alert('erro ao excluir usuário, tente novamente mais tarde.');
                });

            }).catch((error) =>{
                console.log('erro ao excluir dados: ' + error.message);
                alert('erro ao excluir dados, tente novamente mais tarde.')
            });


        }).catch((error) =>{
            alert('erro ao excluir conta, tente novamente depois.');
        })

    }
})