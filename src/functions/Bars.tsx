import type { Skill } from "../Types/developer";
import './Bars.css'

export default function SkillBar({ skills }: { skills: Skill[] }) {
    return (
        <div className="skills-list">
            {/* ciclo sull'array skills e mi faccio restituire un nuovo elemento per ogni competenza tenendo traccia dell'index  */}
            {skills.map((skill, index) => {
                let isFrontEnd: boolean

                if(skill.type == 'front-end') {
                    isFrontEnd = true
                } 
                else {
                    isFrontEnd = false 
                }

                return (
                    <div key={index} className="skill-card"> {/* credo una card per ogni competenza, uso come key l'indice di cui ho tenuto traccia nel map */}
                        <div className="skill-header">
                            {/* titolo della card che contiene la bar delle competenze con nome della skill e tipo (front-end/back-end) */}
                            <div className="skill-title">
                                <span className="skill-name">{skill.label}</span>
                                <span className="skill-type">{skill.type}</span>
                            </div>
                            {/* valore numerico in centesimi della skill */}
                            <span className="skill-value">{skill.value}/100</span>
                        </div>
                        
                        {/* bar colorata della competenza in base al punteggio */}
                        <div className="progress-track">
                            <div className={`progress-fill ${isFrontEnd ? 'front-end' : 'back-end'}`}
                                style={{ width: `${skill.value}%` }}> {/* riempio la bar in base al valore del punteggio di quella skill */}
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}