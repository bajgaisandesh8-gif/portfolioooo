type GitHubEvent = {
  id: string;
  type: string;
  created_at: string;
  repo?: { name?: string };
  payload?: {
    action?: string;
    ref?: string;
    ref_type?: string;
    commits?: { message?: string }[];
    pull_request?: { title?: string };
    issue?: { title?: string };
    release?: { tag_name?: string };
  };
};

const username = "bajgaisandesh8-gif";

function describeEvent(event: GitHubEvent) {
  const payload = event.payload ?? {};
  switch (event.type) {
    case "PushEvent": {
      const message = payload.commits?.[0]?.message?.split("\n")[0];
      return message || `Pushed ${payload.commits?.length ?? "new"} commit(s)`;
    }
    case "PullRequestEvent":
      return `${payload.action ?? "Updated"} pull request: ${payload.pull_request?.title ?? "Pull request"}`;
    case "IssuesEvent":
      return `${payload.action ?? "Updated"} issue: ${payload.issue?.title ?? "Issue"}`;
    case "CreateEvent":
      return `Created ${payload.ref_type ?? "repository item"} ${payload.ref ?? ""}`.trim();
    case "ReleaseEvent":
      return `Published release ${payload.release?.tag_name ?? ""}`.trim();
    default:
      return event.type.replace(/Event$/, "").replace(/([A-Z])/g, " $1").trim();
  }
}

async function getPublicActivity(): Promise<GitHubEvent[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/events/public?per_page=50`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        next: { revalidate: 1800 },
      },
    );

    if (!response.ok) return [];
    const events = (await response.json()) as GitHubEvent[];
    return events
      .filter((event) =>
        event.repo?.name?.startsWith(`${username}/`) &&
        ["PushEvent", "PullRequestEvent", "IssuesEvent", "CreateEvent", "ReleaseEvent"].includes(event.type),
      )
      .slice(0, 5);
  } catch {
    return [];
  }
}

export default async function GitHubPulse() {
  const events = await getPublicActivity();

  return (
    <section className="mx-auto max-w-6xl px-5 py-16" aria-labelledby="github-pulse-title">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-[10px] font-bold tracking-[.22em] text-cyan-200">LIVE FROM GITHUB / PUBLIC ACTIVITY</p>
          <h2 id="github-pulse-title" className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">What I’m shipping.</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-mist">Recent public development activity, fetched automatically from GitHub and refreshed every 30 minutes.</p>
        </div>
        <a href={`https://github.com/${username}`} target="_blank" rel="noreferrer" className="text-sm font-semibold text-cyan-200 transition hover:text-white">View GitHub profile ↗</a>
      </div>

      {events.length > 0 ? (
        <ol className="grid gap-3 md:grid-cols-2">
          {events.map((event) => {
            const repoName = event.repo?.name ?? username;
            const date = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(event.created_at));
            return (
              <li key={event.id} className="glass rounded-2xl border border-white/[.07] p-5 transition hover:border-cyan-100/25">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-bold tracking-[.15em] text-cyan-200">{event.type.replace("Event", "").toUpperCase()}</span>
                  <time className="text-xs text-mist" dateTime={event.created_at}>{date}</time>
                </div>
                <p className="mt-3 text-sm leading-6 text-white">{describeEvent(event)}</p>
                <a className="mt-4 inline-flex text-xs text-mist transition hover:text-cyan-100" href={`https://github.com/${repoName}`} target="_blank" rel="noreferrer">{repoName.split("/")[1]} ↗</a>
              </li>
            );
          })}
        </ol>
      ) : (
        <div className="glass rounded-2xl border border-white/[.07] p-6">
          <p className="text-sm text-mist">No recent public repository events are available right now. The activity feed will populate automatically when GitHub reports new public activity.</p>
        </div>
      )}
      <p className="mt-4 text-xs text-mist/60">Public GitHub events only. Private repository activity is never requested or displayed.</p>
    </section>
  );
}
