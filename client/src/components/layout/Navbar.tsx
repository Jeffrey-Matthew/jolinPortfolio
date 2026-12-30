import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthContext } from '../../context/AuthContext';
import './Navbar.css';

const navLinks = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map(label => ({
    label, path: '/#' + label.toLowerCase(),
}));

export const Navbar = () => {
    const { user, isAdmin, logout } = useAuthContext();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);

    const closeMenu = () => {
        setMobileMenuOpen(false);
        menuButton.current?.focus({ preventScroll: true });
    };

    useEffect(() => {
        if (!mobileMenuOpen) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') closeMenu();
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [mobileMenuOpen]);

    const location = useLocation();

    const [active, setActive] = useState('/#home');

    useEffect(() => {
        if (location.pathname !== '/') return;
        const sections = navLinks.map(({ path }) => document.getElementById(path.slice(2)));
        const update = () => {
            const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
            const current = sections.filter(section => section && section.getBoundingClientRect().top <= 96).pop();
            setActive(atEnd ? '/#contact' : '/#' + (current?.id ?? 'home'));
        };
        const observer = new ResizeObserver(update);
        observer.observe(document.body);
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, [location.pathname]);

    const isActive = (path: string) => {
        if (location.pathname === '/') return active === path;
        if (path === '/#projects') return location.pathname.startsWith('/projects/');
        return location.pathname === path;
    };

    return (
        <>
            {/* Navbar bar — has backdrop-filter, so no fixed children inside */}
            <nav className="navbar" aria-label="Primary">
                <div className="navbar-container">
                    <Link to="/#home" onClick={mobileMenuOpen ? closeMenu : undefined} className="navbar-brand">
                        <svg className="brand-logo" width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="40" height="40" rx="8" fill="url(#brand-logo-grad)" />
                            <path d="M10.14 32.30L10.14 32.30Q8.93 32.30 7.42 30.52L7.42 30.52Q6.21 29.11 5.61 27.59L5.61 27.59L5.61 27.46Q5.61 26.82 5.91 26.92L5.91 26.92Q6.95 28.53 8.26 29.74L8.26 29.74Q10.07 31.46 11.35 31.46L11.35 31.46Q16.05 31.46 16.05 15.50L16.05 15.50Q16.05 13.75 16.00 12.24Q15.95 10.73 15.82 9.45L15.82 9.45Q15.42 9.45 14.81 9.48Q14.21 9.52 13.40 9.58L13.40 9.58Q11.79 9.68 10.98 9.68L10.98 9.68Q10.85 9.68 10.85 9.55L10.85 9.55Q10.85 9.25 11.15 8.90Q11.45 8.54 11.75 8.48L11.75 8.48L15.99 8.48Q16.36 7.70 17.30 7.70L17.30 7.70Q17.43 7.70 17.43 7.84L17.43 7.84Q17.43 7.94 17.40 8.17Q17.37 8.41 17.37 8.51L17.37 8.51Q17.77 8.48 19.13 8.44Q20.49 8.41 22.84 8.37L22.84 8.37L22.94 8.34Q23.01 8.41 23.01 8.41L23.01 8.41Q23.01 8.58 22.14 8.95L22.14 8.95Q21.70 9.11 21.43 9.20Q21.16 9.28 20.99 9.32L20.99 9.32Q20.36 9.32 19.45 9.33Q18.54 9.35 17.33 9.38L17.33 9.38Q17.40 9.68 17.43 11.20L17.43 11.20Q17.53 13.15 17.53 15.06L17.53 15.06Q17.53 32.30 10.14 32.30ZM22.49 27.89L22.49 27.89Q21.18 27.89 21.18 24.47L21.18 24.47Q21.18 24.28 21.19 24.07Q21.21 23.86 21.21 23.63L21.21 23.63L21.12 23.63Q20.87 23.63 20.87 23.27L20.87 23.27Q20.87 22.79 21.29 22.35L21.29 22.35Q21.40 17.00 21.88 14.84L21.88 14.84Q21.60 14.93 21.51 14.93L21.51 14.93Q21.35 14.93 21.26 14.73L21.26 14.73Q21.93 10.78 22.91 10.78L22.91 10.78Q23.42 10.78 23.42 11.79L23.42 11.79Q23.42 12.29 22.83 15.21L22.83 15.21Q22.61 16.41 22.40 18.05Q22.19 19.69 22.02 21.81L22.02 21.81L24.76 19.52Q24.45 18.43 24.30 17.75Q24.15 17.08 24.15 16.86L24.15 16.86Q24.15 16.69 24.29 16.69L24.29 16.69Q24.40 16.69 24.43 16.80L24.43 16.80Q24.54 17.19 24.72 17.78Q24.90 18.37 25.15 19.18L25.15 19.18Q27.06 17.56 28.54 16.27Q30.03 14.98 31.01 14.00L31.01 14.00L33.41 11.62Q33.61 11.43 33.89 11.43L33.89 11.43Q34.39 11.43 34.39 11.79L34.39 11.79Q34.39 11.96 34.14 12.13L34.14 12.13Q31.93 13.72 29.76 15.61Q27.59 17.50 25.52 19.71L25.52 19.71Q26.25 21.93 27.51 23.83L27.51 23.83Q29.21 26.38 30.87 26.38L30.87 26.38Q32.52 26.38 33.25 23.97L33.25 23.97Q33.75 22.32 33.75 20.13L33.75 20.13Q33.75 19.13 33.67 18.93L33.67 18.93Q33.75 18.85 33.81 18.85L33.81 18.85Q34.00 18.85 34.14 19.28Q34.28 19.71 34.28 19.97L34.28 19.97Q34.28 22.35 33.44 24.70L33.44 24.70Q32.35 27.78 30.45 27.78L30.45 27.78Q28.60 27.78 26.86 24.87L26.86 24.87Q26.30 23.89 25.80 22.72Q25.29 21.56 24.87 20.22L24.87 20.22Q24.01 20.83 22.16 22.93L22.16 22.93Q22.38 26.60 23.53 26.60L23.53 26.60Q23.70 26.60 23.98 26.46Q24.26 26.32 24.29 26.32L24.29 26.32L24.34 26.38Q24.34 26.52 23.28 27.53L23.28 27.53Q22.91 27.89 22.49 27.89Z" fill="#FFFFFF" />
                            <defs>
                                <linearGradient id="brand-logo-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="var(--secondary-color)" />
                                    <stop offset="1" stopColor="var(--primary-color)" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <span className="brand-text">Jolin Kennedy</span>
                    </Link>

                    {/* Desktop links (hidden on mobile) */}
                    <div className="navbar-menu-desktop">
                        <ul className="nav-links">
                            {navLinks.map(({ path, label }) => (
                                <li key={path}>
                                    <Link
                                        to={path}
                                        className={`nav-link ${isActive(path) ? 'active' : ''}`}
                                        aria-current={isActive(path) ? 'location' : undefined}
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                            {isAdmin && (
                                <li>
                                    <Link
                                        to="/dashboard"
                                        className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                                    >
                                        Dashboard
                                    </Link>
                                </li>
                            )}
                        </ul>

                        {user && (
                            <div className="user-menu">
                                <img
                                    src={user.user_metadata?.avatar_url || 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="%23374151"/><text x="50" y="55" font-size="40" fill="%23fff" text-anchor="middle" dominant-baseline="middle">👤</text></svg>'}
                                    alt="Profile"
                                    className="user-avatar"
                                />
                                <button className="btn btn-secondary" onClick={logout}>
                                    Sign Out
                                </button>
                            </div>
                        )}
                    </div>

                    <button
                        ref={menuButton}
                        className="mobile-menu-btn"
                        onClick={mobileMenuOpen ? closeMenu : () => setMobileMenuOpen(true)}
                        aria-label="Toggle menu"
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
                    </button>
                </div>
            </nav>

            {/* Mobile menu — rendered OUTSIDE <nav> to avoid backdrop-filter containing block */}
            <nav onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== menuButton.current) {
                    setMobileMenuOpen(false);
                }
            }} id="mobile-menu" aria-label="Mobile" className="mobile-menu-overlay" hidden={!mobileMenuOpen}>
                <ul className="mobile-nav-links">
                    {navLinks.map(({ path, label }) => (
                        <li key={path}>
                            <Link
                                to={path}
                                className={`mobile-nav-link ${isActive(path) ? 'active' : ''}`}
                                aria-current={isActive(path) ? 'location' : undefined}
                                onClick={closeMenu}
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                    {isAdmin && (
                        <li>
                            <Link
                                to="/dashboard"
                                className={`mobile-nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                                onClick={closeMenu}
                            >
                                Dashboard
                            </Link>
                        </li>
                    )}
                </ul>

                {user && (
                    <div className="mobile-nav-auth">
                        <button className="btn btn-secondary" onClick={() => { closeMenu(); logout(); }}>
                            Sign Out
                        </button>
                    </div>
                )}
            </nav>
        </>
    );
};
