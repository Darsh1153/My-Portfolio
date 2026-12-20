import type { Metadata } from "next";

const SITE_URL = "https://imdarshan.com";

export const siteConfig = {
  name: "Darshan",
  fullName: "G. Darshan",
  title: "Darshan | Software Engineer | Full Stack Developer",
  description:
    "Full Stack Developer and Software Engineer building scalable, high-performance systems with real-world impact. React.js, Next.js, Node.js developer in India.",
  url: SITE_URL,
  ogImage: `${SITE_URL}/og-default.png`,
  links: {
    github: "https://github.com/Darsh1153",
    linkedin: "https://www.linkedin.com/in/darshan1153/",
    leetcode: "https://leetcode.com/u/Darshan1153/",
    // TODO: replace with your actual Google Drive resume URL
    resume: "https://drive.google.com/your-resume-link",
  },
  keywords: [
    "Darshan Software Engineer",
    "Full Stack Developer",
    "React.js Developer",
    "Next.js Developer India",
    "Node.js Backend Engineer",
    "imdarshan portfolio",
  ],
};

export function createMetadata(overrides: Partial<Metadata> = {}): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: siteConfig.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    keywords: siteConfig.keywords,
    authors: [{ name: siteConfig.fullName, url: SITE_URL }],
    creator: siteConfig.fullName,
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: SITE_URL,
      siteName: siteConfig.name,
      title: siteConfig.title,
      description: siteConfig.description,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.title,
      description: siteConfig.description,
      images: [siteConfig.ogImage],
    },
    alternates: {
      canonical: SITE_URL,
    },
    robots: {
      index: true,
      follow: true,
    },
    ...overrides,
  };
}

export function getPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    jobTitle: "Software Engineer",
    description: siteConfig.description,
    url: SITE_URL,
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.linkedin,
      siteConfig.links.leetcode,
    ],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "AWS",
      "Docker",
    ],
  };
}
