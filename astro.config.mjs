// @ts-check

import { readFileSync } from 'node:fs';
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { GUIDE_IMAGE_HOST } from './src/lib/guides';
import { responsiveImages } from './src/lib/images';

/**
 * A variable font from an installed @fontsource-variable package, Latin characters only.
 * @param {string} name
 * @param {string} slug
 * @param {`--${string}`} cssVariable
 * @param {string} weight
 * @param {string[]} fallbacks
 */
const latinFont = (name, slug, cssVariable, weight, fallbacks) => ({
	provider: fontProviders.local(),
	name,
	cssVariable,
	fallbacks,
	options: {
		variants: /** @satisfies {[{ src: [string], weight: string, style: 'normal' }]} */ ([
			{
				src: [`./node_modules/@fontsource-variable/${slug}/files/${slug}-latin-wght-normal.woff2`],
				weight,
				style: 'normal',
			},
		]),
	},
});

/**
 * Whether a built page belongs in the sitemap: all do, except those marked `noindex`.
 * @param {string} page
 */
const isIndexed = (page) =>
	!readFileSync(new URL(`./dist${new URL(page).pathname}index.html`, import.meta.url), 'utf8').includes('<meta name="robots" content="noindex"');

// https://astro.build/config
export default defineConfig({
	site: 'https://roomelephant.com',
	// The whole stylesheet is about 2 KB compressed, so a separate request costs more than it saves.
	build: { inlineStylesheets: 'always' },
	image: { domains: [GUIDE_IMAGE_HOST] },
	integrations: [mdx(), sitemap({ filter: isIndexed })],
	fonts: [
		latinFont('Gabarito', 'gabarito', '--font-display', '400 900', ['system-ui', '-apple-system', 'sans-serif']),
		latinFont('Inter', 'inter', '--font-body', '100 900', ['system-ui', '-apple-system', 'sans-serif']),
		latinFont('JetBrains Mono', 'jetbrains-mono', '--font-mono', '100 800', ['ui-monospace', 'monospace']),
	],
	markdown: {
		processor: satteri({ hastPlugins: [responsiveImages] }),
		shikiConfig: {
			// Light and dark code themes; global.css switches between them.
			themes: { light: 'github-light', dark: 'github-dark' },
			wrap: false,
		},
	},
});
