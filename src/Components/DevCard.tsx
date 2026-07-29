import type { Developer } from "../Types/developer";
import './DevCard.css';
import FrontEndAverage from "../functions/frontEndAverage";
import BackEndAverage from "../functions/BackEndAverage";
import OverallAverage from "../functions/OverallAverage";
import SkillBar from "../functions/Bars";

export default function CreateCard({ devA, devB }: { devA: Developer | null, devB: Developer | null }) {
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
                    <div 
                        className="dev-card-header" 
                        style={{ backgroundImage: `url(${devA.imageUrl})` }}
                    >
                        <span className="dev-tag dev-tag-a">DEV A</span>
                        <div className="dev-card-overlay">
                            <h2 className="dev-card-name">{devA.firstname} {devA.lastname}</h2>
                            <p className="dev-card-meta">
                                Nato/a il {devA.birthDate} Genere: {formatGender(devA.gender)}
                            </p>
                        </div>
                    </div>

                    <div className="dev-card-scores">
                        <div className="dev-score-box">
                            <span className="dev-score-label">FRONT-END</span>
                            <div className="dev-score-val"><FrontEndAverage dev={devA} /></div>
                        </div>
                        <div className="dev-score-box">
                            <span className="dev-score-label">BACK-END</span>
                            <div className="dev-score-val"><BackEndAverage dev={devA} /></div>
                        </div>
                        <div className="dev-score-box">
                            <span className="dev-score-label">OVERALL</span>
                            <div className="dev-score-val"><OverallAverage dev={devA} /></div>
                        </div>
                    </div>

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