"use client";

import { useEffect, useState } from "react";
import { SectionShell } from "@/components/layout/section-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { Github, ExternalLink } from "lucide-react";

interface Repo {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
}

function RepoSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <Skeleton className="mb-2 h-5 w-32" />
      <Skeleton className="mb-3 h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  );
}

export function GitHubRepos() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/github/repos")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setRepos)
      .catch(() => setError(true));
  }, []);

  if (error) return null;

  return (
    <SectionShell id="github">
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        GitHub
      </h2>
      <p className="mt-2 text-muted-foreground">
        Recent repositories and open-source work.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {repos === null ? (
          <>
            {[1, 2, 3].map((i) => (
              <RepoSkeleton key={i} />
            ))}
          </>
        ) : (
          repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-xl border border-border bg-card p-5 no-underline transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <Github className="h-5 w-5 shrink-0 text-muted-foreground" />
                  <span className="truncate font-semibold text-foreground group-hover:underline">
                    {repo.name}
                  </span>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              {repo.description && (
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                  {repo.description}
                </p>
              )}
              <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                {repo.language && <span>{repo.language}</span>}
                {repo.stargazers_count > 0 && (
                  <span>★ {repo.stargazers_count}</span>
                )}
              </div>
            </a>
          ))
        )}
      </div>
    </SectionShell>
  );
}
