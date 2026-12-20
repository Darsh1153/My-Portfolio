import { NextResponse } from "next/server";

const GITHUB_USER = "imdarshan19";
const CACHE_MAX_AGE = 3600; // 1 hour

export const runtime = "edge";

export async function GET() {
  try {
    const token = process.env.GITHUB_TOKEN;
    const headers: HeadersInit = {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "portfolio-imdarshan",
    };
    if (token) {
      (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
    }
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`,
      { headers, cache: "force-cache" }
    );
    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch repos" },
        { status: res.status }
      );
    }
    const data = await res.json();
    const repos = data.map((repo: Record<string, unknown>) => ({
      name: repo.name,
      description: repo.description,
      html_url: repo.html_url,
      stargazers_count: repo.stargazers_count,
      language: repo.language,
      updated_at: repo.updated_at,
    }));
    return NextResponse.json(repos, {
      headers: {
        "Cache-Control": `public, s-maxage=${CACHE_MAX_AGE}, stale-while-revalidate`,
      },
    });
  } catch (e) {
    console.error("GitHub API error:", e);
    return NextResponse.json(
      { error: "Failed to fetch repos" },
      { status: 500 }
    );
  }
}
