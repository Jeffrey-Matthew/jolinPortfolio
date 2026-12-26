import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { isSupabaseConfigured, supabase } from '../supabase';
import './AdminLogin.css';

export const AdminLogin = () => {
    const { login, loginWithPassword, logout, user, isAdmin, loading } = useAuthContext();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [reset, setReset] = useState(false);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setPending(true);
        setNotice('');
        setError('');

        try {
            if (reset) {
                const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
                    redirectTo: window.location.origin + '/admin/reset',
                });
                if (resetError) throw resetError;
                setNotice('If this account can receive password reset emails, check its inbox.');
            } else {
                await loginWithPassword(email.trim(), password);
            }
        } catch {
            setError(reset ? 'Could not request a reset link. Try again later.' : 'Sign-in failed. Check your email and password.');
        } finally {
            setPending(false);
        }
    };

    if (loading) return <div className="loading-page" role="status">Checking session…</div>;
    if (isAdmin) return <Navigate to="/dashboard" replace />;

    return (
        <section className="admin-access">
            <div className="admin-access-panel">
                <h1>{reset ? 'Reset admin password' : 'Portfolio admin'}</h1>
                {user ? (
                    <>
                        <p role="alert">This account doesn’t have portfolio admin access.</p>
                        <button type="button" className="btn btn-secondary" onClick={logout}>Sign out</button>
                    </>
                ) : (
                    <>
                        <p>{reset ? 'Enter your admin email to request a reset link.' : 'Sign in to manage projects and categories.'}</p>
                        {!isSupabaseConfigured && <p role="alert">Supabase is not configured in this environment.</p>}
                        <form onSubmit={handleSubmit}>
                            <label htmlFor="admin-email">Email</label>
                            <input id="admin-email" type="email" autoComplete="username" required
                                value={email} onChange={event => setEmail(event.target.value)} />
                            {!reset && (
                                <>
                                    <label htmlFor="admin-password">Password</label>
                                    <input id="admin-password" type="password" autoComplete="current-password" required
                                        value={password} onChange={event => setPassword(event.target.value)} />
                                </>
                            )}
                            {error && <p role="alert">{error}</p>}
                            {notice && <p role="status">{notice}</p>}
                            <button className="btn btn-primary" disabled={pending || !isSupabaseConfigured}>
                                {reset ? 'Send reset link' : 'Sign in'}
                            </button>
                        </form>
                        {!reset && (
                            <button type="button" className="btn btn-secondary" onClick={login} disabled={pending || !isSupabaseConfigured}>
                                Sign in with Google
                            </button>
                        )}
                        <button type="button" className="admin-access-link" disabled={pending} onClick={() => {
                            setReset(!reset);
                            setError('');
                            setNotice('');
                        }}>
                            {reset ? 'Back to sign-in' : 'Forgot your password?'}
                        </button>
                    </>
                )}
            </div>
        </section>
    );
};

export const AdminPasswordReset = () => {
    const { user, loading } = useAuthContext();
    const [password, setPassword] = useState('');
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');
    const [saved, setSaved] = useState(false);

    const updatePassword = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setPending(true);
        setError('');

        try {
            const { error: updateError } = await supabase.auth.updateUser({ password });
            if (updateError) throw updateError;
            setSaved(true);
        } catch {
            setError('Could not update your password. Try again or request a new reset link.');
        } finally {
            setPending(false);
        }
    };

    if (loading) return <div className="loading-page" role="status">Checking session…</div>;
    if (saved) return <Navigate to="/admin" replace />;

    return (
        <section className="admin-access">
            <div className="admin-access-panel">
                <h1>Set a new password</h1>
                {user ? (
                    <form onSubmit={updatePassword}>
                        <label htmlFor="new-admin-password">New password</label>
                        <input id="new-admin-password" type="password" autoComplete="new-password"
                            required minLength={12} value={password} onChange={event => setPassword(event.target.value)} />
                        {error && <p role="alert">{error}</p>}
                        <button className="btn btn-primary" disabled={pending}>Save password</button>
                    </form>
                ) : (
                    <p>The reset link is invalid or expired. <Link to="/admin">Return to sign-in</Link> to request a new one.</p>
                )}
            </div>
        </section>
    );
};
