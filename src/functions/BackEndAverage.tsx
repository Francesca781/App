import type { Developer } from "../Types/developer";

export default function BackEndAverage ({dev} : {dev: Developer}): number {
    let sum = 0
    let count = 0
    let meanBackEnd = 0

    for (let i = 0; i < dev.skills.length; i++) {
        if(dev.skills[i].type == 'back-end') {
            sum += dev.skills[i].value
            count++
        }
    }

    if (count === 0) return 0
    
    meanBackEnd = sum / count

    return meanBackEnd
}