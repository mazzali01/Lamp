import { onValue } from "firebase/database";

function getDados(userRef){//exporta essa function para que eu possa a utilizar em qualquer lugar do site
    return new Promise((resolve, reject) =>{//faz com que essa function retorne uma promise
        onValue(userRef, (snapshot) =>{//tira um snapshot dos dados do user
            const dados = snapshot.val();
            if(dados){
                resolve(dados)//se der certo vai retornar o valor de dados na promisse
            }else{
                reject(new Error('Dados não encontrados'));//se der errado vai criar um erro
                console.log("Dados não encontrados");
            }
        }, (error) =>{
            reject(error)
            console.log(reject(error))
        })
    });
}


export default getDados;