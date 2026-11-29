# Md. Zobayer Amin: Portfolio

Personal portfolio of **Md. Zobayer Amin**, a final-year Computer Science and Engineering student in Dhaka, Bangladesh. It brings together three things: software development, UI/UX design and product thinking.

![Home page](docs/home.jpg)

## What's inside

| Page | What it shows |
| --- | --- |
| `/` | Hero with the three roles, selected work, a TaskTap design preview, tools, contact |
| `/projects` | Four featured projects with search and filters by type and technology |
| `/projects/[slug]` | Case studies: Mentor Lagbe, BookNook, Nagorik Sohay, Raum |
| `/design` | TaskTap, a 47-screen work marketplace designed in Figma, grouped by user journey, with a full-screen viewer |
| `/about` | Background, how I work, soft skills, tools, research |
| `/experience` | Education and work experience |
| `/contact` | Email, LinkedIn, WhatsApp, GitHub and a contact form that emails me (Resend) |

| Design gallery | Case study |
| --- | --- |
| ![Design gallery](docs/design.jpg) | ![Case study](docs/case-study.jpg) |

## Built with

Next.js 15 (App Router, JavaScript), React 19, Tailwind CSS 3, Framer Motion, Lucide icons. Fonts (Bricolage Grotesque, Instrument Sans) are self-hosted through Fontsource, so there are no external font requests. Images are optimized WebP.

Details worth noting:
- Light and dark theme, saved in the browser and applied before first paint.
- Respects `prefers-reduced-motion`.
- Keyboard-friendly navigation and gallery (arrow keys, Esc), skip link, one `h1` per page.
- Page-level metadata, Open Graph tags, sitemap and robots file.
- The contact form has no server. It opens the visitor's email app with the message filled in, and says so on the page.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

If the build runs out of memory on a small machine (PowerShell):

```powershell
$env:NODE_OPTIONS="--max-old-space-size=4096"
```

## Environment variables

Optional.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your public site address, e.g. `https://your-site.vercel.app`. Used for metadata, Open Graph and the sitemap. |
| `RESEND_API_KEY` | Makes the contact form really send email (free Resend account). Without it the form falls back to opening the visitor's mail app. |
| `CONTACT_TO` | Optional. Where messages go. Defaults to the email in `content/site.js`. |
| `CONTACT_FROM` | Optional. Sender address. Defaults to `Portfolio <onboarding@resend.dev>`. |

## Where to edit content

```
content/site.js          name, email, links, roles, tools
content/projects.js      the four featured projects
content/caseStudies.js   case-study text and screenshots
content/design.js        TaskTap sections and screens
content/experience.js    education, work, research
public/images/           portrait, project screenshots, TaskTap screens
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Keep the detected **Next.js** preset and click **Deploy**.
4. When the site is live, add `NEXT_PUBLIC_SITE_URL` under **Settings → Environment Variables** with your live address, then redeploy.

## Honest notes

- Nagorik Sohay is a prototype built for AI Builders Congress 2026. It is not an official government service, and most of its data is sample data. The case study says so.
- Raum is a frontend concept (a capstone project) with sample workspace content.
- Some TaskTap frames still use grey placeholder boxes where final images would go.

## Author

Md. Zobayer Amin · [GitHub](https://github.com/Sizer13-stack) · [LinkedIn](https://www.linkedin.com/in/zobayer-amin-301784309/)
