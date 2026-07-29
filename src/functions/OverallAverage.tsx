import type { Developer } from "../Types/developer";

export default function OverallAverage ({dev} : {dev: Developer}): number {
    let sum = 0
    let count = 0
    let meanOverall = 0

    for (let i = 0; i < dev.skills.length; i++) {
        sum += dev.skills[i].value
        count++
    }

    if(count === 0) return 0

    meanOverall = sum/count 
    
    return meanOverall
}