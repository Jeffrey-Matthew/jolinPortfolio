import { useState } from 'react';
import { useWorkExperiences } from '../../hooks/useWorkExperiences';
import { ExperienceForm } from './ExperienceForm';
import type { WorkExperience } from '../../types';

export const ExperienceManager = () => {
    const { experiences, loading, deleteExperience } = useWorkExperiences();
    const [isEditing, setIsEditing] = useState(false);
    const [editingExp, setEditingExp] = useState<WorkExperience | undefined>(undefined);

    const handleAddNew = () => {
        setEditingExp(undefined);
        setIsEditing(true);
    };

    const handleEdit = (exp: WorkExperience) => {
        setEditingExp(exp);
        setIsEditing(true);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this experience?')) {
            await deleteExperience(id);
        }
    };

    const handleSave = () => {
        setIsEditing(false);
        setEditingExp(undefined);
    };

    const handleCancel = () => {
        setIsEditing(false);
        setEditingExp(undefined);
    };

    if (isEditing) {
        return (
            <ExperienceForm
                initialData={editingExp}
                onSave={handleSave}
                onCancel={handleCancel}
            />
        );
    }

    return (
        <div className="dashboard-grid">
            <div className="dashboard-card">
                <h3>💼 Quick Stats</h3>
                <div className="stat-row">
                    <span className="stat-label">Total Experiences</span>
                    <span className="stat-value">{loading ? '...' : experiences.length}</span>
                </div>
            </div>

            <div className="dashboard-card">
                <h3>🚀 Quick Actions</h3>
                <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleAddNew}>
                    + Add New Experience
                </button>
            </div>

            <div className="dashboard-card full-width">
                <h3>📝 Work Experiences</h3>
                {loading ? (
                    <p>Loading experiences...</p>
                ) : experiences.length === 0 ? (
                    <p className="card-hint">No experiences found. Add one to get started!</p>
                ) : (
                    <div className="projects-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {experiences.map(exp => (
                            <div key={exp.id} className="project-item" style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: 'var(--bg-color)',
                                borderRadius: '8px',
                                border: '1px solid var(--border-color)'
                            }}>
                                <div>
                                    <h4 style={{ margin: 0 }}>{exp.role}</h4>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        {exp.company} • {exp.duration}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button
                                        className="btn btn-secondary"
                                        style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem' }}
                                        onClick={() => handleEdit(exp)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-secondary"
                                        style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem', color: 'var(--error-color)', borderColor: 'var(--error-color)' }}
                                        onClick={() => handleDelete(exp.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
