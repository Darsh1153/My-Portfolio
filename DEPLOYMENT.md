# Deployment Guide – imdarshan.com (Vercel)

This document covers deploying the Darshan portfolio to Vercel and configuring the **imdarshan.com** domain for optimal SEO and performance.

## Prerequisites

- GitHub (or GitLab/Bitbucket) account
- Vercel account ([vercel.com](https://vercel.com))
- Domain **imdarshan.com** pointed to Vercel (or ready to add)

## 1. Push code to Git

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/My-Portfolio.git
git push -u origin main
```

## 2. Import project in Vercel

1. Go to [vercel.com/new](https://vercel.com/new).
2. Import your Git repository (e.g. **My-Portfolio**).
3. **Framework Preset:** Next.js (auto-detected).
4. **Root Directory:** leave as `.` (or set if the app lives in a subfolder).
5. **Build Command:** `next build` (default).
6. **Output Directory:** leave default (Vercel uses `.next` for Next.js).
7. **Install Command:** `npm install` (default).

Do **not** set any environment variables yet unless you use a GitHub token (see below). Click **Deploy**.

## 3. Add custom domain (imdarshan.com)

1. In the Vercel project, go to **Settings → Domains**.
2. Add **imdarshan.com** and **www.imdarshan.com** (optional).
3. Vercel will show DNS records. At your domain registrar:
   - **A record:** `76.76.21.21` (or the IP Vercel shows) for `@` (or `imdarshan.com`).
   - **CNAME:** `cname.vercel-dns.com` for `www` if you use www.
4. Alternatively, use **Vercel nameservers** if your registrar supports them (e.g. `ns1.vercel-dns.com`, `ns2.vercel-dns.com`) and manage DNS in Vercel.
5. Wait for DNS propagation (minutes to 48 hours). Vercel will issue SSL automatically.

Set **imdarshan.com** as the **primary** domain in Vercel so that redirects and canonical URLs stay consistent.

## 4. Environment variables (optional)

| Variable        | Required | Description |
|----------------|----------|-------------|
| `GITHUB_TOKEN` | No       | GitHub Personal Access Token (e.g. `repo` scope) to avoid rate limits on the GitHub API used by `/api/github/repos`. If not set, the API still works but may hit lower rate limits. |

To add:

1. **Settings → Environment Variables** in your Vercel project.
2. Add `GITHUB_TOKEN` and select **Production** (and Preview if you want).
3. Redeploy so the new variable is applied.

## 5. Post-deploy checks

- **URL:** `https://imdarshan.com` loads the portfolio.
- **SEO:** View page source and confirm:
  - `<title>`, `<meta name="description">`, and Open Graph tags are correct.
  - JSON-LD (Person schema) is present in the page.
- **Sitemap:** `https://imdarshan.com/sitemap.xml` lists `/`, `/blog`, `/projects`, and blog post URLs.
- **Robots:** `https://imdarshan.com/robots.txt` allows `/` and points to the sitemap.
- **Blog:** `/blog` and `/blog/offline-first-react-app` (and other posts) load and show correct metadata.

## 6. Improving search ranking (imdarshan.com)

1. **Google Search Console**  
   Add the property `https://imdarshan.com`, verify (e.g. DNS or HTML tag), and submit the sitemap: `https://imdarshan.com/sitemap.xml`.

2. **Content and keywords**  
   The site is already tuned for:
   - "Darshan Software Engineer"
   - "Full Stack Developer"
   - "Next.js Developer India"
   - "imdarshan portfolio"  
   Add more targeted blog posts and internal links from blog to projects for stronger topical authority.

3. **Performance**  
   - Use Vercel Analytics (optional) to monitor Core Web Vitals.
   - Images: add a profile/hero image via `next/image` with `priority` on the hero for LCP.
   - The app uses `next/font` (Geist) and server components by default for good performance.

4. **Backlinks and social**  
   Link to **imdarshan.com** from LinkedIn, GitHub profile, LeetCode, and resume so search engines associate the domain with your identity.

## 7. Build and run locally

```bash
npm install
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000). For development with hot reload:

```bash
npm run dev
```

## Summary

- Deploy via Vercel by connecting your Git repo.
- Add and set **imdarshan.com** as the primary domain and configure DNS.
- Optionally set `GITHUB_TOKEN` for the repos API.
- Verify sitemap, robots, metadata, and JSON-LD after deploy.
- Use Search Console, more content, and backlinks to improve ranking for "imdarshan.com" and related queries.
