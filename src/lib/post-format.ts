// Display helpers for posts. Kept apart from posts.ts (which reads the file
// system) so client components can use them too.

export function formatPostDate(iso: string, month: "short" | "long" = "long"): string {
  return new Intl.DateTimeFormat("en-CA", { year: "numeric", month, day: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

export function formatReadingTime(minutes: number): string {
  return `${minutes} min read`;
}
