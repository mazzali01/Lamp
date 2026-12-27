import { ref as storageRef, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase/config.js";

// cria variaveis relacionadas ao firebase
export var file = null;//cria variavel onde será armazenada a foto do user

export async function setPFP(user){
    const fileRef = storageRef(storage,'user-pfp/' + user.uid);
    await uploadBytes(fileRef, file)
}


export function getFile(e){//recebe a foto do usuario
    file = e.target.files[0];//recebe o primeiro 'file' do evento
    console.log(file);
}
    
// Função para obter a foto padrão
export function getDefaultPhoto(){
        return new URL("../../assets/img/userPFP.png", import.meta.url).href;// cria uma referencia a ser utilizada na foto padrão
}

//getPFP

export function getPFP(user) { // recebe a foto do user já definida no banco de dados
    const fileRef = storageRef(storage, 'user-pfp/' + user.uid);
    getDownloadURL(fileRef).then((url) => { // baixa o URL da imagem
        const img = document.getElementById('pfp');

        if (img) { // caso o elemento img exista
            img.setAttribute('src', url); // define o src da imagem na página de perfil com o URL da imagem no storage
        }

        const nav = document.getElementById('pfpNav');
        if (nav) {
            nav.setAttribute('src', url); // mesma coisa do código acima
        }
    }).catch((error) => {
        if(error.code == 'storage/object-not-found'){
            const defaultRef = storageRef(storage, 'user-pfp/userPFP.png');
            getDownloadURL(defaultRef).then((url) => { // baixa o URL da imagem
                const img = document.getElementById('pfp');
        
                if (img) { // caso o elemento img exista
                    img.setAttribute('src', url); // define o src da imagem na página de perfil com o URL da imagem no storage
                }
        
                const nav = document.getElementById('pfpNav');
                if (nav) {
                    nav.setAttribute('src', url); // mesma coisa do código acima
                }
        
            }).catch(error =>{
                console.log('erro ao receber foto de perfil: ' + error.message)
            })
        }else{
            console.log('erro ao receber foto de perfil: ' + error.message)
        }
    });
}
export function editFile(blob){
    file = new File([blob], "userPFP.png", { type: 'image/png' });
}