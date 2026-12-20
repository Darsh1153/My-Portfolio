import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { ProjectsPageView } from "@/sections/projects-page";

export const metadata: Metadata = createMetadata({
  title: "Projects | Darshan",
  description:
    "Portfolio projects: Inkspire (Notion-like serverless), QuickSeat (real-time booking), CodeSync (real-time editor). Full Stack Developer projects.",
});

export default function ProjectsPage() {
  return <ProjectsPageView />;
}
