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
        getSession: () => Promise.resolve({ data: { session: null } }),
        onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
        signInWithOAuth: () => Promise.resolve({ error: new Error('Supabase Auth not configured') }),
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

const isConfigured = supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('https://');

if (!isConfigured) {
    console.warn('Missing or invalid Supabase environment variables. Running in local-only mock mode.');
}

export const supabase = (isConfigured 
    ? createClient(supabaseUrl, supabaseAnonKey)
    : mockSupabase) as SupabaseClient;
