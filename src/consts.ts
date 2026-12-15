// Site-wide settings. Edit these to change what appears across the site.

export const SITE_TITLE = 'Room Elephant';
export const SITE_DESCRIPTION = 'Notes on the things I build, and how they went.';
export const AUTHOR = 'João Borges';

/** One line under the big homepage heading. */
export const SITE_INTRO =
	'Software projects, the decisions behind them, and what I learned building them.';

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
