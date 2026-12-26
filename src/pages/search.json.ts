import type { APIRoute } from 'astro';
import { getPosts, getProjects } from '../lib/content';

/** A small search index used by /search/. Built once at build time. */
const strip = (md = '') =>
	md
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/<[^<>]+>/g, ' ')
		.replace(/!?\[([^[\]]*)\]\([^()]*\)/g, '$1')
		.replace(/[#>*_`|~-]+/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();

export const GET: APIRoute = async () => {
	const posts = (await getPosts()).filter((p) => !p.data.draft);
	const projects = (await getProjects()).filter((p) => !p.data.draft);
	const index = [
		...projects.map((p) => ({
			type: 'Project',
			url: `/projects/${p.id}/`,
			title: p.data.title,
			description: p.data.description,
			tags: [...p.data.tags, ...p.data.stack],
			text: strip(p.body).slice(0, 4000),
		})),
		...posts.map((p) => ({
			type: 'Post',
			url: `/blog/${p.id}/`,
			title: p.data.title,
			description: p.data.description,
			tags: p.data.tags,
			date: p.data.pubDate.toISOString(),
			text: strip(p.body).slice(0, 4000),
		})),
	];
	return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
};
