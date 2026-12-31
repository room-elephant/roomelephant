import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'blog'>;
export type Project = CollectionEntry<'projects'>;
export type Guide = CollectionEntry<'guides'>;

/** Published posts, newest first. Drafts are included only in `astro dev`. */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Projects ordered by `order`, then newest first. Drafts are included only in `astro dev`. */
export async function getProjects(): Promise<Project[]> {
	const projects = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
	return projects.sort(
		(a, b) => a.data.order - b.data.order || b.data.started.valueOf() - a.data.started.valueOf(),
	);
}

export function postsForProject(posts: Post[], projectId: string): Post[] {
	return posts.filter((p) => p.data.project?.id === projectId);
}

/** The project's user guide, if it has one. */
export async function getGuide(projectId: string): Promise<Guide | undefined> {
	return (await getCollection('guides')).find((g) => g.id === projectId);
}

export function readingTime(body: string | undefined): number {
	const words = (body ?? '')
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/<[^<>]+>/g, ' ')
		.split(/\s+/)
		.filter(Boolean).length;
	return Math.max(1, Math.round(words / 220));
}

export function tagSlug(tag: string): string {
	return tag
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[̀-ͯ]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

/** Every tag used by posts and projects, with how often it appears. */
export function collectTags(entries: { data: { tags: string[] } }[]): { tag: string; slug: string; count: number }[] {
	const counts = new Map<string, { tag: string; count: number }>();
	for (const e of entries) {
		for (const tag of e.data.tags) {
			const slug = tagSlug(tag);
			const cur = counts.get(slug);
			counts.set(slug, { tag: cur?.tag ?? tag, count: (cur?.count ?? 0) + 1 });
		}
	}
	return [...counts.entries()]
		.map(([slug, v]) => ({ slug, ...v }))
		.sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
