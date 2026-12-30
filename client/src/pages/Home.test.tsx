import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, test, vi } from 'vitest';
import { Home } from './Home';
import roles from '../data/work_experiences.json';
import { projects } from '../data/projects.json';
import { caseStudies } from '../data/caseStudies';

vi.mock('../supabase', () => ({ isSupabaseConfigured: false, supabase: null }));

test('home includes the full timeline and self-contained project cards in reading order', async () => {
    vi.stubGlobal('__HAS_RESUME__', false);
    const { container } = render(<MemoryRouter><Home /></MemoryRouter>);
    expect(Array.from(container.children, section => section.id)).toEqual([
        'home', 'about', 'experience', 'projects', 'skills', 'contact',
    ]);
    for (const role of roles) {
        expect(screen.getByRole('heading', { name: role.role })).toBeInTheDocument();
        for (const bullet of role.description) expect(screen.getByText(bullet)).toBeInTheDocument();
    }
    for (const project of projects) {
        const card = await screen.findByRole('link', { name: name => name.includes(project.title) });
        expect(card).toHaveAttribute('href', '/projects/' + project.id);
        expect(card).toHaveTextContent(caseStudies.get(project.id)!.outcome);
        for (const tag of project.tags) expect(within(card).getByText(tag)).toBeInTheDocument();
        expect(card).toHaveTextContent('View project');
    }
    vi.unstubAllGlobals();
});
