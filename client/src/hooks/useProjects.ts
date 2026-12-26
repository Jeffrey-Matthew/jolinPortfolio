import { useCallback, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../supabase';
import type { Project, ProjectInput } from '../types';
import localProjectsData from '../data/projects.json';

export const useProjects = (fallbackToBundled = true) => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchProjects = useCallback(async () => {
        try {
            setLoading(true);
            setError('');
            if (!isSupabaseConfigured) throw new Error('Supabase is not configured.');

            const { data, error } = await supabase
                .from('projects')
                .select(`
                    *,
                    category:categories(id, name, slug, description)
                `)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setProjects(data || []);
        } catch {
            if (fallbackToBundled) {
                setProjects(localProjectsData.projects as unknown as Project[]);
            } else {
                setError('Could not load projects from Supabase.');
            }
        } finally {
            setLoading(false);
        }
    }, [fallbackToBundled]);

    const addProject = async (project: ProjectInput) => {
        const { data, error } = await supabase
            .from('projects')
            .insert([project])
            .select(`
                *,
                category:categories(id, name, slug, description)
            `)
            .single();

        if (error) throw error;
        setProjects(current => [data, ...current]);
        return data;
    };

    const updateProject = async (id: string, updates: ProjectInput) => {
        const { data, error } = await supabase
            .from('projects')
            .update(updates)
            .eq('id', id)
            .select(`
                *,
                category:categories(id, name, slug, description)
            `)
            .single();

        if (error) throw error;
        setProjects(current => current.map(project => project.id === id ? data : project));
        return data;
    };

    const deleteProject = async (id: string) => {
        const { error } = await supabase
            .from('projects')
            .delete()
            .eq('id', id)
            .select('id')
            .single();

        if (error) throw error;
        setProjects(current => current.filter(project => project.id !== id));
    };

    const uploadImage = async (file: File) => {
        const filePath = `${crypto.randomUUID()}.${file.type.slice('image/'.length)}`;

        const { error: uploadError } = await supabase.storage
            .from('portfolio-images')
            .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
            .from('portfolio-images')
            .getPublicUrl(filePath);

        return data.publicUrl;
    };

    useEffect(() => {
        fetchProjects();
    }, [fetchProjects]);

    return {
        projects,
        loading,
        error,
        addProject,
        updateProject,
        deleteProject,
        uploadImage,
        refresh: fetchProjects
    };
};
