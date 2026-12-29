import { caseStudies } from '../../data/caseStudies';
import { Link } from 'react-router-dom';
import type { Project } from '../../types';
import './ProjectCard.css';

export const ProjectCard = ({ project }: { project: Project }) => (
    <article className="project-card">
        <Link className="project-title-link" aria-label={project.title} to={`/projects/${encodeURIComponent(project.id)}`}>
            {project.featured && <span className="featured-badge">Featured</span>}
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{caseStudies.get(project.id)?.outcome ?? project.description}</p>
            <ul className="project-tags" aria-label="Technologies">
                {project.tags.map(tag => <li key={tag} className="tag">{tag}</li>)}
            </ul>
            <span className="project-affordance" aria-hidden="true">View project →</span>
        </Link>
    </article>
);
