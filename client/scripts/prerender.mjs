import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { loadEnv } from 'vite';

const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
const site = await readJson('src/data/site.json');
const profile = await readJson('src/data/profile.json');
const experience = await readJson('src/data/work_experiences.json');
const drafts = await readJson('src/data/case-studies.json');
const { projects: bundled } = await readJson('src/data/projects.json');
const template = await readFile('dist/index.html', 'utf8');
const text = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));
const href = id => '/projects/' + encodeURIComponent(id);

async function publishedProjects() {
    const env = loadEnv('production', process.cwd(), 'VITE_');
    if (!env.VITE_SUPABASE_URL?.startsWith('https://') || !env.VITE_SUPABASE_ANON_KEY) return bundled;

    try {
        const url = new URL('/rest/v1/projects', env.VITE_SUPABASE_URL);
        url.search = 'select=id,title,description,tags,featured&order=created_at.desc';
        const response = await fetch(url, {
            headers: { apikey: env.VITE_SUPABASE_ANON_KEY },
            signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return await response.json();
    } catch {
        console.warn('Supabase project snapshot unavailable. Using bundled projects for static pages.');
        return bundled;
    }
}

const projects = (await publishedProjects()).filter(project => /^[A-Za-z0-9_-]+$/.test(project.id));
const projectList = projects.map(p => `<li><a href="${href(p.id)}">${text(p.title)}</a><p>${text(drafts[p.id]?.outcome ?? p.description)}</p><p>${text(p.tags.join(', '))}</p></li>`).join('');
const navigation = '<nav aria-label="Main">' + ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact']
    .map(label => `<a href="/#${label.toLowerCase()}">${label}</a>`).join(' · ') + '</nav>';
const timeline = experience.map(role => `<section><h3>${text(role.role)}</h3><p>${text([role.company, role.duration, role.location].filter(Boolean).join(' · '))}</p><ul>${role.description.map(bullet => `<li>${text(bullet)}</li>`).join('')}</ul></section>`).join('')
            + '<h3>Education</h3><p>Executive MBA, NMIMS, Mumbai</p><p>B.Tech, Karunya Institute, Coimbatore</p>';
const sections = [
    {
        path: '/', ...site.pages['/'],
        body: `<h1 id="home">${text(site.name)}</h1><p>Senior Application Analyst</p><p><a href="/#projects">View projects</a></p>
            <h2 id="about">About</h2><p>${text(site.pages['/'].description)}</p>
            <h2 id="experience">Experience</h2>${timeline}
            <h2 id="projects">Projects</h2><ul>${projectList}</ul>
            <h2 id="skills">Skills</h2><p>SQL Server, MySQL, Python, Bash / Shell, Linux / Unix, Splunk, AppDynamics</p>
            <h2 id="contact">Contact</h2><p><a href="mailto:${text(profile.email)}?subject=Opportunity%20for%20Jolin">Email Jolin</a></p>`,
    },
    ...projects.map(project => {
        const draft = Object.hasOwn(drafts, project.id) ? drafts[project.id] : null;
        const source = bundled.find(item => item.id === project.id);
        const entries = draft && source ? [
            ['Problem', draft.problem], ['My role', draft.role], ['Approach', source.longDescription], ['Outcome', draft.outcome],
        ] : [];
        return {
            path: href(project.id),
            title: project.title + ' | ' + site.name,
            description: project.description,
            body: `<h1>${text(project.title)}</h1><p>${text(project.description)}</p>`
                + entries.map(([label, value]) => `<h2>${label}</h2><p>${text(value)}</p>`).join('')
                + (draft && source ? `<dl>${source.metrics.map(metric => `<dt>${text(metric.label)}</dt><dd>${text(metric.value)}</dd>`).join('')}</dl>` : '')
                + `<h2>Technologies</h2><p>${text(project.tags.join(', '))}</p>`,
        };
    }),
    { path: '/404', ...site.pages['/404'], private: true, body: '<h1>Page not found</h1><p><a href="/">Return home</a></p>' },
    ...['/admin', '/admin/reset', '/dashboard', '/project-shell'].map(path => ({
        path, private: true, title: path === '/project-shell' ? 'Project | ' + site.name : 'Portfolio admin',
        description: path === '/project-shell' ? site.pages['/projects'].description : 'Portfolio administration',
    })),
];

for (const page of sections) {
    const url = site.origin + page.path;
    const image = site.origin + site.image;
    const metadata = [
        `<title>${text(page.title)}</title>`,
        `<meta name="description" content="${text(page.description)}">`,
        ...(page.private ? ['<meta name="robots" content="noindex, follow">'] : [`<link rel="canonical" href="${text(url)}">`]),
        ...Object.entries({
            'og:title': page.title, 'og:description': page.description, 'og:image': image,
            'og:image:width': '1200', 'og:image:height': '630', 'og:image:alt': site.name + ' portfolio',
            'og:url': url, 'og:type': 'website', 'og:site_name': site.name,
        }).map(([key, value]) => `<meta property="${key}" content="${text(value)}">`),
        ...Object.entries({
            'twitter:card': 'summary_large_image', 'twitter:title': page.title,
            'twitter:description': page.description, 'twitter:image': image, 'twitter:image:alt': site.name + ' portfolio',
        }).map(([key, value]) => `<meta name="${key}" content="${text(value)}">`),
    ].join('\n  ');
    const output = join('dist', page.path === '/' ? 'index.html' : page.path.slice(1) + '.html');
    const content = page.body ? `<div class="section-container" style="padding-block: 2rem">${navigation}<main id="main-content">${page.body}</main></div>` : '';
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, template
        .replace('<!-- portfolio-metadata -->', () => metadata)
        .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`));
}

for (const id of ['experience', 'projects']) {
    await writeFile(`dist/${id}.html`, `<!doctype html><meta http-equiv="refresh" content="0;url=/#${id}"><a href="/#${id}">Return to ${id}</a>`);
}

const urls = sections.filter(page => !page.private).map(page => `  <url><loc>${text(site.origin + page.path)}</loc></url>`).join('\n');
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`);
console.log(`Prerendered ${sections.filter(page => page.body).length} routes with content and a sitemap.`);
