
import { auth } from "./config.js";

const button = document.getElementById('logout');
button.addEventListener('click', (e)=>{
    e.preventDefault();
    const user = auth.currentUser;
    console.log(user)

    auth.signOut().then(() => {
        
    }).catch((error) =>{
        alert('não foi possivel realizar o logout, tente novamente mais tarde.\nErro: ' + error.message);
    })

});
