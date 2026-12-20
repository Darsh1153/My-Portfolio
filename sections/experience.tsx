"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, progress } from "framer-motion";
import { SectionShell } from "@/components/layout/section-shell";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Software Engineer",
    company: "VSM Software",
    period: "Apr 2024 – Present",
    bullets: [
      "Built an offline-first DCR app using Redux Offline and IndexedDB for uninterrupted field work in low-connectivity areas.",
      "Improved call planning with calendar-based scheduling and smart search—cut planning time by 60% and daily visit adherence by 30%.",
      "Developed a centralized, offline-ready content system; increased content compliance by 40% and reduced no-material visits by 50%.",
      "Implemented real-time reporting and one-click DCR submissions; reduced report generation time by ~50%.",
      "Automated doctor interaction logging and CRM sync; reduced manual data entry by ~50% and improved data accuracy.",
      "Built role-based dashboards for call execution and rep productivity.",
    ],
  },
  {
    role: "Software Engineer | Freelance",
    company: "Xoduswing",
    period: "Sep 2025 – Feb 2026",
    bullets: [
      "Consolidated staff and doctor workflows—unified patient management, appointments, billing, and prescriptions across 4 systems into role-based dashboards.",
      "Built SuperAdmin control plane to bootstrap organizations, onboard 4 user roles, manage credits, and replace manual SQL/scripts with UI-driven operations.",
      "Created centralized IT support workflow with ticket assignment, status transitions, and audit logs.",
      "Optimized performance via dynamic imports; reduced first-load.",
    ],
    coverImage: {
      src: "/experience/xoduswing-admin.png",
      alt: "Xoduswing admin dashboard, role-based operations view",
    },
  },
  {
    role: "UPSC Preparation Platform | Freelance",
    company: "Prepassist",
    period: "May 2025 – Sep 2025",
    bullets: [
      "Built full-stack UPSC platform with React Native and Next.js: AI-powered MCQs, Mains answer evaluation, mind maps, current affairs, notes, bilingual (Hindi & English).",
      "Designed AI content pipelines for MCQ generation, essay evaluation, and mind maps with structured prompts, batching, caching, and model selection.",
      "Implemented document ingestion with native PDF parsing and OCR fallback for study materials and previous-year papers.",
    ],
    coverImage: {
      src: "/experience/prepassist-learning.png",
      alt: "Prepassist UPSC learning platform with AI practice flows",
    },
  },
  {
    role: "Teaching Assistant",
    company: "Coding Ninjas",
    period: "Apr 2022 – Aug 2022",
    bullets: [
      "Conducted bi-weekly online doubt-solving sessions with a 90% consistent attendance rate, fostering active participation and engagement among students.",
      "Optimized and debugged 75% of assigned codebases, leading to a 20% improvement in code efficiency and overall performance.",
      "Monitored student progress and delivered targeted academic support, contributing to a 15% boost in overall grades.",
      "Maintained regular communication with students to identify learning gaps and tailor guidance for continuous improvement.",
    ],
    coverImage: {
      src: "/experience/coding-ninjas-professional.png",
      alt: "Coding Ninjas professional dashboard screenshot for teaching assistant experience",
    },
  },
];

export function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);

  const active = experiences[activeIndex] ?? experiences[0];

  return (
    <SectionShell id="experience" className="py-10 sm:py-14 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Professional Experience
        </h2>
        <p className="mt-2 text-muted-foreground">
          Roles and impact across product and engineering.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)]">
          {/* Left: compact list of experiences */}
          <div className="space-y-4">
            {experiences.map((exp, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={exp.company + exp.period}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group flex w-full cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-left transition ${
                    isActive
                      ? "border-foreground/70 bg-muted/25"
                      : "border-border bg-background/40 hover:border-foreground/50 hover:bg-muted/15"
                  }`}
                >
                  <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <Briefcase className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground sm:text-base">
                        {exp.role}
                      </p>
                      <span className="text-xs text-muted-foreground sm:text-sm">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-muted-foreground sm:text-sm">
                      {exp.company}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs text-muted-foreground/90 sm:text-[0.8rem]">
                      {exp.bullets[0]}
                    </p>
                    <p className="mt-1 text-[0.7rem] font-medium text-muted-foreground/80 group-hover:text-foreground/90 sm:text-xs">
                      {isActive
                        ? "Showing details on the right"
                        : "See details"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: detailed view for selected role */}
          <motion.div
            key={active.company + active.period}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl border border-border bg-card/80 p-5 shadow-lg backdrop-blur"
          >
            {active.coverImage && (
              <div className="mb-4 overflow-hidden rounded-xl border border-border/60 bg-background/40">
                <motion.div
                  className="relative h-40 w-full sm:h-48"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-black/10"
                  />
                  <motion.div
                    aria-hidden
                    className="absolute inset-0 pointer-events-none bg-linear-to-r from-transparent via-cyan-200/10 to-transparent opacity-0"
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                  />
                  <Image
                    src={active.coverImage.src}
                    alt={active.coverImage.alt}
                    fill
                    sizes="(min-width: 1024px) 420px, 100vw"
                    className="object-cover object-top"
                  />
                </motion.div>
              </div>
            )}

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                  Detailed View
                </p>
                <h3 className="mt-2 text-xl font-semibold text-foreground sm:text-2xl">
                  {active.role}
                </h3>
                <p className="text-sm font-medium text-muted-foreground sm:text-base">
                  {active.company}
                </p>
              </div>
              <span className="text-xs text-muted-foreground sm:text-sm">
                {active.period}
              </span>
            </div>

            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              {active.bullets.map((bullet, i) => (
                <div key={i} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/80" />
                  <p>{bullet}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </SectionShell>
  );
}
