import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useWorkExperiences } from '../../hooks/useWorkExperiences';
import './WorkExperience.css';

export const WorkExperience = () => {
    const { ref: experienceRef, isVisible: experienceVisible } = useScrollReveal();
    const { experiences, loading } = useWorkExperiences();

    return (
        <section id="experience" className={`experience scroll-reveal ${experienceVisible ? 'revealed' : ''}`} ref={experienceRef as React.RefObject<HTMLElement>}>
            <div className="section-container">
                <div className="experience-header">
                    <span className="section-tag">Experience</span>
                    <h2 className="section-title">Where I've Worked</h2>
                </div>

                {loading ? (
                    <div className="experience-timeline" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                        Loading experiences...
                    </div>
                ) : experiences.length === 0 ? (
                    <div className="experience-timeline" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                        No work experience data available yet.
                    </div>
                ) : (
                    <div className="experience-timeline">
                        {experiences.map((exp) => (
                            <div key={exp.id} className="experience-item">
                                <div className="experience-dot"></div>
                                <div className="experience-content">
                                    <h3>{exp.role}</h3>
                                    <h4>{exp.company}</h4>
                                    <span className="experience-duration">{exp.duration}</span>
                                    <ul>
                                        {exp.description.map((item, index) => (
                                            <li key={index}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};
