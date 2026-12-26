import { useState } from 'react';
import type { WorkExperience } from '../../types';
import { useWorkExperiences } from '../../hooks/useWorkExperiences';

interface ExperienceFormProps {
    initialData?: WorkExperience;
    onSave: () => void;
    onCancel: () => void;
}

export const ExperienceForm = ({ initialData, onSave, onCancel }: ExperienceFormProps) => {
    const { addExperience, updateExperience } = useWorkExperiences();
    const [submitting, setSubmitting] = useState(false);

    // State to hold form data
    const [formData, setFormData] = useState<Partial<WorkExperience>>({
        role: initialData?.role || '',
        company: initialData?.company || '',
        duration: initialData?.duration || '',
        description: initialData?.description || [],
        order: initialData?.order || 0
    });

    // We'll manage the description as a single newline-separated text for easier editing
    const [descriptionInput, setDescriptionInput] = useState<string>(
        initialData?.description?.join('\n') || ''
    );

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            // Convert newline text back to array of strings (filtering out empty ones)
            const descriptionArray = descriptionInput
                .split('\n')
                .map(line => line.trim())
                .filter(line => line.length > 0);

            const payload = {
                ...formData,
                description: descriptionArray
            };

            if (initialData?.id) {
                await updateExperience(initialData.id, payload);
            } else {
                if (!payload.role || !payload.company || !payload.duration) {
                    alert('Please fill in required fields');
                    setSubmitting(false);
                    return;
                }
                await addExperience(payload as Omit<WorkExperience, 'id' | 'created_at'>);
            }
            onSave();
        } catch (error) {
            console.error(error);
            if (error instanceof Error) {
                alert(`Error saving experience: ${error.message}`);
            } else {
                alert('Error saving experience');
            }
        } finally {
            setSubmitting(false);
        }
    };

    const isLoading = submitting;

    return (
        <form onSubmit={handleSubmit} className="project-form" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <h3>{initialData ? 'Edit Work Experience' : 'Add New Work Experience'}</h3>

            <div className="form-group">
                <label>Role / Title *</label>
                <input
                    type="text"
                    value={formData.role}
                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                    required
                    className="form-control"
                    placeholder="e.g. Senior Software Engineer"
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)' }}
                />
            </div>

            <div className="form-group">
                <label>Company *</label>
                <input
                    type="text"
                    value={formData.company}
                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                    required
                    className="form-control"
                    placeholder="e.g. Acme Corp"
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)' }}
                />
            </div>

            <div className="form-group">
                <label>Duration *</label>
                <input
                    type="text"
                    value={formData.duration}
                    onChange={e => setFormData({ ...formData, duration: e.target.value })}
                    required
                    className="form-control"
                    placeholder="e.g. Jan 2022 - Present"
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)' }}
                />
            </div>

            <div className="form-group">
                <label>Description (One bullet point per line)</label>
                <textarea
                    value={descriptionInput}
                    onChange={e => setDescriptionInput(e.target.value)}
                    rows={6}
                    placeholder="Built new features...&#10;Mentored junior devs...&#10;Optimized queries..."
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)' }}
                />
            </div>

            <div className="form-group">
                <label>Display Order (Lower numbers show up first)</label>
                <input
                    type="number"
                    value={formData.order}
                    onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                    className="form-control"
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)' }}
                />
            </div>

            <div className="form-actions" style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                    {isLoading ? 'Saving...' : 'Save Experience'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={isLoading}>
                    Cancel
                </button>
            </div>
        </form>
    );
};
