"use client";

import { motion } from "framer-motion";
import { SectionShell } from "@/components/layout/section-shell";
import {
  Trophy,
  Target,
  Flame,
  Users,
  BriefcaseBusiness,
  Building2,
} from "lucide-react";

const achievements = [
  {
    title: "Problems Solved",
    value: "400+",
    description: "Consistently solved algorithmic challenges across coding platforms.",
    icon: Target,
  },
  {
    title: "GeeksForGeeks College Rank",
    value: "Top 20",
    description: "Ranked in the top 20 among 700+ students at college level.",
    icon: Trophy,
  },
  {
    title: "LeetCode Streak",
    value: "100 Days",
    description: "Maintained discipline with daily problem solving and consistency.",
    icon: Flame,
  },
  {
    title: "Teaching Impact",
    value: "1,350+",
    description: "Guided students as a Teaching Assistant through concepts and practice.",
    icon: Users,
  },
  {
    title: "GDSC Community Officer",
    value: "Leadership",
    description:
      "Served as a Community Officer at GDSC by organizing events and building an intellectual community.",
    icon: Building2,
  },
  {
    title: "Freelance Delivery",
    value: "4+ Projects",
    description:
      "Worked on 4+ freelance projects and completed them based on requirements with strong customer satisfaction.",
    icon: BriefcaseBusiness,
  },
];

export function Achievements() {
  return (
    <SectionShell id="achievements" className="overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-8 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute right-1/4 top-24 h-44 w-44 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.55 }}
      >
        <span className="inline-flex items-center rounded-full border border-border/70 bg-background/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground backdrop-blur">
          Milestones
        </span>
        <h2 className="mt-4 bg-linear-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
          Achievements That Define My Journey
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-5 shadow-sm backdrop-blur-sm"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-linear-to-br from-violet-500/15 to-cyan-400/10 blur-2xl transition-all duration-500 group-hover:scale-125" />
              <div className="inline-flex rounded-xl border border-border/60 bg-background/60 p-2">
                <item.icon className="h-5 w-5 text-foreground/80" />
              </div>
              <p className="mt-4 text-xl font-bold text-foreground">{item.value}</p>
              <h3 className="mt-1 text-sm font-semibold text-foreground/90">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </SectionShell>
  );
}
