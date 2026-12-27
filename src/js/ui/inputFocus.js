import { ref } from "firebase/database";
import { bd, auth } from "../firebase/config.js";
import getDados from "../services/getDados.js";
import { getPFP } from "../services/getPFP.js";

const nome      = document.getElementById('nome');
const apelido   = document.getElementById('apelido');
const email     = document.getElementById('email');
const tel       = document.getElementById('telefone');
const nasc      = document.getElementById('nasc');


auth.onAuthStateChanged((user) =>{
    if(user){
        const userRef = ref(bd, 'user/' + user.uid);

        getDados(userRef).then(dados => {//recebe os dados do user presentes no banco de dados
        
            //salvando os dados nas variaveis

            nome.setAttribute   ('data-default', dados.Nome);
            apelido.setAttribute('data-default', dados.Apelido);
            email.setAttribute  ('data-default', dados.Email);
            tel.setAttribute    ('data-default', dados.Telefone);
            nasc.setAttribute   ('data-default', dados.Nascimento);

            //mudando os valores dos inputs

            handleInputFocus(nome);
            handleInputFocus(apelido);
            handleInputFocus(email);
            handleInputFocus(tel);
            handleInputFocus(nasc)

            //definindo os valores no cardLeft

            const apLeft = document.getElementById('apLeft');
            const emailLeft = document.getElementById('emailLeft');

            function leftValues(input, dado){
                input.innerText = dado.getAttribute('data-default')
            }

            leftValues(apLeft, apelido)
            leftValues(emailLeft, email)
        
        }).catch(error =>{
            console.log('Erro ao receber dados do usuário: ' + error.message);
        })
        //PFP
        getPFP(user);
    }
});

function handleInputFocus(input){//function para mudar o valor do input se em focus ou não
    const defaultValue = input.getAttribute('data-default');//pega a referencia de qual input será alterado
    input.value = defaultValue;

    input.addEventListener('focus', () =>{
        input.value = '';// quando o user clicar no input o valor dele será nulo
    });
    input.addEventListener('blur', () => {
        if (input.value === '') {//se o valor do input não foi alterado ele será definido com os dados presentes no bd
            input.value = defaultValue;
        }
    });
}