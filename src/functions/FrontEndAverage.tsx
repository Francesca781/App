import type { Developer } from "../Types/developer";

export default function FrontEndAverage ({dev}: {dev: Developer}): number {
    let sum = 0
    let count = 0
    let meanFrontEnd = 0

    for (let i = 0; i < dev.skills.length; i++) {
        if(dev.skills[i].type == 'front-end') {
            sum += dev.skills[i].value
            count++
        }
    }

    if (count === 0) return 0
    
    meanFrontEnd = sum / count

    return meanFrontEnd
}