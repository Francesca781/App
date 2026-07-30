import type { Developer } from "../Types/developer";
import './DevCard.css';
import FrontEndAverage from "../functions/FrontEndAverage";
import BackEndAverage from "../functions/BackEndAverage";
import OverallAverage from "../functions/OverallAverage";
import SkillBar from "../functions/Bars";

export default function CreateCard({ devA, devB }: { devA: Developer | null, devB: Developer | null }) {
    // arrow function per formattare il gender; se f = femminile, se m = maschile
    const formatGender = (gender?: string) => {
        if (!gender) return '';
        const g = gender.toLowerCase();
        if (g === 'f' || g === 'femminile') return 'Femminile';
        if (g === 'm' || g === 'maschile') return 'Maschile';
        return gender;
    };

    return (
        <div className="dev-cards-container">
            {/*--- SCHEDA DEV A ---*/}
            {devA && (
                <div className="dev-card selected-a">
                    {/* header della card in cui l'immagine del profilo viene impostata dinamicamente come sfondo */}
                    <div 
                        className="dev-card-header" 
                        style={{ backgroundImage: `url(${devA.imageUrl})` }}
                    >
                        {/* badge che indica se il dev selezionato è A o B */}
                        <span className="dev-tag dev-tag-a">DEV A</span>

                        {/* overlay scuro sopra l'immagine per rendere leggibile il testo sottostante */}
                        <div className="dev-card-overlay">
                            <h2 className="dev-card-name">{devA.firstname} {devA.lastname}</h2>
                            <p className="dev-card-meta">
                                Nato/a il {devA.birthDate} Genere: {formatGender(devA.gender)}
                            </p>
                        </div>
                    </div>

                    {/* sezione contenente i 3 box relativi ai punteggi medi delle skill: front-end, back-end e overall */}
                    <div className="dev-card-scores">
                        {/* box punteggio medio front-end */}
                        <div className="dev-score-box">
                            <span className="dev-score-label">FRONT-END</span>
                            <div className="dev-score-val"><FrontEndAverage dev={devA} /></div>
                        </div>
                        {/* box punteggio medio back-end */}
                        <div className="dev-score-box">
                            <span className="dev-score-label">BACK-END</span>
                            <div className="dev-score-val"><BackEndAverage dev={devA} /></div>
                        </div>
                        {/* box punteggio medio complessivo */}
                        <div className="dev-score-box">
                            <span className="dev-score-label">OVERALL</span>
                            <div className="dev-score-val"><OverallAverage dev={devA} /></div>
                        </div>
                    </div>

                    {/* contenitore delle diverse card con le bar di punteggio relativi alle singole skill di ogni developer */}
                    <div className="dev-card-bars">
                        <SkillBar skills={devA.skills} />
                    </div>
                </div>
            )}

            {/*--- SEPARATORE VS ---*/}
            <div className="dev-card-vs">VS</div>

            {/*--- SCHEDA DEV B ---*/}
            {devB && (
                <div className="dev-card selected-b">
                    <div 
                        className="dev-card-header" 
                        style={{ backgroundImage: `url(${devB.imageUrl})` }}
                    >
                        <span className="dev-tag dev-tag-b">DEV B</span>
                        <div className="dev-card-overlay">
                            <h2 className="dev-card-name">{devB.firstname} {devB.lastname}</h2>
                            <p className="dev-card-meta">
                                Nato/a il {devB.birthDate} Genere: {formatGender(devB.gender)}
                            </p>
                        </div>
                    </div>

                    <div className="dev-card-scores">
                        <div className="dev-score-box">
                            <span className="dev-score-label">FRONT-END</span>
                            <div className="dev-score-val"><FrontEndAverage dev={devB} /></div>
                        </div>
                        <div className="dev-score-box">
                            <span className="dev-score-label">BACK-END</span>
                            <div className="dev-score-val"><BackEndAverage dev={devB} /></div>
                        </div>
                        <div className="dev-score-box">
                            <span className="dev-score-label">OVERALL</span>
                            <div className="dev-score-val"><OverallAverage dev={devB} /></div>
                        </div>
                    </div>

                    <div className="dev-card-bars">
                        <SkillBar skills={devB.skills} />
                    </div>
                </div>
            )}
        </div>
    );
}