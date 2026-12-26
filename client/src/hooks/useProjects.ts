import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import type { Project } from '../types';
import localProjectsData from '../data/projects.json';

export const useProjects = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
            const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

            if (!supabaseUrl || !supabaseAnonKey) {
                // Fallback to local JSON if environment variables are not configured
                setProjects(localProjectsData.projects as unknown as Project[]);
                return;
            }

            const { data, error } = await supabase
                .from('projects')
                .select(`
                    *,
                    category:categories(id, name, slug, description)
                `)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setProjects(data || []);
        } catch (err) {
            console.warn('Supabase fetch failed, falling back to local projects:', err);
            setProjects(localProjectsData.projects as unknown as Project[]);
        } finally {
            setLoading(false);
        }
    };

    const addProject = async (project: Omit<Project, 'id' | 'created_at' | 'category'>) => {
        const { data, error } = await supabase
            .from('projects')
            .insert([project])
            .select(`
                *,
                category:categories(id, name, slug, description)
            `)
            .single();

        if (error) throw error;
        setProjects([data, ...projects]);
        return data;
    };

    const updateProject = async (id: string, updates: Partial<Project>) => {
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
        setProjects(projects.map(p => p.id === id ? data : p));
        return data;
    };

    const deleteProject = async (id: string) => {
        const { error } = await supabase
            .from('projects')
            .delete()
            .eq('id', id);

        if (error) throw error;
        setProjects(projects.filter(p => p.id !== id));
    };

    const uploadImage = async (file: File) => {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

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
    }, []);

    return {
        projects,
        loading,
        addProject,
        updateProject,
        deleteProject,
        uploadImage,
        refresh: fetchProjects
    };
};
