import { Hero } from "@/sections/hero";
import { Skills } from "@/sections/skills";
import { Experience } from "@/sections/experience";
import { Projects } from "@/sections/projects";
import { GitHubRepos } from "@/sections/github-repos";
import { Achievements } from "@/sections/achievements";
import { Contact } from "@/sections/contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <GitHubRepos />
      <Achievements />
      <Contact />
    </main>
  );
}
