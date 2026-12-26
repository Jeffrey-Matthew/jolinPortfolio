import projectData from './projects.json';
import drafts from './case-studies.json';

interface CaseStudy {
    problem: string;
    role: string;
    approach: string;
    outcome: string;
    metrics: { label: string; value: string }[];
    dateRange?: string;
}

const summaries: Record<string, Pick<CaseStudy, 'problem' | 'role' | 'outcome' | 'dateRange'>> = drafts;

export const caseStudies = new Map<string, CaseStudy>(
    projectData.projects.flatMap(project => {
        const summary = summaries[project.id];
        return summary ? [[project.id, {
            ...summary,
            approach: project.longDescription,
            metrics: project.metrics,
        } satisfies CaseStudy]] : [];
    })
);
