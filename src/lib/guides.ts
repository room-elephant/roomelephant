import type { Loader } from 'astro/loaders';

/** A user guide kept in its project's GitHub repository. */
export interface GuideSource {
	/** The project the guide belongs to: its file name in src/content/projects. */
	project: string;
	/** GitHub repository as "owner/name". */
	repo: string;
	/** The guide's Markdown file in the repository. */
	path: string;
	/** Title in search results and shared links. About 60 characters. */
	seoTitle: string;
	description: string;
}

/** Pictures in guides are loaded from here at build time and served from the site. astro.config.mjs must allow it. */
export const GUIDE_IMAGE_HOST = 'raw.githubusercontent.com';

/** Applies `change` to Markdown text, leaving code alone. */
const outsideCode = (markdown: string, change: (text: string) => string) =>
	markdown
		.split(/(^```[\s\S]*?^```|`[^`\n]+`)/m)
		.map((part, i) => (i % 2 ? part : change(part)))
		.join('');

/** Points relative links at GitHub, and relative pictures at their files there. Every picture becomes an `<img>` tag, which the docs page optimises. */
const absoluteUrls = (markdown: string, { repo, path }: GuideSource) =>
	outsideCode(markdown, (text) =>
		text
			.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt: string, url: string) => `<img src="${url}" alt="${alt.replaceAll('"', '&quot;')}">`)
			.replace(/(\]\(|\b(?:src|href)=")(?![a-z][a-z\d+.-]*:|[#/])([^)"\s]+)/gi, (_, before: string, url: string) => {
				const base = /\.(png|jpe?g|webp|gif|svg)$/i.test(url)
					? `https://${GUIDE_IMAGE_HOST}/${repo}/HEAD/${path}`
					: `https://github.com/${repo}/blob/HEAD/${path}`;
				return before + new URL(url, base).href;
			}),
	);

/** Splits off the title, and drops what the page has its own version of: the link back to the README and the list of contents. */
function splitGuide(markdown: string) {
	const [, title, rest] = markdown.match(/^# (.+)\n([\s\S]*)$/) ?? [];
	if (!title) throw new Error('it must start with a "# " title');
	const start = rest.search(/^## /m);
	const intro = rest.slice(0, start).replace(/^(\[←.*|- \[[^\]]+\]\(#.*)\n/gm, '');
	return { title, body: `${intro.trim()}\n\n${rest.slice(start)}`.trim() };
}

/**
 * Loads guides from GitHub at build time. The entry's ID is the project's.
 * If a guide can't be fetched, the copy from an earlier build is used. Without one the build fails, rather than drop a page that others link to.
 */
export function githubGuides(sources: GuideSource[]): Loader {
	return {
		name: 'github-guides',
		async load({ store, parseData, renderMarkdown, generateDigest, logger }) {
			for (const id of store.keys()) {
				if (!sources.some((s) => s.project === id)) store.delete(id);
			}
			for (const source of sources) {
				const { project: id, repo, path, seoTitle, description } = source;
				try {
					const res = await fetch(`https://${GUIDE_IMAGE_HOST}/${repo}/HEAD/${path}`, { signal: AbortSignal.timeout(8000) });
					if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
					const guide = splitGuide(await res.text());
					const body = absoluteUrls(guide.body, source);
					const data = await parseData({ id, data: { title: guide.title, seoTitle, description, url: `https://github.com/${repo}/blob/HEAD/${path}` } });
					const rendered = await renderMarkdown(body);
					store.set({ id, data, body, rendered, digest: generateDigest({ data, html: rendered.html }) });
				} catch (error) {
					const message = `Could not load ${repo}/${path}: ${error instanceof Error ? error.message : error}`;
					if (!store.has(id)) throw new Error(message);
					logger.warn(`${message}. Using the copy from an earlier build.`);
				}
			}
		},
	};
}
