import './Summary.css'
import type { Developer } from '../Types/developer'
import FrontEndAverage from '../functions/FrontEndAverage'
import BackEndAverage from '../functions/BackEndAverage'
import OverallAverage from '../functions/OverallAverage'

export default function Summary({ devA, devB }: { devA: Developer | null, devB: Developer | null }) {
    // mostra il blocco solo quando entrambi i dev sono stati selezionati
    if (!devA || !devB) return null

    // array che contiene i nomi di tutte le skill dei due developers selezionati
    const allSkills: string[] = []

    // inserisco nell'array allSkills tutte le competenze del devA
    for (let i = 0; i < devA.skills.length; i++) {
        allSkills.push(devA.skills[i].label)
    }

    // inserisco nell'array allSkills tutte le competenze del devB se non sono già state inserite dal ciclo fatto su devA
    for (let i = 0; i < devB.skills.length; i++) {
        let presentSkills = false

        for (let j = 0; j < allSkills.length; j++) {
            if (allSkills[j] == devB.skills[i].label) {
                presentSkills = true
                break // se è già stata aggiunta prima non faccio il push ed esco dal ciclo
            }
        }
        if (!presentSkills) {
            allSkills.push(devB.skills[i].label)
        } // se invece non era ancora stata aggiunta perché in devA non c'era faccio il push
    }

    // formatta graficamente il vincitore con la relativa classe CSS per il colore del nome
    const winnerName = (winner: Developer | 'tie') => {
        if (winner == 'tie') {
            return (
                <span className='winner-tie'>entrambi, sono pari.</span>
            )
        }
        // controlla se il vincitore è devA confrontando gli ID
        const isDevA = winner.id == devA.id
        return (
            <span className={isDevA ? 'dev-a-name' : 'dev-b-name'}>
                {winner.firstname} {winner.lastname}
            </span>
        )
    }

    // conterrà tutte le card con la statistica calcolata
    const skillCards = []

    
    for (let i = 0; i < allSkills.length; i++) {
        const label = allSkills[i]
        
        // cerca e ricava il punteggio per una specifica skill di devA
        let valA = 0
        for (let j = 0; j < devA.skills.length; j++) {
            if (devA.skills[j].label == label) {
                valA = devA.skills[j].value
                break
            }
        }

        // cerca e ricava il punteggio per una specifica skill di devB
        let valB = 0
        for (let k = 0; k < devB.skills.length; k++) {
            if (devB.skills[k].label == label) {
                valB = devB.skills[k].value
                break
            }
        }

        //confronta i valori e determina il vincitore di questa competenza
        let winner: Developer | 'tie'
        if (valA > valB) {
            winner = devA
        }
        else if (valB > valA) {
            winner = devB
        }
        else {
            winner = 'tie'
        }

        // faccio il push dei valori calcolati in skillCards
        skillCards.push(
            <div key={label} className='summary-card skill-border'>
                <p className='summary-card-description'>
                    Se vuoi il migliore in {label}, scegli: {winnerName(winner)}
                </p>
            </div>
        )
    }

    // calcolo vincitore front-end confrontando i due punteggi medi
    const feA = FrontEndAverage({ dev: devA })
    const feB = FrontEndAverage({ dev: devB })
    let feWinner: Developer | 'tie' = 'tie'
    if (feA > feB) feWinner = devA
    else if (feB > feA) feWinner = devB

    // calcolo vincitore back-end confrontando i due punteggi medi
    const beA = BackEndAverage({ dev: devA })
    const beB = BackEndAverage({ dev: devB })
    let beWinner: Developer | 'tie' = 'tie'
    if (beA > beB) beWinner = devA
    else if (beB > beA) beWinner = devB

    // calcolo il migliore complessivamente confrontando i due punteggi di overall
    const ovA = OverallAverage({ dev: devA })
    const ovB = OverallAverage({ dev: devB })
    let ovWinner: Developer | 'tie' = 'tie'
    if (ovA > ovB) ovWinner = devA
    else if (ovB > ovA) ovWinner = devB

    return (
        <div className='summary-container'>

            {/* Schede per ciascuna skill */}
            <div className='summary-grid'>
                {skillCards}

                {/* Scheda per Front-End */}
                <div className='summary-card fe-border'>
                    <p>Il migliore nel Front-End è: {winnerName(feWinner)}</p>
                </div>

                {/* Scheda per Back-End */}
                <div className='summary-card be-border'>
                    <p>Il migliore nel Back-End è: {winnerName(beWinner)}</p>
                </div>
            </div>

            {/* Scheda per migliore complessivamente */}
            <div className='summary-card overall-card ov-border'>
                <p>Il migliore complessivamente è: {winnerName(ovWinner)}</p>
            </div>

        </div>
    )
}