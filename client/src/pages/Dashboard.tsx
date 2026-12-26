import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { useProjects } from '../hooks/useProjects';
import { ProjectForm } from '../components/admin/ProjectForm';
import { CategoryManager } from '../components/admin/CategoryManager';
import type { Project, ProjectInput } from '../types';
import './Dashboard.css';

export const Dashboard = () => {
    const { user, logout } = useAuthContext();
    const { projects, loading, error, addProject, updateProject, deleteProject, uploadImage, refresh } = useProjects(false);
    const [editor, setEditor] = useState<{ project?: Project } | null>(null);
    const [activeTab, setActiveTab] = useState<'projects' | 'categories'>('projects');
    const [deletingId, setDeletingId] = useState<string>();
    const [feedback, setFeedback] = useState('');

    const saveProject = async (input: ProjectInput) => {
        if (editor?.project) {
            await updateProject(editor.project.id, input);
        } else {
            await addProject(input);
        }
        setEditor(null);
        setFeedback('Project saved.');
    };

    const removeProject = async (project: Project) => {
        if (!window.confirm(`Delete “${project.title}” from the public portfolio?`)) return;
        setDeletingId(project.id);
        setFeedback('');
        try {
            await deleteProject(project.id);
            setFeedback('Project deleted.');
        } catch {
            setFeedback('Could not delete the project. Refresh the list and try again.');
        } finally {
            setDeletingId(undefined);
        }
    };

    return (
        <section className="dashboard-page">
            <div className="section-container">
                <header className="dashboard-header">
                    <div>
                        <h1>Portfolio admin</h1>
                        <p className="user-email">{user?.email}</p>
                    </div>
                    <button type="button" className="btn btn-secondary" onClick={logout}>Sign out</button>
                </header>

                {editor ? (
                    <ProjectForm initialData={editor.project} onSave={saveProject}
                        onCancel={() => setEditor(null)} uploadImage={uploadImage} />
                ) : (
                    <>
                        <div className="dashboard-tabs" aria-label="Content sections" role="group">
                            <button type="button" aria-pressed={activeTab === 'projects'} onClick={() => {
                                if (activeTab === 'categories') void refresh();
                                setActiveTab('projects');
                            }}>Projects</button>
                            <button type="button" aria-pressed={activeTab === 'categories'} onClick={() => setActiveTab('categories')}>Categories</button>
                        </div>

                        {activeTab === 'categories' ? <CategoryManager /> : (
                            <section className="dashboard-card" aria-labelledby="dashboard-projects">
                                <div className="dashboard-list-header">
                                    <h2 id="dashboard-projects">Projects</h2>
                                    {!loading && !error && <span className="user-email">{projects.length} published</span>}
                                    <button type="button" className="btn btn-primary" disabled={Boolean(error) || loading}
                                        onClick={() => { setFeedback(''); setEditor({}); }}>Add project</button>
                                </div>
                                {feedback && <p role="status">{feedback}</p>}
                                {loading && <p role="status">Loading projects…</p>}
                                {error && (
                                    <>
                                        <p className="dashboard-error" role="alert">{error}</p>
                                        <button type="button" className="btn btn-secondary" onClick={refresh}>Retry</button>
                                    </>
                                )}
                                {!loading && !error && (
                                    projects.length === 0 ? <p className="user-email">No projects yet.</p> : (
                                        <ul className="dashboard-projects">
                                            {projects.map(project => (
                                                <li key={project.id} className="dashboard-project">
                                                    <div>
                                                        <h3><Link to={`/projects/${project.id}`}>{project.title}</Link></h3>
                                                        <p className="user-email">{project.category?.name || 'Uncategorized'}{project.featured && ' · Featured'}</p>
                                                    </div>
                                                    <div className="dashboard-actions">
                                                        <button type="button" className="btn btn-secondary"
                                                            disabled={Boolean(deletingId)} aria-label={`Edit ${project.title}`}
                                                            onClick={() => { setFeedback(''); setEditor({ project }); }}>Edit</button>
                                                        <button type="button" className="btn btn-secondary dashboard-danger"
                                                            disabled={Boolean(deletingId)} aria-label={`Delete ${project.title}`}
                                                            onClick={() => removeProject(project)}>
                                                            {deletingId === project.id ? 'Deleting…' : 'Delete'}
                                                        </button>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    )
                                )}
                            </section>
                        )}
                    </>
                )}
            </div>
        </section>
    );
};
