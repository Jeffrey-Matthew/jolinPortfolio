import { useEffect } from 'react';
import site from '../../data/site.json';

interface PageMetadataProps {
    title: string;
    description: string;
    canonical?: string;
    noIndex?: boolean;
}

export const PageMetadata = ({ title, description, canonical, noIndex = false }: PageMetadataProps) => {
    useEffect(() => {
        const url = canonical ? new URL(canonical, site.origin).href : '';
        document.title = title;
        const tags = [
            ['name', 'description', description],
            ['name', 'robots', noIndex ? 'noindex, follow' : 'index, follow'],
            ['property', 'og:title', title],
            ['property', 'og:description', description],
            ['property', 'og:image', site.origin + site.image],
            ['property', 'og:url', url],
            ['name', 'twitter:card', 'summary_large_image'],
            ['name', 'twitter:title', title],
            ['name', 'twitter:description', description],
            ['name', 'twitter:image', site.origin + site.image],
        ];
        for (const [attribute, key, content] of tags) {
            let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
            if (!tag) {
                tag = document.createElement('meta');
                tag.setAttribute(attribute, key);
                document.head.appendChild(tag);
            }
            tag.content = content;
        }
        const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (url) {
            const tag = existing || document.head.appendChild(document.createElement('link'));
            tag.rel = 'canonical';
            tag.href = url;
        } else {
            existing?.remove();
        }
    }, [canonical, description, noIndex, title]);
    return null;
};
