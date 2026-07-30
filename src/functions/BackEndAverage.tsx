import type { Developer } from "../Types/developer";

export default function BackEndAverage ({dev} : {dev: Developer}): number {
    let sum = 0 // variabile in cui tengo traccia, sommandoli, dei punteggi relativi alle skill di tipo back-end
    let count = 0 // contatore del numero di skill back-end individuate
    let meanBackEnd = 0 // variabile della media dei punteggi nelle skill back-end

    for (let i = 0; i < dev.skills.length; i++) {
        if(dev.skills[i].type == 'back-end') {
            sum += dev.skills[i].value
            count++
        }
    }

    if (count === 0) return 0 // controllo, se count è rimasto a 0 quel developer non ha skill back-end e quindi la media sarà 0
    
    meanBackEnd = sum / count

    return meanBackEnd
}