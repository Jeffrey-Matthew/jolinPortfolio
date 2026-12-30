import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export const RouteScroll = () => {
    const { key, hash } = useLocation();
    const navigation = useNavigationType();
    const positions = useRef(new Map<string, number>());

    useLayoutEffect(() => {
        const previous = history.scrollRestoration;
        history.scrollRestoration = 'manual';
        return () => { history.scrollRestoration = previous; };
    }, []);

    useLayoutEffect(() => {
        const target = hash && document.getElementById(hash.slice(1));
        const saved = navigation === 'POP' ? positions.current.get(key) : undefined;
        const remember = () => positions.current.set(key, window.scrollY);
        const restore = () => {
            if (saved !== undefined || !target) {
                window.scrollTo({ top: saved ?? 0, behavior: 'instant' });
            } else {
                // CSS handles the motion preference for in-page navigation.
                if (navigation !== 'POP') {
                    target.tabIndex = -1;
                    target.focus({ preventScroll: true });
                }
                target.scrollIntoView({ behavior: navigation === 'POP' ? 'instant' : 'auto' });
            }
            window.addEventListener('scroll', remember, { passive: true });
        };

        // A skeleton grid is too short to restore positions further down the page.
        const grid = document.getElementById('projects');
        const waitForGrid = saved !== undefined || hash === '#skills' || hash === '#contact';
        let observer: MutationObserver | undefined;
        if (waitForGrid && grid?.getAttribute('aria-busy') === 'true') {
            observer = new MutationObserver(() => {
                observer?.disconnect();
                restore();
            });
            observer.observe(grid, { attributeFilter: ['aria-busy'] });
        } else {
            restore();
        }
        return () => {
            observer?.disconnect();
            window.removeEventListener('scroll', remember);
        };
    }, [key, hash, navigation]);

    return null;
};
