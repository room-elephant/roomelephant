import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { githubGuides } from './lib/guides';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			/** Drafts show up in `astro dev` but are left out of the built site. */
			draft: z.boolean().default(false),
			/** Pin a post as the homepage's featured post. Otherwise the newest is featured. */
			featured: z.boolean().default(false),
			tags: z.array(z.string()).default([]),
			/** Links the post to a project: it then appears in that project's devlog. */
			project: reference('projects').optional(),
			/** Groups posts into a numbered series. */
			series: z.object({ name: z.string(), part: z.number().int().positive() }).optional(),
			/** Show the "On this page" table of contents. */
			toc: z.boolean().default(true),
		}),
});

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			/** Title in search results and shared links: what the tool does, in the words people search for. About 60 characters. */
			seoTitle: z.string(),
			/** One-line pitch shown large at the top of the project page. */
			tagline: z.string().optional(),
			description: z.string(),
			/** Drafts show up in `astro dev` but are left out of the built site. */
			draft: z.boolean().default(false),
			started: z.coerce.date(),
			stack: z.array(z.string()).default([]),
			/** Kind of app, for search engines. One of Google's supported SoftwareApplication categories. */
			category: z.enum(['DeveloperApplication', 'UtilitiesApplication']),
			/** What it runs on, for search engines, e.g. "macOS, Linux". */
			runsOn: z.string(),
			/** GitHub repository as "owner/name". Stars and last commit are fetched at build time. */
			repo: z.string().optional(),
			/** The project's JSON file on Haul, with its Docker pulls. The total is fetched at build time. */
			pulls: z.string().url().optional(),
			links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
			logo: z.optional(image()),
			cover: z.optional(image()),
			/** Describes the cover for screen readers and image search. Required with `cover`. */
			coverAlt: z.string().optional(),
			/** Still image for shared links and the projects page, when the page's own images don't suit, e.g. an animated cover. */
			socialImage: z.optional(image()),
			/** Describes the social image. Required with `socialImage`. */
			socialImageAlt: z.string().optional(),
			/** Product screenshots shown in the pitch at the top of the page, as a slideshow when there are several. Use the same proportions for all. The first is also used for shared links and project cards. */
			screenshots: z.array(z.object({ image: image(), alt: z.string() })).default([]),
			/** A short command shown in the pitch, e.g. how to install or run it. */
			quickstart: z.object({ label: z.string().default('Quick start'), code: z.string() }).optional(),
			/** Selling points shown as cards under the pitch. */
			features: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
			/** Featured projects are listed on the homepage. */
			featured: z.boolean().default(false),
			/** Lower numbers come first. */
			order: z.number().default(100),
			tags: z.array(z.string()).default([]),
		})
			.refine((p) => !p.cover || p.coverAlt, { path: ['coverAlt'], message: 'Describe the cover image' })
			.refine((p) => !p.socialImage || p.socialImageAlt, { path: ['socialImageAlt'], message: 'Describe the social image' }),
});

/** User guides, shown at /projects/<project>/docs/. They stay in the projects' repositories and are fetched at build time. */
const guides = defineCollection({
	loader: githubGuides([
		{
			project: 'porthole',
			repo: 'Room-Elephant/porthole',
			path: 'docs/USING_PORTHOLE.md',
			seoTitle: 'Porthole docs: Docker hosts, Traefik links and updates',
			description: 'Every setting, how links and updates are found, and what the dashboard can do.',
		},
	]),
	schema: z.object({
		title: z.string(),
		seoTitle: z.string(),
		description: z.string(),
		/** The guide on GitHub. */
		url: z.url(),
	}),
});

export const collections = { blog, projects, guides };
