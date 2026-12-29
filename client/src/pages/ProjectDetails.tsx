import { Link, useParams } from 'react-router-dom';
import { useProjects } from '../hooks/useProjects';
import { caseStudies } from '../data/caseStudies';
import { NotFound } from './NotFound';
import { PageMetadata } from '../components/common/PageMetadata';
import './ProjectDetails.css';

export const ProjectDetails = () => {
    const { id } = useParams<{ id: string }>();
    const { projects, loading } = useProjects();

    if (loading) return <div className="loading-page" role="status">Loading project…</div>;

    const index = projects.findIndex(item => item.id === id);
    const project = projects[index];
    if (!project) return <NotFound />;

    const study = caseStudies.get(project.id);
    const previous = projects[index - 1];
    const next = projects[index + 1];

    return (
        <section className="project-details-page">
            <PageMetadata title={project.title + ' | Jolin Kennedy Nadar'} description={project.description} canonical={`/projects/${encodeURIComponent(project.id)}`} />
            <div className="section-container">
                <Link to="/#projects" className="back-link">← All projects</Link>
                <article className="project-details-content">
                    <header className="project-details-header">
                        {project.featured && <span className="featured-badge">Featured</span>}
                        <h1 className="project-title-large">{project.title}</h1>
                        <p>{project.description}</p>
                        {study?.dateRange && <p className="case-study-date">{study.dateRange}</p>}
                    </header>
                    {project.image_url && <img className="project-hero-image" src={project.image_url} alt="" />}
                    {study && (
                        <div className="case-study-grid">
                            <section><h2>Problem</h2><p>{study.problem}</p></section>
                            <section><h2>My role</h2><p>{study.role}</p></section>
                            <section><h2>Approach</h2><p>{study.approach}</p></section>
                            <section>
                                <h2>Outcome</h2>
                                <p>{study.outcome}</p>
                                <dl className="case-study-metrics">
                                    {study.metrics.map(metric => (
                                        <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>
                                    ))}
                                </dl>
                            </section>
                        </div>
                    )}
                    {!!project.tags.length && (
                        <section className="case-study-section">
                            <h2>Technologies</h2>
                            <ul className="project-tags">
                                {project.tags.map(tag => <li key={tag} className="tag">{tag}</li>)}
                            </ul>
                        </section>
                    )}
                    {(project.link || project.github_url) && (
                        <section className="case-study-section">
                            <h2>Project links</h2>
                            <div className="contact-actions">
                                {project.link && <a className="btn btn-primary" href={project.link} target="_blank" rel="noopener noreferrer">Visit live site</a>}
                                {project.github_url && <a className="btn btn-secondary" href={project.github_url} target="_blank" rel="noopener noreferrer">View code</a>}
                            </div>
                        </section>
                    )}
                </article>
                {(previous || next) && (
                    <nav className="case-study-nav" aria-label="More projects">
                        {previous && <Link to={`/projects/${encodeURIComponent(previous.id)}`}>← Previous: {previous.title}</Link>}
                        {next && <Link to={`/projects/${encodeURIComponent(next.id)}`}>Next: {next.title} →</Link>}
                    </nav>
                )}
            </div>
        </section>
    );
};
