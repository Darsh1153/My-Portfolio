"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Code2, Copy, Check } from "lucide-react";
import { siteConfig } from "@/lib/seo";

const email = "imdarshan19@gmail.com";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const links = [
    { href: siteConfig.links.github, label: "GitHub", icon: Github },
    { href: siteConfig.links.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: siteConfig.links.leetcode, label: "LeetCode", icon: Code2 },
  ];

  return (
    <SectionShell id="contact">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Get in touch
        </h2>
        <p className="mt-2 text-muted-foreground">
          Open to full-time roles and freelance projects. Let&apos;s build something
          great.
        </p>
        <div className="mt-10 flex flex-col items-center gap-6">
          <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-6 py-4">
            <Mail className="h-5 w-5 text-muted-foreground" />
            <a
              href={`mailto:${email}`}
              className="font-medium text-foreground hover:underline"
            >
              {email}
            </a>
            <Button
              variant="ghost"
              size="icon"
              onClick={copyEmail}
              aria-label="Copy email"
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-600" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
          <div className="flex gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer me"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground no-underline transition-colors hover:bg-muted"
                aria-label={link.label}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </SectionShell>
  );
}
