// Site-wide settings. Edit these to change what appears across the site.

export const SITE_TITLE = 'Room Elephant';
/** The big homepage heading, one item per line. */
export const SITE_HEADLINE = ['Just tools.', 'And maybe the story of how they went.'];
export const SITE_DESCRIPTION = SITE_HEADLINE.join(' ');

/** One line under the big homepage heading. */
export const SITE_INTRO =
	'Made for your home server, your browser and your Claude Code sessions.';

export const SOCIAL = {
	github: 'https://github.com/Room-Elephant',
};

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
