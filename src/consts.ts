// Site-wide settings. Edit these to change what appears across the site.

export const SITE_TITLE = 'Room Elephant';
/** The big homepage heading, one item per line. */
export const SITE_HEADLINE = ['Just tools.', 'And maybe the story of how they went.'];

/** The homepage's title in search results and shared links. */
export const SITE_SEO_TITLE = 'Room Elephant: tools for self-hosting, Docker and Claude Code';
/** The homepage's description in search results and shared links, and the RSS feed's. */
export const SITE_DESCRIPTION =
	'Small tools for your home server, your browser and Claude Code: a Docker dashboard, a Cloudflare dynamic DNS client, a session manager and more.';

/** One line under the big homepage heading. */
export const SITE_INTRO =
	'Made for your home server, your browser and your Claude Code sessions.';

export const SOCIAL = {
	github: 'https://github.com/Room-Elephant',
};

/** The site's token for Cloudflare Web Analytics. It's public: every page carries it. */
export const WEB_ANALYTICS_TOKEN = '444aa7922b284a38972f3718dbbf7030';

/**
 * Comments via giscus (GitHub Discussions). Comments stay hidden until this is filled in.
 * Get the values at https://giscus.app after enabling Discussions on the repository.
 */
export const GISCUS: {
	repo: string;
	repoId: string;
	category: string;
	categoryId: string;
} | null = null;
