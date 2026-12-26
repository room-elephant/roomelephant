// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://roomelephant.com',
	integrations: [mdx(), sitemap()],
	markdown: {
		shikiConfig: {
			// Light and dark code themes; global.css switches between them.
			themes: { light: 'github-light', dark: 'github-dark' },
			wrap: false,
		},
	},
});
