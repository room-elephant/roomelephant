/**
 * Repository facts fetched from the GitHub API at build time.
 * Unauthenticated requests are allowed 60 per hour; set GITHUB_TOKEN to raise that.
 * Any failure (offline, rate limit, private repo) returns null and the page simply omits the facts.
 */
export interface RepoInfo {
	url: string;
	stars: number;
	forks: number;
	language: string | null;
	license: string | null;
	pushedAt: Date;
	latestRelease: { tag: string; url: string } | null;
}

const cache = new Map<string, Promise<RepoInfo | null>>();

async function gh(path: string): Promise<any | null> {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'roomelephant-site-build',
	};
	const token = process.env.GITHUB_TOKEN;
	if (token) headers.Authorization = `Bearer ${token}`;
	try {
		const res = await fetch(`https://api.github.com/${path}`, {
			headers,
			signal: AbortSignal.timeout(8000),
		});
		if (!res.ok) return null;
		return await res.json();
	} catch {
		return null;
	}
}

export function getRepoInfo(repo: string): Promise<RepoInfo | null> {
	if (!cache.has(repo)) {
		cache.set(
			repo,
			(async () => {
				const data = await gh(`repos/${repo}`);
				if (!data) {
					console.warn(`[github] Could not fetch ${repo}; skipping repository facts.`);
					return null;
				}
				const release = await gh(`repos/${repo}/releases/latest`);
				return {
					url: data.html_url,
					stars: data.stargazers_count,
					forks: data.forks_count,
					language: data.language,
					license: data.license?.spdx_id && data.license.spdx_id !== 'NOASSERTION' ? data.license.spdx_id : null,
					pushedAt: new Date(data.pushed_at),
					latestRelease: release?.tag_name ? { tag: release.tag_name, url: release.html_url } : null,
				};
			})(),
		);
	}
	return cache.get(repo)!;
}
