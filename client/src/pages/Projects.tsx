import { ProjectCard } from '../components/sections/ProjectCard';
import { useProjects } from '../hooks/useProjects';
import './Projects.css';

export const Projects = () => {
    const { projects, loading } = useProjects();

    return (
        <section id="projects" aria-busy={loading} className="projects-page">
            <div className="section-container">
                <header className="projects-header">
                    <h2 className="section-title">Projects</h2>
                    <p className="section-subtitle">Case studies in application reliability, observability, and automation</p>
                </header>
                {loading ? (
                    <>
                        <p role="status" className="sr-only">Loading projects</p>
                        <div className="projects-grid" aria-hidden="true">
                            {[1, 2, 3].map(index => (
                                <div key={index} className="skeleton-card">
                                    <div className="skeleton skeleton-title" />
                                    <div className="skeleton skeleton-line full" />
                                    <div className="skeleton skeleton-line medium" />
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="projects-grid">
                        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
                        {!projects.length && <p>No projects published yet.</p>}
                    </div>
                )}
            </div>
        </section>
    );
};
