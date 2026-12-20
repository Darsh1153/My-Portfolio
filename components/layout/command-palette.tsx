"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Mail, FolderGit2, User, Sparkles } from "lucide-react";

const mainLinks = [
  { href: "/", label: "Home", icon: Sparkles },
  { href: "/#about", label: "About", icon: User },
  { href: "/#projects", label: "Projects", icon: FolderGit2 },
  { href: "/#contact", label: "Contact", icon: Mail },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const handleSelect = (href: string) => {
    setOpen(false);
    if (href.startsWith("/#") || href === "/") {
      window.location.href = href;
    } else {
      router.push(href);
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search or jump to..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          {mainLinks.map((link) => (
            <CommandItem
              key={link.href}
              onSelect={() => handleSelect(link.href)}
              className="flex items-center gap-2"
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
