import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri';

type HastPlugin = Extract<NonNullable<SatteriProcessorOptions['hastPlugins']>[number], { name: string }>;

/** Widths to generate, and the displayed width, for images in the text column of posts and project pages. */
export const PROSE_IMAGE = {
	widths: [400, 680, 870, 1160, 1740],
	sizes: '(min-width: 1200px) 868px, (min-width: 912px) calc(100vw - 332px), (min-width: 641px) calc(100vw - 64px), calc(100vw - 40px)',
};

/** Gives images written in Markdown a `srcset`. Astro turns these properties into the image files. */
export const responsiveImages: HastPlugin = {
	name: 'responsive-images',
	element: {
		filter: ['img'],
		visit(node, ctx) {
			const src = node.properties?.src;
			// Only local bitmaps: Astro leaves files in public/ and remote images alone, and SVGs scale by themselves.
			if (typeof src !== 'string' || src.startsWith('/') || URL.canParse(src) || src.endsWith('.svg')) return;
			ctx.setProperty(node, 'widths', PROSE_IMAGE.widths);
			ctx.setProperty(node, 'sizes', PROSE_IMAGE.sizes);
		},
	},
};
