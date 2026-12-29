import work from '../data/work_experiences.json';
import './Experience.css';

const roles: (typeof work[number] & { location?: string })[] = work;

export const Experience = () => (
    <section id="experience" className="portfolio-page">
        <div className="section-container">
            <header className="portfolio-heading">
                <h2 className="section-title">Experience</h2>
                <p className="section-subtitle">Application support, incident response, and automation</p>
            </header>
            <ol className="experience-timeline">
                {roles.map(role => (
                    <li key={role.id}>
                        <article>
                            <p className="experience-meta">{[role.company, role.duration, role.location].filter(Boolean).join(' · ')}</p>
                            <h3>{role.role}</h3>
                            <ul>{role.description.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
                        </article>
                    </li>
                ))}
            </ol>
            <section className="experience-education">
                <h3>Education</h3>
                <ul>
                    <li>Executive MBA, NMIMS, Mumbai</li>
                    <li>B.Tech, Karunya Institute, Coimbatore</li>
                </ul>
            </section>
        </div>
    </section>
);
