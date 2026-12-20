"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/lib/seo";

const tagline =
  "Building scalable, high-performance systems with real-world impact";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[80vh] items-center justify-center px-4 py-16 sm:px-6 lg:px-8"
    >
      {/* Soft background gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_60%),radial-gradient(circle_at_bottom,rgba(59,130,246,0.16),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-10 md:flex-row md:items-center">
        {/* Avatar column */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex justify-center md:justify-start"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-linear-to-br from-foreground/10 via-transparent to-foreground/5 blur-2xl" />
            <div className="relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border border-border/60 bg-card shadow-xl sm:h-44 sm:w-44">
              <Image
                src="/profile.jpg"
                alt="Darshan - Software Engineer"
                fill
                priority
                sizes="176px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </motion.div>

        {/* Main content column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="flex-1"
        >

          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Darshan
          </h1>

          <p className="mt-2 text-base font-medium text-muted-foreground sm:text-lg">
            Software Engineer&nbsp;| Freelancer&nbsp;
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {tagline}. I enjoy taking ownership from idea to production, building
            UIs that feel effortless and backends that scale reliably in the real
            world.
          </p>

          {/* Location + availability */}
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              <span>Bangalore Karnataka, India</span>
            </span>
            <span className="h-1 w-1 rounded-full bg-muted-foreground/60" />
            <span>Open to Software Engineer & Full‑Stack roles</span>
          </div>

          {/* Social icons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-border/60 bg-card/40 p-2.5 text-muted-foreground transition hover:-translate-y-0.5 hover:border-border hover:text-foreground"
              aria-label="GitHub"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-border/60 bg-card/40 p-2.5 text-muted-foreground transition hover:-translate-y-0.5 hover:border-border hover:text-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full border border-border/60 bg-card/40 p-2.5 text-muted-foreground transition hover:-translate-y-0.5 hover:border-border hover:text-foreground"
              aria-label="Email"
            >
              <Mail className="h-4.5 w-4.5" />
            </Link>
          </div>

          {/* Primary CTA */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <motion.div whileHover={{ y: -1.5 }} whileTap={{ scale: 0.98 }}>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="group relative overflow-hidden rounded-full border-white/10 bg-black/85 px-6 text-sm font-medium text-white shadow-[0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur-sm transition hover:border-cyan-300/40 hover:bg-black/70 hover:shadow-[0_0_0_1px_rgba(34,211,238,0.35),0_0_40px_rgba(34,211,238,0.25)] sm:text-base"
              >
                <a
                  href={siteConfig.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent opacity-0 transition duration-700 group-hover:translate-x-full group-hover:opacity-100"
                  />
                  <span className="relative">View Resume</span>
                </a>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
