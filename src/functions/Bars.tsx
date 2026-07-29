import type { Skill } from "../Types/developer";
import './Bars.css'

export default function SkillBar({ skills }: { skills: Skill[] }) {
    return (
        <div className="skills-list">
            {skills.map((skill, index) => {
                const isFrontEnd = skill.type === 'front-end'
                return (
                    <div key={index} className="skill-card">
                        <div className="skill-header">
                            <div className="skill-title">
                                <span className="skill-name">{skill.label}</span>
                                <span className="skill-type">{skill.type}</span>
                            </div>
                            <span className="skill-value">{skill.value}/100</span>
                        </div>

                        <div className="progress-track">
                            <div className={`progress-fill ${isFrontEnd ? 'front-end' : 'back-end'}`}
                                style={{ width: `${skill.value}%` }}>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}