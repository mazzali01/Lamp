
import { logar } from './exportLogin.js'
const button = document.getElementById('bt_login');
const email = document.getElementById('email');
const senha = document.getElementById('senha');

button.addEventListener('click', function(e){
    logar(e)
} )

// const google = document.getElementById('loginWithGoogle')

// google.addEventListener('click', (e)=>{
//     loginWithGoogle(e);
// })


