// Visuel des pages métiers : icône (JobIcon.vue) et bandeau photo (capture en jeu recadrée en 1440×540,
// docs/public/assets/img/jobs/banners/<page>.webp) par nom de page (docs/jobs/<page>.md).
// Un métier sans capture garde un en-tête sans photo (motif + icône).

export interface JobVisual {
	/** Nom d'icône de JobIcon.vue */
	icon: string;
	/** Bandeau photo (chemin public) */
	banner?: string;
}

const banner = (page: string) => `/assets/img/jobs/banners/${page}.webp`;

export const JOB_VISUALS: Record<string, JobVisual> = {
	busdriver: { icon: 'bus', banner: banner('busdriver') },
	cab: { icon: 'taxi', banner: banner('cab') },
	carrier: { icon: 'carrier', banner: banner('carrier') },
	ems: { icon: 'ems' },
	gasstation: { icon: 'gasstation' },
	helicopterdriver: { icon: 'helicopter', banner: banner('helicopterdriver') },
	mechanic: { icon: 'mechanic', banner: banner('mechanic') },
	miner: { icon: 'miner' },
	police: { icon: 'police' },
	trainconductor: { icon: 'trainconductor', banner: banner('trainconductor') },
	trucker: { icon: 'trucker' },
	wastemanager: { icon: 'wastemanager', banner: banner('wastemanager') },
};

/** Bandeau d'un métier à partir de son icône (grille des métiers : <JobCard icon="bus">). */
export function bannerForIcon(icon: string): string | undefined {
	return Object.values(JOB_VISUALS).find((v) => v.icon === icon)?.banner;
}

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
