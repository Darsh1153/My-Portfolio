"use client";

import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 glass">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-semibold text-foreground no-underline hover:text-foreground/90"
        >
          Darshan
        </Link>
        <div className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "hidden rounded-md px-3 py-2 text-sm font-medium text-muted-foreground no-underline",
                "hover:bg-muted hover:text-foreground sm:inline-block"
              )}
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle className="ml-2" />
          <Button asChild size="sm" variant="default" className="ml-2">
            <Link href="/#contact">Contact</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
