import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const RouteScroll = () => {
    const { pathname, hash } = useLocation();

    useLayoutEffect(() => {
        const target = hash && document.getElementById(hash.slice(1));
        if (target) target.scrollIntoView({ behavior: 'instant' });
        else window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname, hash]);

    return null;
};
