import { useState, type FormEvent } from 'react';
import type { Project, ProjectInput } from '../../types';
import { useCategories } from '../../hooks/useCategories';

interface ProjectFormProps {
    initialData?: Project;
    onSave: (project: ProjectInput) => Promise<void>;
    uploadImage: (file: File) => Promise<string>;
    onCancel: () => void;
}

const acceptedImages = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];
const maxImageSize = 5 * 1024 * 1024;

export const ProjectForm = ({ initialData, onSave, uploadImage, onCancel }: ProjectFormProps) => {
    const { categories, loading, error: categoryError } = useCategories();
    const [input, setInput] = useState<ProjectInput>({
        title: initialData?.title ?? '',
        description: initialData?.description ?? '',
        image_url: initialData?.image_url ?? '',
        tags: initialData?.tags ?? [],
        category_id: initialData?.category_id ?? '',
        link: initialData?.link ?? '',
        github_url: initialData?.github_url ?? '',
        featured: initialData?.featured ?? false,
    });
    const [tagInput, setTagInput] = useState('');
    const [file, setFile] = useState<File>();
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');

    const addTag = () => {
        const tag = tagInput.trim();
        if (tag && !input.tags.includes(tag)) setInput({ ...input, tags: [...input.tags, tag] });
        setTagInput('');
    };

    const save = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError('');
        const title = input.title.trim();
        const description = input.description.trim();
        if (!title || !description) {
            setError('Enter a title and description.');
            return;
        }

        setPending(true);
        try {
            const imageUrl = file ? await uploadImage(file) : input.image_url;
            if (file) {
                setInput({ ...input, image_url: imageUrl });
                setFile(undefined);
            }
            const tag = tagInput.trim();
            await onSave({
                ...input,
                title,
                description,
                image_url: imageUrl,
                tags: tag && !input.tags.includes(tag) ? [...input.tags, tag] : input.tags,
            });
        } catch (saveError) {
            const message = (saveError as { message?: string } | null)?.message;
            setError(message || 'Could not save the project.');
        } finally {
            setPending(false);
        }
    };

    return (
        <form className="dashboard-card dashboard-form" onSubmit={save}>
            <h2>{initialData ? 'Edit project' : 'Add project'}</h2>
            <fieldset disabled={pending}>
                <label htmlFor="project-title">Title</label>
                <input id="project-title" value={input.title} required
                    onChange={event => setInput({ ...input, title: event.target.value })} />

                <label htmlFor="project-description">Description</label>
                <textarea id="project-description" value={input.description} required rows={5}
                    onChange={event => setInput({ ...input, description: event.target.value })} />

                <label htmlFor="project-category">Category</label>
                <select id="project-category" value={input.category_id} required disabled={loading}
                    onChange={event => setInput({ ...input, category_id: event.target.value })}>
                    <option value="">{loading ? 'Loading categories…' : 'Choose a category'}</option>
                    {categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}
                </select>

                <label htmlFor="project-image">Image (optional)</label>
                <input id="project-image" type="file" accept={acceptedImages.join(',')}
                    onChange={event => {
                        const selected = event.target.files?.[0];
                        if (selected && (!acceptedImages.includes(selected.type) || selected.size > maxImageSize)) {
                            event.target.value = '';
                            setFile(undefined);
                            setError('Choose a JPEG, PNG, WebP, GIF, or AVIF image up to 5 MB.');
                            return;
                        }
                        setFile(selected);
                        setError('');
                    }} />
                {input.image_url && !file && (
                    <div className="dashboard-actions">
                        <img className="dashboard-image-preview" src={input.image_url} alt="Current project image" />
                        <button type="button" className="btn btn-secondary"
                            onClick={() => setInput({ ...input, image_url: '' })}>Remove image</button>
                    </div>
                )}

                <label htmlFor="project-tag">Tags</label>
                <div className="dashboard-actions">
                    <input id="project-tag" value={tagInput} onChange={event => setTagInput(event.target.value)}
                        onKeyDown={event => {
                            if (event.key === 'Enter') {
                                event.preventDefault();
                                addTag();
                            }
                        }} />
                    <button type="button" className="btn btn-secondary" onClick={addTag}>Add tag</button>
                </div>
                {input.tags.length > 0 && (
                    <ul className="dashboard-tags">
                        {input.tags.map(tag => (
                            <li key={tag}>
                                <button type="button" aria-label={`Remove tag ${tag}`}
                                    onClick={() => setInput({ ...input, tags: input.tags.filter(value => value !== tag) })}>
                                    {tag} ×
                                </button>
                            </li>
                        ))}
                    </ul>
                )}

                <label htmlFor="project-live-url">Live URL</label>
                <input id="project-live-url" type="url" pattern="https?://.+" value={input.link}
                    onChange={event => setInput({ ...input, link: event.target.value })} />

                <label htmlFor="project-github-url">GitHub URL</label>
                <input id="project-github-url" type="url" pattern="https?://.+" value={input.github_url}
                    onChange={event => setInput({ ...input, github_url: event.target.value })} />

                <label className="dashboard-checkbox">
                    <input type="checkbox" checked={input.featured ?? false}
                        onChange={event => setInput({ ...input, featured: event.target.checked })} />
                    Featured project
                </label>

                {(error || categoryError) && <p className="dashboard-error" role="alert">{error || categoryError}</p>}
                {!loading && !categoryError && !categories.length && <p>Create a category before adding a project.</p>}
                <div className="dashboard-actions">
                    <button className="btn btn-primary" disabled={loading || !categories.length}>
                        {pending ? 'Saving…' : 'Save project'}
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
                </div>
            </fieldset>
        </form>
    );
};
