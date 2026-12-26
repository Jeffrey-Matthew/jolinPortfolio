import { useState, type FormEvent } from 'react';
import { useCategories } from '../../hooks/useCategories';
import type { Category } from '../../types';
import './CategoryManager.css';

export const CategoryManager = () => {
    const { categories, loading, error, addCategory, updateCategory, deleteCategory } = useCategories();
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({ name: '', slug: '', description: '' });
    const [pending, setPending] = useState(false);

    const handleStartAdd = () => {
        setFormData({ name: '', slug: '', description: '' });
        setIsAdding(true);
        setEditingId(null);
    };

    const handleStartEdit = (category: Category) => {
        setFormData({
            name: category.name,
            slug: category.slug,
            description: category.description || '',
        });
        setEditingId(category.id);
        setIsAdding(false);
    };

    const handleCancel = () => {
        setIsAdding(false);
        setEditingId(null);
        setFormData({ name: '', slug: '', description: '' });
    };

    const handleSave = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setPending(true);
        try {
            const { name, slug, description } = formData;
            if (!name.trim()) return;

            if (editingId) {
                await updateCategory(editingId, name.trim(), slug, description.trim());
            } else {
                await addCategory(name.trim(), slug, description.trim());
            }

            handleCancel();
        } catch {
            // useCategories exposes the error beside the form.
        } finally {
            setPending(false);
        }
    };

    const handleDelete = async (id: string, name: string) => {
        if (!window.confirm(`Delete “${name}” from the portfolio?`)) return;
        setPending(true);
        try {
            await deleteCategory(id);
        } catch {
            // useCategories exposes the error beside the list.
        } finally {
            setPending(false);
        }
    };

    const generateSlug = (name: string) => {
        return name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
    };

    const handleNameChange = (name: string) => {
        setFormData(prev => ({
            ...prev,
            name,
            slug: editingId ? prev.slug : generateSlug(name), // Auto-generate slug only when adding
        }));
    };

    if (loading) {
        return <div className="category-manager"><p>Loading categories...</p></div>;
    }

    return (
        <div className="category-manager">
            <div className="category-header">
                <h3>Categories</h3>
                {!isAdding && !editingId && (
                    <button className="btn btn-primary btn-sm" onClick={handleStartAdd} disabled={pending}>
                        Add category
                    </button>
                )}
            </div>

            {error && <div className="error-message" role="alert">{error}</div>}

            {(isAdding || editingId) && (
                <form className="category-form" onSubmit={handleSave}>
                    <fieldset disabled={pending}>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="category-name">Name</label>
                            <input
                                id="category-name"
                                type="text"
                                required
                                pattern=".*\S.*"
                                value={formData.name}
                                onChange={(e) => handleNameChange(e.target.value)}
                                placeholder="e.g., Business Analysis"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="category-slug">Slug</label>
                            <input
                                id="category-slug"
                                type="text"
                                required
                                pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                placeholder="e.g., business-analysis"
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="category-description">Description</label>
                        <textarea
                            id="category-description"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Optional description of this category"
                            rows={2}
                        />
                    </div>
                    <div className="form-actions">
                        <button className="btn btn-primary">
                            {editingId ? 'Update' : 'Create'}
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                            Cancel
                        </button>
                    </div>
                    </fieldset>
                </form>
            )}

            <div className="categories-list">
                {categories.length === 0 ? (
                    <p className="empty-state">No categories yet. Add one to get started!</p>
                ) : (
                    categories.map((category) => (
                        <div key={category.id} className="category-item">
                            <div className="category-info">
                                <h4>{category.name}</h4>
                                <span className="category-slug">{category.slug}</span>
                                {category.description && <p className="category-description">{category.description}</p>}
                            </div>
                            <div className="category-actions">
                                <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => handleStartEdit(category)}
                                    disabled={pending || editingId !== null || isAdding}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-secondary btn-sm btn-danger"
                                    onClick={() => handleDelete(category.id, category.name)}
                                    disabled={pending || editingId !== null || isAdding}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
