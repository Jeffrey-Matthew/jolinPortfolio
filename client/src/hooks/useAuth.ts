import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { useError } from '../context/ErrorContext';
import type { Session } from '@supabase/supabase-js';

export const useAuth = () => {
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);
    const { showError } = useError();

    useEffect(() => {
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const login = async () => {
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
            });
            if (error) throw error;
        } catch (error) {
            if (error instanceof Error) {
                showError(error.message);
            } else {
                showError('An unknown error occurred');
            }
        }
    };

    const loginWithPassword = async (email: string, password: string) => {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
    };

    const logout = async () => {
        const { error } = await supabase.auth.signOut({ scope: 'local' });
        if (error) showError(error.message);
    };

    const user = session?.user ?? null;
    const isAdmin = user?.app_metadata.portfolio_admin === true;

    return { session, user, loading, isAdmin, login, loginWithPassword, logout };
};
