"use client";

import { motion } from "framer-motion";
import { SectionShell } from "@/components/layout/section-shell";
import { Badge } from "@/components/ui/badge";
import {
  Code2,
  Server,
  Database,
  Cloud,
  type LucideIcon,
} from "lucide-react";

const groups: { title: string; icon: LucideIcon; items: string[] }[] = [
  {
    title: "Frontend",
    icon: Code2,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Recoil", "Javascript", "Next.js", "Astro.js", ],
  },
  {
    title: "Backend",
    icon: Server,
    items: ["Node.js", "Express.js", "Zod", "WebSockets", "Redis", "Hono", "WebSocket", "Kafka"],
  },
  {
    title: "Databases",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "Redis", "Prisma ORM", "Drizzle"],
  },
  {
    title: "DevOps & Tools",
    icon: Cloud,
    items: ["AWS", "Cloudflare", "Docker", "Turborepo"],
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 0.61, 0.36, 1],
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      delay: i * 0.08,
      ease: [0.22, 0.61, 0.36, 1],
    },
  }),
};

const badgeVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      delay: 0.1 + i * 0.03,
    },
  }),
};

export function Skills() {
  return (
    <SectionShell id="skills">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={containerVariants}
        className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-b from-background/80 via-background to-background/80 p-[1px]"
      >
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute -left-32 top-0 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.sky.500/40),transparent_60%)] blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.violet.500/35),transparent_60%)] blur-3xl" />
        </div>

        <div className="relative z-10 rounded-[1.4rem] bg-background/60 p-6 shadow-[0_0_0_1px_rgba(148,163,184,0.08)] backdrop-blur-md sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary/80">
                Tech stack
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight text-foreground sm:text-[2rem]">
                Skills &amp; Tooling
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="mt-2 flex flex-wrap gap-2 text-xs sm:mt-0 sm:justify-end"
            >
            </motion.div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((group, i) => (
              <motion.div
                key={group.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/90 p-4 shadow-[0_18px_45px_-24px_rgba(15,23,42,0.75)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_22px_55px_-26px_rgba(59,130,246,0.75)]"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.08),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary/15">
                      <group.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{group.title}</p>
                    </div>
                  </div>
                </div>

                <motion.div
                  className="relative mt-3 flex flex-wrap gap-1.5"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {group.items.map((skill, index) => (
                    <motion.span
                      key={`${group.title}-${skill}-${index}`}
                      custom={index}
                      variants={badgeVariants}
                      className="rounded-full bg-background/80 px-2.5 py-1 text-[0.7rem] text-muted-foreground ring-1 ring-border/70 transition-colors duration-200 group-hover:bg-primary/5 group-hover:text-foreground"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </SectionShell>
  );
}
