import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Create a robust chainable mock object for offline/local-only execution
const mockDatabaseChain: any = {
    select: () => mockDatabaseChain,
    order: () => mockDatabaseChain,
    eq: () => mockDatabaseChain,
    insert: () => mockDatabaseChain,
    update: () => mockDatabaseChain,
    delete: () => mockDatabaseChain,
    single: () => mockDatabaseChain,
    // Thenable implementation to support direct await on the chain
    then: (onfulfilled: any) => {
        return Promise.resolve(
            onfulfilled({
                data: null,
                error: { message: 'Supabase is not configured. Falling back to local data.' }
            })
        );
    }
};

const mockSupabase: any = {
    auth: {
        onAuthStateChange: (callback: (event: 'INITIAL_SESSION', session: null) => void) => {
            const timer = setTimeout(() => callback('INITIAL_SESSION', null), 0);
            return { data: { subscription: { unsubscribe: () => clearTimeout(timer) } } };
        },
        signInWithOAuth: () => Promise.resolve({ error: new Error('Supabase Auth not configured') }),
        signInWithPassword: () => Promise.resolve({ error: new Error('Supabase Auth is not configured') }),
        resetPasswordForEmail: () => Promise.resolve({ error: new Error('Supabase Auth is not configured') }),
        signOut: () => Promise.resolve({}),
    },
    from: () => mockDatabaseChain,
    storage: {
        from: () => ({
            upload: () => Promise.resolve({ error: new Error('Supabase Storage not configured') }),
            getPublicUrl: () => ({ data: { publicUrl: '' } }),
        })
    }
};

export const isSupabaseConfigured = Boolean(supabaseAnonKey && (
    supabaseUrl?.startsWith('https://') ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/?$/.test(supabaseUrl ?? '')
));

if (!isSupabaseConfigured) {
    console.warn('Missing or invalid Supabase environment variables. Running in local-only mock mode.');
}

export const supabase = (isSupabaseConfigured
    ? createClient(supabaseUrl, supabaseAnonKey)
    : mockSupabase) as SupabaseClient;
