import { execFileSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import path from "node:path";

/**
 * Everything whose change counts as an edit to the wiki. Kept as paths rather
 * than a single timestamp so the date follows the content instead of a person
 * remembering to bump it.
 */
const WIKI_CONTENT_PATHS = [
  "src/app/bloodsigil/wiki",
  "public/images/bloodsigil/wiki",
] as const;

const MONTHS = [
  "Jan.",
  "Feb.",
  "Mar.",
  "Apr.",
  "May",
  "Jun.",
  "Jul.",
  "Aug.",
  "Sep.",
  "Oct.",
  "Nov.",
  "Dec.",
] as const;

function ordinal(day: number): string {
  if (day >= 11 && day <= 13) return "th";
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

/**
 * `Dec. 12th 2026`, the shape the sidebar has always used. `utc` is for the
 * commit date, which is already a date-only string; a file mtime is a real
 * instant and reads in the machine's own timezone.
 */
function formatDate(date: Date, utc: boolean): string {
  const day = utc ? date.getUTCDate() : date.getDate();
  const month = MONTHS[utc ? date.getUTCMonth() : date.getMonth()] ?? "Jan.";
  const year = utc ? date.getUTCFullYear() : date.getFullYear();
  return `${month} ${day}${ordinal(day)} ${year}`;
}

/**
 * The commit date of the newest commit that touched the wiki. Uses the
 * commit's own date (`%cs`) so a date-only string cannot drift across
 * timezones between the build machine and the reader.
 */
function gitCommitDate(): Date | null {
  try {
    const stdout = execFileSync(
      "git",
      ["log", "-1", "--format=%cs", "--", ...WIKI_CONTENT_PATHS],
      {
        cwd: process.cwd(),
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      },
    ).trim();

    if (!stdout) return null;

    const date = new Date(`${stdout}T00:00:00Z`);
    return Number.isNaN(date.getTime()) ? null : date;
  } catch {
    return null;
  }
}

function newestMtime(relativePath: string): number {
  // The paths are constants below, but Turbopack cannot see that and would
  // otherwise trace the whole project into the server output.
  const absolute = path.join(
    /*turbopackIgnore: true*/ process.cwd(),
    relativePath,
  );
  let newest = 0;

  const walk = (target: string) => {
    let stats;
    try {
      stats = statSync(target);
    } catch {
      return;
    }

    if (!stats.isDirectory()) {
      newest = Math.max(newest, stats.mtimeMs);
      return;
    }

    let entries: string[];
    try {
      entries = readdirSync(target);
    } catch {
      return;
    }

    for (const entry of entries) walk(path.join(target, entry));
  };

  walk(absolute);
  return newest;
}

/** Fallback for a checkout without git history: the newest file write. */
function fileMtimeDate(): Date | null {
  let newest = 0;
  for (const target of WIKI_CONTENT_PATHS) {
    newest = Math.max(newest, newestMtime(target));
  }

  return newest > 0 ? new Date(newest) : null;
}

function computeLastEdited(): string | null {
  const committed = gitCommitDate();

  // A production build comes from a clean checkout, where every file carries
  // the clone time; there, the commit is the only honest answer. In
  // development the working tree is ahead of it, so a save should show up
  // without waiting for a commit.
  const date =
    process.env.NODE_ENV === "production"
      ? (committed ?? fileMtimeDate())
      : laterOf(committed, fileMtimeDate());

  if (!date) return null;

  // Commit dates are date-only, so they are read as UTC; mtimes are instants.
  const utc = date === committed;
  return formatDate(date, utc);
}

function laterOf(a: Date | null, b: Date | null): Date | null {
  if (!a) return b;
  if (!b) return a;
  return a.getTime() >= b.getTime() ? a : b;
}

let cached: string | null | undefined;

/**
 * The date the sidebar prints. Recomputed on every render in development so a
 * commit shows up without restarting the dev server; frozen in a build because
 * a static page cannot change after it is rendered anyway.
 */
export function getWikiLastEdited(): string | null {
  if (process.env.NODE_ENV === "production" && cached !== undefined) {
    return cached;
  }

  cached = computeLastEdited();
  return cached;
}
