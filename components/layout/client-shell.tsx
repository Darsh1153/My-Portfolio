"use client";

import { CommandPalette } from "./command-palette";
import { CursorGlow } from "@/components/interactive/cursor-glow";

export function ClientShell() {
  return (
    <>
      <CommandPalette />
      <CursorGlow />
    </>
  );
}
