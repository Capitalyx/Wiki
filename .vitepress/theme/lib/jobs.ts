// Icône dessinée de chaque page métier (JobIcon.vue, docs/public/job-icons/<icône>.svg) par nom de page
// (docs/jobs/<page>.md).

export interface JobVisual {
	/** Nom d'icône de JobIcon.vue */
	icon: string;
}

export const JOB_VISUALS: Record<string, JobVisual> = {
	bakery: { icon: 'bakery' },
	busdriver: { icon: 'bus' },
	cab: { icon: 'taxi' },
	carrier: { icon: 'carrier' },
	ems: { icon: 'ems' },
	gasstation: { icon: 'gasstation' },
	helicopterdriver: { icon: 'helicopter' },
	mechanic: { icon: 'mechanic' },
	miner: { icon: 'miner' },
	police: { icon: 'police' },
	trainconductor: { icon: 'trainconductor' },
	trucker: { icon: 'trucker' },
	wastemanager: { icon: 'wastemanager' },
};

export type PageSection = 'job' | 'jobs' | 'guide' | 'reference';

/** Section d'une page d'après son chemin (après rewrites : `en/jobs/cab/index.md`). */
export function pageSection(relativePath: string): { section: PageSection; job?: string } {
	const path = relativePath.replace(/^(en|es|de)\//, '');
	const job = path.match(/^jobs\/([^/]+)\/index\.md$/);
	if (job) return { section: 'job', job: job[1] };
	if (path === 'jobs/index.md') return { section: 'jobs' };
	if (path.startsWith('guides/')) return { section: 'guide' };
	return { section: 'reference' };
}
