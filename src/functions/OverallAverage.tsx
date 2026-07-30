import type { Developer } from "../Types/developer";

export default function OverallAverage ({dev} : {dev: Developer}): number {
    let sum = 0 // variabile in cui andrò a sommare tutti i voti di ogni skill
    let count = 0 // variabile in cui conto le skill
    let meanOverall = 0 // variabile dove salvo il calcolo della media

    for (let i = 0; i < dev.skills.length; i++) {
        sum += dev.skills[i].value //per ogni skill che viene trovata viene sommato il valore corrispondente 
        count++ // aggiorno ogni volta il contatore
    }

    if(count === 0) return 0 // controllo per dire che se count rimane a 0 allora anche la media sarà 0

    meanOverall = sum/count 
    
    return meanOverall
}