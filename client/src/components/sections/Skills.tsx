import type { Skill } from '../../types';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Skills.css';

const observabilitySkills: Skill[] = [
    { name: 'Splunk', level: 'advanced', category: 'support' },
    { name: 'AppDynamics', level: 'expert', category: 'support' },
    { name: 'Dynatrace', level: 'intermediate', category: 'support' },
    { name: 'Grafana', level: 'advanced', category: 'support' },
    { name: 'New Relic', level: 'intermediate', category: 'support' },
    { name: 'Kibana', level: 'intermediate', category: 'support' },
];

const databaseAndScriptingSkills: Skill[] = [
    { name: 'SQL Server', level: 'expert', category: 'technical' },
    { name: 'MySQL', level: 'expert', category: 'technical' },
    { name: 'Python', level: 'advanced', category: 'technical' },
    { name: 'Bash / Shell', level: 'expert', category: 'technical' },
    { name: 'Cron Jobs', level: 'expert', category: 'technical' },
    { name: 'C/C++', level: 'intermediate', category: 'technical' },
];

const cloudAndInfraSkills: Skill[] = [
    { name: 'AWS Cloud', level: 'advanced', category: 'technical' },
    { name: 'Linux / Unix', level: 'intermediate', category: 'technical' },
    { name: 'PuTTY / SSH', level: 'expert', category: 'technical' },
    { name: 'WinSCP', level: 'expert', category: 'technical' },
    { name: 'Git', level: 'intermediate', category: 'technical' },
    { name: 'Jenkins', level: 'intermediate', category: 'technical' },
];

const toolsAndCollabSkills: Skill[] = [
    { name: 'ServiceNow', level: 'expert', category: 'support' },
    { name: 'JIRA', level: 'advanced', category: 'support' },
    { name: 'Postman / cURL', level: 'advanced', category: 'support' },
    { name: 'Scrum', level: 'advanced', category: 'support' },
    { name: 'Confluence', level: 'expert', category: 'support' },
    { name: 'Teams', level: 'expert', category: 'support' },
];

const getLevelColor = (level: string) => {
    switch (level) {
        case 'expert': return 'var(--skill-expert-color)';
        case 'advanced': return 'var(--skill-advanced-color)';
        case 'intermediate': return 'var(--skill-intermediate-color)';
        default: return 'var(--text-muted)';
    }
};

export const Skills = () => {
    const { ref: skillsRef, isVisible: skillsVisible } = useScrollReveal();

    const skillCategories = [
        {
            title: 'Monitoring & Observability',
            icon: (
                <svg viewBox="0 0 24 24" className="category-svg">
                    <line x1="18" y1="20" x2="18" y2="10"></line>
                    <line x1="12" y1="20" x2="12" y2="4"></line>
                    <line x1="6" y1="20" x2="6" y2="14"></line>
                </svg>
            ),
            skills: observabilitySkills
        },
        {
            title: 'Databases & Scripting',
            icon: (
                <svg viewBox="0 0 24 24" className="category-svg">
                    <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
                    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"></path>
                </svg>
            ),
            skills: databaseAndScriptingSkills
        },
        {
            title: 'Cloud & Infrastructure',
            icon: (
                <svg viewBox="0 0 24 24" className="category-svg">
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
                </svg>
            ),
            skills: cloudAndInfraSkills
        },
        {
            title: 'ITSM & Collaboration',
            icon: (
                <svg viewBox="0 0 24 24" className="category-svg">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
            ),
            skills: toolsAndCollabSkills
        }
    ];

    return (
        <section id="skills" className={`skills scroll-reveal ${skillsVisible ? 'revealed' : ''}`} ref={skillsRef as React.RefObject<HTMLElement>}>
            <div className="section-container">
                <div className="skills-header">
                    <span className="section-tag">Skills</span>
                    <h2 className="section-title">Tools of the Trade</h2>
                </div>

                <div className="skills-grid">
                    {skillCategories.map(category => (
                        <div key={category.title} className="skills-category">
                            <div className="category-header">
                                <span className="category-icon">{category.icon}</span>
                                <h3>{category.title}</h3>
                            </div>
                            <div className="skills-list">
                                {category.skills.map(skill => (
                                    <div
                                        key={skill.name}
                                        className={`skill-tag level-${skill.level}`}
                                        style={{ '--skill-color': getLevelColor(skill.level) } as React.CSSProperties}
                                    >
                                        <span className="skill-name">{skill.name}</span>
                                        <span className="skill-level">{skill.level}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="skills-legend">
                    <div className="legend-item">
                        <span className="legend-dot" style={{ backgroundColor: 'var(--skill-expert-color)' }}></span>
                        <span>Expert</span>
                    </div>
                    <div className="legend-item">
                        <span className="legend-dot" style={{ backgroundColor: 'var(--skill-advanced-color)' }}></span>
                        <span>Advanced</span>
                    </div>
                    <div className="legend-item">
                        <span className="legend-dot" style={{ backgroundColor: 'var(--skill-intermediate-color)' }}></span>
                        <span>Intermediate</span>
                    </div>
                </div>
            </div>
        </section>
    );
};
