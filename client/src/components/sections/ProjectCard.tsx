import { Link } from 'react-router-dom';
import type { Project } from '../../types';
import './ProjectCard.css';

export const ProjectCard = ({ project }: { project: Project }) => (
    <article className="project-card">
        <Link className="project-title-link" aria-label={project.title} to={`/projects/${encodeURIComponent(project.id)}`}>
            {project.featured && <span className="featured-badge">Featured</span>}
            <h2 className="project-title">{project.title}</h2>
            <p className="project-description">{project.description}</p>
            <ul className="project-tags" aria-label="Technologies">
                {project.tags.map(tag => <li key={tag} className="tag">{tag}</li>)}
            </ul>
            <span className="project-affordance" aria-hidden="true">View project →</span>
        </Link>
    </article>
);
