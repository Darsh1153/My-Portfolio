'use client';

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";

function statFromProjects(list: Project[]) {
  const tech = new Set<string>();
  const cats = new Set<ProjectCategory>();
  for (const p of list) {
    for (const t of p.tech) tech.add(t);
    for (const c of p.categories) cats.add(c);
  }
  cats.delete("all");
  return { count: list.length, techCount: tech.size, categoryCount: cats.size };
}

export function ProjectsPageView() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inFilter = filter === "all" ? true : p.categories.includes(filter);
      if (!inFilter) return false;
      if (!q) return true;
      const hay = [
        p.title,
        p.problem,
        p.solution,
        p.impact,
        p.tech.join(" "),
        p.categories.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [filter, query]);

  const featured = useMemo(() => filtered[0] ?? null, [filtered]);
  const openProject = useMemo(
    () => (openId ? projects.find((p) => p.id === openId) ?? null : null),
    [openId]
  );

  const stats = useMemo(() => statFromProjects(filtered), [filtered]);

  return (
    <main className="min-h-screen pt-16">
      <SectionShell className="py-10 sm:py-14 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-4xl border border-border/60 bg-linear-to-b from-background via-background to-background p-px"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-28 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,var(--color-sky-500),transparent_60%)]/[22] blur-3xl" />
            <div className="absolute -right-28 -bottom-28 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,var(--color-violet-500),transparent_60%)]/[22] blur-3xl" />
            <div className="absolute left-1/2 top-0 h-48 w-2xl -translate-x-1/2 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_60%)] blur-2xl" />
          </div>

          <div className="relative rounded-[1.95rem] bg-background/75 px-6 py-8 backdrop-blur-md sm:px-10 sm:py-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary/80">
                  Projects
                </p>
                <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                  Modern builds.
                  <span className="text-muted-foreground"> Real impact.</span>
                </h1>
                <p className="mt-4 text-sm text-muted-foreground sm:text-base">
                  A curated set of products and experiments—optimized for UX,
                  performance, and reliable systems. Open a case study to see
                  the problem, approach, and outcome.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <div className="rounded-2xl border border-border/60 bg-background/60 px-4 py-3">
                    <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Projects
                    </p>
                    <p className="mt-1 text-lg font-semibold">{stats.count}</p>
                  </div>
                  <div className="rounded-2xl border border-border/60 bg-background/60 px-4 py-3">
                    <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Technologies
                    </p>
                    <p className="mt-1 text-lg font-semibold">
                      {stats.techCount}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border/60 bg-background/60 px-4 py-3">
                    <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Categories
                    </p>
                    <p className="mt-1 text-lg font-semibold">
                      {stats.categoryCount}
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full max-w-xl">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    Find a project
                  </p>
                  <Link
                    href="/#contact"
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Work with me
                  </Link>
                </div>

                <div className="mt-3 rounded-3xl border border-border/70 bg-card/90 p-3 shadow-[0_26px_70px_-55px_rgba(15,23,42,0.9)]">
                  <div className="flex items-center gap-2 rounded-2xl border border-border/70 bg-background/60 px-3 py-2">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search by title, tech, or keyword…"
                      className="h-9 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                      aria-label="Search projects"
                    />
                    <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {projectFilters.map((f) => (
                      <Button
                        key={f.value}
                        variant={filter === f.value ? "default" : "outline"}
                        size="sm"
                        onClick={() => setFilter(f.value)}
                        className={cn(
                          "h-9 rounded-full px-4 text-xs sm:text-sm",
                          filter === f.value && "ring-2 ring-foreground/20"
                        )}
                      >
                        {f.label}
                      </Button>
                    ))}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setQuery("")}
                      className="h-9 rounded-full px-4 text-xs sm:text-sm"
                      disabled={!query}
                    >
                      Clear
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {featured && (
              <div className="mt-8">
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card/90 shadow-[0_30px_90px_-60px_rgba(15,23,42,0.95)]"
                >
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,var(--color-sky-500),transparent_60%)]/[14] blur-3xl" />
                    <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,var(--color-violet-500),transparent_60%)]/[14] blur-3xl" />
                  </div>

                  <div className="relative grid gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
                    <div className="relative h-56 w-full overflow-hidden border-b border-border/70 bg-background/30 sm:h-72 lg:h-full lg:border-b-0 lg:border-r">
                      <Image
                        src={featured.image.src}
                        alt={featured.image.alt}
                        fill
                        sizes="(min-width: 1024px) 860px, 100vw"
                        className="object-contain object-center p-2 transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/85 via-background/20 to-transparent" />
                      <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                        <span className="rounded-full bg-background/70 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted-foreground ring-1 ring-border/70 backdrop-blur">
                          Featured
                        </span>
                        {featured.categories
                          .filter((c) => c !== "all")
                          .map((cat) => (
                            <span
                              key={cat}
                              className="rounded-full bg-background/70 px-2.5 py-1 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted-foreground ring-1 ring-border/70 backdrop-blur"
                            >
                              {cat}
                            </span>
                          ))}
                      </div>
                    </div>

                    <div className="relative p-6 sm:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            {featured.title}
                          </h2>
                          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                            {featured.impact}
                          </p>
                        </div>
                        <span className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/60 text-muted-foreground transition-colors group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
                          <ArrowUpRight className="h-5 w-5" />
                        </span>
                      </div>

                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl border border-border/70 bg-background/55 p-4">
                          <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                            Problem
                          </p>
                          <p className="mt-2 text-sm text-foreground/90">
                            {featured.problem}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-border/70 bg-background/55 p-4">
                          <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                            Solution
                          </p>
                          <p className="mt-2 text-sm text-foreground/90">
                            {featured.solution}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {featured.tech.map((t) => (
                          <Badge
                            key={t}
                            variant="secondary"
                            className="rounded-full px-3 py-1 text-[0.72rem]"
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            className="rounded-full"
                            onClick={() => setOpenId(featured.id)}
                          >
                            Open case study
                            <ArrowUpRight className="h-4 w-4" />
                          </Button>
                          <Button asChild className="rounded-full">
                            <a
                              href={featured.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2"
                            >
                              <Github className="h-4 w-4" />
                              <span>Code</span>
                            </a>
                          </Button>
                        </div>

                        <p className="text-xs text-muted-foreground">
                          Showing {filtered.length} results
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </motion.div>

        <div className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Browse
              </p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                Bento grid
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Click any card to open details
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, idx) => {
                const span =
                  idx % 7 === 0
                    ? "lg:col-span-4"
                    : idx % 7 === 1
                      ? "lg:col-span-2"
                      : idx % 7 === 2
                        ? "lg:col-span-2"
                        : idx % 7 === 3
                          ? "lg:col-span-4"
                          : idx % 7 === 4
                            ? "lg:col-span-3"
                            : "lg:col-span-3";

                return (
                  <motion.button
                    key={p.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.35, delay: Math.min(idx, 10) * 0.03 }}
                    onClick={() => setOpenId(p.id)}
                    className={cn(
                      span,
                      "group relative overflow-hidden rounded-3xl border border-border/70 bg-card/90 text-left shadow-[0_18px_55px_-45px_rgba(15,23,42,0.9)] transition-all",
                      "hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_30px_80px_-55px_rgba(37,99,235,0.85)]",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    )}
                  >
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="absolute -left-20 top-0 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,var(--color-sky-500),transparent_60%)]/[12] blur-3xl" />
                      <div className="absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,var(--color-violet-500),transparent_60%)]/[12] blur-3xl" />
                    </div>

                    <div className="relative h-40 w-full border-b border-border/70 bg-background/30 sm:h-44">
                      <Image
                        src={p.image.src}
                        alt={p.image.alt}
                        fill
                        sizes="(min-width: 1024px) 520px, 100vw"
                        className="object-contain object-center p-2 transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/80 via-background/20 to-transparent" />
                    </div>

                    <div className="relative p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                            {p.categories
                              .filter((c) => c !== "all")
                              .slice(0, 2)
                              .join(" • ")}
                          </p>
                          <p className="mt-1 truncate text-sm font-semibold text-foreground sm:text-[0.98rem]">
                            {p.title}
                          </p>
                        </div>
                        <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-background/60 text-muted-foreground transition-colors group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <p className="mt-2 line-clamp-2 text-xs text-muted-foreground sm:text-[0.84rem]">
                        {p.impact}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.tech.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-muted/40 px-2 py-0.5 text-[0.7rem] text-muted-foreground ring-1 ring-border/70"
                          >
                            {t}
                          </span>
                        ))}
                        {p.tech.length > 4 && (
                          <span className="rounded-full bg-muted/40 px-2 py-0.5 text-[0.7rem] text-muted-foreground ring-1 ring-border/70">
                            +{p.tech.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </SectionShell>

      <Dialog open={!!openId} onOpenChange={(v) => setOpenId(v ? openId : null)}>
        <DialogContent className="max-w-4xl overflow-hidden rounded-2xl p-0">
          {openProject ? (
            <div className="grid gap-0 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
              <div className="relative h-64 w-full bg-background/30 md:h-full">
                <Image
                  src={openProject.image.src}
                  alt={openProject.image.alt}
                  fill
                  sizes="(min-width: 768px) 780px, 100vw"
                  className="object-contain object-center p-2"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/90 via-background/25 to-transparent" />
              </div>

              <div className="p-6 md:p-8">
                <DialogHeader className="space-y-2">
                  <DialogTitle className="text-2xl">
                    {openProject.title}
                  </DialogTitle>
                  <DialogDescription className="text-sm">
                    {openProject.impact}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-4 flex flex-wrap gap-2">
                  {openProject.categories
                    .filter((c) => c !== "all")
                    .map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full bg-muted/40 px-2.5 py-1 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted-foreground ring-1 ring-border/70"
                      >
                        {cat}
                      </span>
                    ))}
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl border border-border/70 bg-background/50 p-4">
                    <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Problem
                    </p>
                    <p className="mt-2 text-sm text-foreground/90">
                      {openProject.problem}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border/70 bg-background/50 p-4">
                    <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Solution
                    </p>
                    <p className="mt-2 text-sm text-foreground/90">
                      {openProject.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {openProject.tech.map((t) => (
                    <Badge
                      key={t}
                      variant="secondary"
                      className="rounded-full px-3 py-1 text-[0.72rem]"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>

                <div className="mt-7 flex flex-col gap-2 sm:flex-row">
                  <Button asChild variant="outline" className="rounded-full">
                    <a
                      href={openProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2"
                    >
                      <Github className="h-4 w-4" />
                      <span>View code</span>
                    </a>
                  </Button>
                  {openProject.live && (
                    <Button asChild className="rounded-full">
                      <a
                        href={openProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Live demo</span>
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-sm text-muted-foreground">
              Project not found.
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}

