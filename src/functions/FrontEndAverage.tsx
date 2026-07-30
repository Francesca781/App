import type { Developer } from "../Types/developer";

export default function FrontEndAverage ({dev}: {dev: Developer}): number {
    let sum = 0 // variabile in cui tengo traccia, sommandoli, dei punteggi relativi alle skill di tipo front-end
    let count = 0 // contatore del numero di skill front-end individuate
    let meanFrontEnd = 0 // variabile della media dei punteggi nelle skill front-end

    for (let i = 0; i < dev.skills.length; i++) {
        if(dev.skills[i].type == 'front-end') {
            sum += dev.skills[i].value
            count++
        }
    }

    if (count === 0) return 0 // controllo, se count è rimasto a 0 quel developer non ha skill front-end e quindi la media sarà 0
    
    meanFrontEnd = sum / count

    return meanFrontEnd
}