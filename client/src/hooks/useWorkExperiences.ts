import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import type { WorkExperience } from '../types';
import localExperiences from '../data/work_experiences.json';

export const useWorkExperiences = () => {
    const [experiences, setExperiences] = useState<WorkExperience[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchExperiences = async () => {
        try {
            setLoading(true);
            const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
            const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

            if (!supabaseUrl || !supabaseAnonKey) {
                // Fallback to local JSON if environment variables are not configured
                setExperiences(localExperiences as WorkExperience[]);
                return;
            }

            const { data, error } = await supabase
                .from('work_experiences')
                .select('*')
                .order('order', { ascending: true })
                .order('created_at', { ascending: false });

            if (error) throw error;
            setExperiences(data || []);
        } catch (err) {
            console.warn('Supabase fetch failed, falling back to local experiences:', err);
            setExperiences(localExperiences as WorkExperience[]);
        } finally {
            setLoading(false);
        }
    };

    const addExperience = async (experience: Omit<WorkExperience, 'id' | 'created_at'>) => {
        const { data, error } = await supabase
            .from('work_experiences')
            .insert([experience])
            .select()
            .single();

        if (error) throw error;
        setExperiences(prev => [...prev, data].sort((a, b) => (a.order || 0) - (b.order || 0)));
        return data;
    };

    const updateExperience = async (id: string, updates: Partial<WorkExperience>) => {
        const { data, error } = await supabase
            .from('work_experiences')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        setExperiences(prev => prev.map(e => e.id === id ? data : e).sort((a, b) => (a.order || 0) - (b.order || 0)));
        return data;
    };

    const deleteExperience = async (id: string) => {
        const { error } = await supabase
            .from('work_experiences')
            .delete()
            .eq('id', id);

        if (error) throw error;
        setExperiences(prev => prev.filter(e => e.id !== id));
    };

    useEffect(() => {
        fetchExperiences();
    }, []);

    return {
        experiences,
        loading,
        addExperience,
        updateExperience,
        deleteExperience,
        refresh: fetchExperiences
    };
};
