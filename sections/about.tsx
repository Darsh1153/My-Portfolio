"use client";

import { motion } from "framer-motion";
import { SectionShell } from "@/components/layout/section-shell";

export function About() {
  return (
    <SectionShell id="about">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl"
      >
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          About
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          I&apos;m a <strong className="text-foreground">Full Stack Developer</strong> and
          Software Engineer focused on building systems that scale and deliver
          real-world impact. From offline-first field apps that cut planning time
          by 60% and improved visit adherence by 30%, to AI-powered learning
          platforms and serverless architectures that scaled traffic 10× while
          cutting costs—I combine strong product sense with deep technical
          execution.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          My experience spans <strong className="text-foreground">React.js</strong> and{" "}
          <strong className="text-foreground">Next.js</strong> on the frontend,{" "}
          <strong className="text-foreground">Node.js</strong> and real-time
          backends (WebSockets, Redis), and databases like PostgreSQL and MongoDB.
          As a <strong className="text-foreground">Next.js Developer in India</strong>, I
          care deeply about performance, SEO, and maintainable code. I&apos;ve built
          role-based dashboards, CRM integrations, and document pipelines—always
          with an eye on reducing manual work and improving data accuracy.
        </p>
      </motion.div>
    </SectionShell>
  );
}
