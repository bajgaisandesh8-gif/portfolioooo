import { SectionHeader } from "./ui";

type GitHubEvent = {
  id: string;
  type: string;
  created_at: string;
  repo?: { name?: string };
  payload?: {
    action?: string;
    ref?: string | null;
    ref_type?: string;
    head?: string;
    number?: number;
    commits?: { message?: string }[];
    pull_request?: { title?: string; number?: number; merged?: boolean };
    issue?: { title?: string; number?: number };
    release?: { tag_name?: string; name?: string };
  };
};

type ActivityItem = {
  id: string;
  label: string;
  text: string;
  repo: string;
  href: string;
  date: string;
};

const username = "bajgaisandesh8-gif";
const API = "https://api.github.com";
const SUPPORTED = ["PushEvent", "PullRequestEvent", "IssuesEvent", "CreateEvent", "ReleaseEvent"];

// Optional: set GITHUB_TOKEN (a fine-grained token with no extra scopes) in Vercel to raise the
// API rate limit from 60 to 5,000 requests per hour. Everything works without it.
function headers(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function getJson<T>(path: string, revalidate: number): Promise<T | null> {
  try {
    const response = await fetch(`${API}${path}`, { headers: headers(), next: { revalidate } });
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}

const branchName = (ref?: string | null) => (ref ?? "").replace(/^refs\/heads\//, "");
const firstLine = (text?: string) => text?.split("\n")[0]?.trim() || undefined;

// GitHub's public events feed no longer includes commit messages or pull request titles,
// so those are looked up separately. Commits and PR titles rarely change: cache them for a day.
async function describe(event: GitHubEvent): Promise<ActivityItem> {
  const repo = event.repo?.name ?? `${username}/`;
  const payload = event.payload ?? {};
  const base = { id: event.id, repo, date: event.created_at };

  switch (event.type) {
    case "PushEvent": {
      const branch = branchName(payload.ref);
      let message = firstLine(payload.commits?.[0]?.message);
      if (!message && payload.head) {
        const commit = await getJson<{ commit?: { message?: string } }>(`/repos/${repo}/commits/${payload.head}`, 86400);
        message = firstLine(commit?.commit?.message);
      }
      return {
        ...base,
        label: "COMMIT",
        text: message ?? `Pushed to ${branch || "a branch"}`,
        href: payload.head ? `https://github.com/${repo}/commit/${payload.head}` : `https://github.com/${repo}`,
      };
    }
    case "PullRequestEvent": {
      const number = payload.number ?? payload.pull_request?.number;
      let title = payload.pull_request?.title;
      if (!title && number) {
        const pr = await getJson<{ title?: string }>(`/repos/${repo}/pulls/${number}`, 86400);
        title = pr?.title;
      }
      const action = payload.action === "closed" && payload.pull_request?.merged ? "merged" : payload.action ?? "updated";
      const verb = action.charAt(0).toUpperCase() + action.slice(1);
      return {
        ...base,
        label: "PULL REQUEST",
        text: title ? `${verb}: ${title}` : `${verb} pull request #${number ?? ""}`.trim(),
        href: number ? `https://github.com/${repo}/pull/${number}` : `https://github.com/${repo}/pulls`,
      };
    }
    case "IssuesEvent": {
      const number = payload.issue?.number;
      return {
        ...base,
        label: "ISSUE",
        text: `${payload.action ?? "Updated"} issue: ${payload.issue?.title ?? `#${number ?? ""}`}`,
        href: number ? `https://github.com/${repo}/issues/${number}` : `https://github.com/${repo}/issues`,
      };
    }
    case "CreateEvent": {
      const isRepo = payload.ref_type === "repository";
      return {
        ...base,
        label: isRepo ? "NEW REPOSITORY" : `NEW ${(payload.ref_type ?? "item").toUpperCase()}`,
        text: isRepo ? `Created ${repo.split("/")[1]}` : `Created ${payload.ref_type ?? "item"} ${payload.ref ?? ""}`.trim(),
        href: `https://github.com/${repo}`,
      };
    }
    case "ReleaseEvent":
      return {
        ...base,
        label: "RELEASE",
        text: `Published ${payload.release?.name || payload.release?.tag_name || "a release"}`,
        href: `https://github.com/${repo}/releases`,
      };
    default:
      return { ...base, label: "ACTIVITY", text: event.type.replace(/Event$/, ""), href: `https://github.com/${repo}` };
  }
}

async function getPublicActivity(): Promise<ActivityItem[]> {
  const events = await getJson<GitHubEvent[]>(`/users/${username}/events/public?per_page=50`, 1800);
  if (!events) return [];

  const seenPullRequests = new Set<string>();
  const picked = events.filter((event) => {
    if (!event.repo?.name?.startsWith(`${username}/`) || !SUPPORTED.includes(event.type)) return false;
    // A PR is usually "opened" then "merged"; the feed is newest first, so keep only the latest step.
    if (event.type === "PullRequestEvent") {
      const key = `${event.repo.name}#${event.payload?.number ?? event.payload?.pull_request?.number}`;
      if (seenPullRequests.has(key)) return false;
      seenPullRequests.add(key);
    }
    return true;
  }).slice(0, 6);

  return Promise.all(picked.map(describe));
}

export default async function GitHubPulse() {
  const items = await getPublicActivity();
  const profileUrl = `https://github.com/${username}`;

  return (
    <section id="activity" className="mx-auto max-w-page px-5 py-20 sm:px-8 sm:py-24">
      <SectionHeader index="08" label="Activity" title="What I'm shipping"
        intro="Recent public commits and pull requests, fetched from GitHub and refreshed every 30 minutes."
        aside={<a href={profileUrl} target="_blank" rel="noreferrer" className="label inline-flex min-h-11 items-center gap-1 text-accent-ink transition-colors duration-200 hover:text-ink">GitHub profile ↗</a>} />

      <div data-reveal className="card overflow-hidden">
        <div className="label flex items-center justify-between gap-4 border-b border-line px-5 py-3 text-faint">
          <span className="flex min-w-0 items-center gap-2">
            <span className="pulse-dot chip-dot shrink-0 text-accent" aria-hidden="true" />
            <span className="truncate">github.com/{username}</span>
          </span>
          <span className="hidden sm:inline">Public events only</span>
        </div>
        {items.length > 0 ? (
          <ol className="divide-y divide-line">
            {items.map((item) => {
              const date = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(item.date));
              return (
                <li key={item.id}>
                  <a href={item.href} target="_blank" rel="noreferrer"
                    className="group grid gap-1 px-5 py-4 transition-colors duration-200 hover:bg-raised sm:grid-cols-[104px_120px_minmax(0,1fr)_auto] sm:items-center sm:gap-4">
                    <time className="label text-faint" dateTime={item.date}>{date}</time>
                    <span className="label text-accent-ink">{item.label}</span>
                    <span className="truncate text-sm text-ink">{item.text}</span>
                    <span className="label text-faint transition-colors duration-200 group-hover:text-mist">{item.repo.split("/")[1]} ↗</span>
                  </a>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="px-5 py-8 text-sm text-mist">
            Nothing to show right now. GitHub may be rate-limiting requests, so check the{" "}
            <a href={profileUrl} target="_blank" rel="noreferrer" className="link text-accent-ink">GitHub profile</a> instead.
          </p>
        )}
      </div>
    </section>
  );
}
