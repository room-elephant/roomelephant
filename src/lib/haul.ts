/**
 * Docker pull counts fetched from Haul (https://haul.roomelephant.com) at build time.
 * Any failure returns null and the page simply omits the count.
 */
export async function getPulls(url: string): Promise<number | null> {
	try {
		const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
		if (res.ok) {
			const { total } = await res.json();
			if (typeof total === 'number') return total;
		}
	} catch {
		// Reported below, like any other failure.
	}
	console.warn(`[haul] Could not fetch ${url}; skipping the pull count.`);
	return null;
}
