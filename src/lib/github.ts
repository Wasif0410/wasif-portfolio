import { links } from "@/data/portfolio";

// Last count seen when this was written; used only if GitHub can't be reached.
const FALLBACK_CONTRIBUTIONS = 3235;
const ONE_DAY = 60 * 60 * 24;

const username = new URL(links.github).pathname.replace(/\//g, "");

// Reads "N contributions in the last year" from GitHub's public contribution
// graph. No token needed; the page re-checks it at most once a day.
export async function getContributionCount(): Promise<number> {
  try {
    const response = await fetch(`https://github.com/users/${username}/contributions`, {
      next: { revalidate: ONE_DAY },
    });
    if (!response.ok) return FALLBACK_CONTRIBUTIONS;

    const html = await response.text();
    const match = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
    return match ? Number(match[1].replace(/,/g, "")) : FALLBACK_CONTRIBUTIONS;
  } catch {
    return FALLBACK_CONTRIBUTIONS;
  }
}
