import { get, ref } from "firebase/database";
import { bd } from "../firebase/config.js";


export async function atualizarAcertos(uid) {
    
    const refAcertos = ref(bd, `userResults/${uid}`);
    const snapshot = await get(refAcertos);

    let acertos = 0;

    if (snapshot.exists()) {
        snapshot.forEach((semana) => {
            const keySemana = semana.key;
            if (keySemana.startsWith('semana ')) {
                semana.forEach((dia) => {
                    const keyDia = dia.key;
                    if (keyDia.startsWith('dia ')) {
                        const data = dia.val();
                        const topic = localStorage.getItem('topic');
                        const diff = localStorage.getItem('diff');
                        if(data && data[topic]){
                            const dataTopic = data[topic];
                            if (dataTopic && dataTopic[diff]){
                                const dataDiff = dataTopic[diff];
                                
                                if (dataDiff && dataDiff.acertos) {
                                    acertos += dataDiff.acertos;
                                }
                            }
                        }
                     
                    }
                });
            }
        });
    }
    return acertos
}