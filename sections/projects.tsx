'use client';

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";

export function Projects({ showViewAll = true }: { showViewAll?: boolean }) {
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const filtered = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((p) => p.categories.includes(filter)),
    [filter]
  );

  const featuredProject = filtered[0] ?? null;
  const gridProjects = featuredProject
    ? filtered.filter((p) => p.id !== featuredProject.id)
    : [];

  return (
    <SectionShell id="projects" className="py-12 sm:py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/70 p-px"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,119,198,0.08),transparent_58%)]" />

        <div className="relative z-10 rounded-[1.4rem] bg-background/85 p-6 backdrop-blur-md sm:p-8 md:p-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary/80">
                Selected work
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-[2.1rem]">
                Clean and modern projects
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-[0.95rem]">
                A polished showcase of products I built end-to-end, with clear
                problem, solution, and measurable outcomes.
              </p>
            </div>

            <div className="mt-2 flex flex-wrap gap-2 sm:mt-0 sm:justify-end">
              {projectFilters.map((f) => (
                <Button
                  key={f.value}
                  variant={filter === f.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(f.value)}
                  className={cn(
                    "rounded-full px-3.5 text-xs sm:text-sm",
                    filter === f.value && "ring-2 ring-foreground/20"
                  )}
                >
                  {f.label}
                </Button>
              ))}
            </div>
          </div>

          {filtered.length === 0 && (
            <div className="mt-10 rounded-2xl border border-border/70 bg-card/60 p-10 text-center text-sm text-muted-foreground">
              No projects found for this filter.
            </div>
          )}

          {featuredProject && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4 }}
              className="mt-8 grid gap-5 lg:grid-cols-3"
            >
              <article className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/90 lg:col-span-2">
                <div className="relative h-60 w-full overflow-hidden border-b border-border/70 bg-background/30 sm:h-72">
                  <Image
                    src={featuredProject.image.src}
                    alt={featuredProject.image.alt}
                    fill
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className="object-contain object-center transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-background/80 px-2.5 py-1 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-muted-foreground ring-1 ring-border/70">
                      Featured
                    </span>
                    {featuredProject.categories
                      .filter((c) => c !== "all")
                      .map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full bg-background/80 px-2.5 py-1 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-muted-foreground ring-1 ring-border/70"
                        >
                          {cat}
                        </span>
                      ))}
                  </div>
                </div>

                <div className="space-y-4 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                        {featuredProject.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {featuredProject.impact}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 h-5 w-5 text-muted-foreground" />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-border/70 bg-background/50 p-3.5">
                      <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                        Problem
                      </p>
                      <p className="mt-1.5 text-sm text-foreground/90">
                        {featuredProject.problem}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border/70 bg-background/50 p-3.5">
                      <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                        Solution
                      </p>
                      <p className="mt-1.5 text-sm text-foreground/90">
                        {featuredProject.solution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {featuredProject.tech.map((t) => (
                      <Badge
                        key={t}
                        variant="secondary"
                        className="rounded-full px-2.5 py-1 text-[0.7rem]"
                      >
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </article>

              <aside className="rounded-2xl border border-border/70 bg-card/90 p-5 sm:p-6">
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Featured links
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Explore source code and live preview for this project.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Button asChild className="justify-between rounded-xl">
                    <a
                      href={featuredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Github className="h-4 w-4" />
                        Source code
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                  {featuredProject.live && (
                    <Button asChild variant="outline" className="justify-between rounded-xl">
                      <a
                        href={featuredProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center"
                      >
                        <span className="inline-flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          Live demo
                        </span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </aside>
            </motion.div>
          )}

          {gridProjects.length > 0 && (
            <div
              className={cn(
                "mt-5 grid gap-4 sm:grid-cols-2",
                gridProjects.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"
              )}
            >
              {gridProjects.map((project, i) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/90 transition-all duration-300 hover:-translate-y-1 hover:border-primary/45"
                >
                  <div className="relative h-52 w-full overflow-hidden border-b border-border/70 bg-background/30">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(min-width: 1024px) 360px, 100vw"
                      className="object-contain object-center transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                          {project.categories
                            .filter((c) => c !== "all")
                            .slice(0, 2)
                            .join(" • ")}
                        </p>
                        <h4 className="mt-1 truncate text-base font-semibold">
                          {project.title}
                        </h4>
                      </div>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 text-muted-foreground" />
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {project.impact}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-muted/40 px-2 py-0.5 text-[0.68rem] text-muted-foreground ring-1 ring-border/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex gap-2">
                      <Button asChild size="sm" variant="outline" className="h-8 rounded-full px-3 text-xs">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Code
                        </a>
                      </Button>
                      {project.live && (
                        <Button asChild size="sm" className="h-8 rounded-full px-3 text-xs">
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Live
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {showViewAll && (
            <div className="mt-8 flex justify-center">
              <Button asChild variant="outline" className="rounded-full px-5">
                <Link href="/projects">View all projects</Link>
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </SectionShell>
  );
}
