# Sunitha Kadakal — Portfolio

A premium, animated AI/ML Engineer portfolio built with Next.js 15, TypeScript,
Tailwind CSS, Framer Motion, GSAP, and Three.js.

## What's included

- **Welcome popup** — asks a first-time visitor's name before they enter the site
  (skippable), matching the reference screenshot style.
- **Hero section** — your photo, animated headline, live stats, and a working
  **Download Resume** button (`/public/resume.pdf`, pre-generated from your
  actual experience/projects — regenerate anytime, see below).
- **Projects** — filterable grid (All / AI-ML / Full Stack) with gradient cover
  art per project and a **View Details** popup modal with the full write-up for
  each project.
- **Contact form** — real form (name/email/subject/message) that POSTs to
  `/api/contact`, plus an "Or open in email app" mailto fallback so a message
  is never lost even without email credentials configured.
- **AJ-style chatbot widget** — floating button (bottom right) that opens a chat
  panel. It answers questions about skills, experience, projects, education, and
  contact info by calling `/api/chat`, which is backed by `lib/chatbot.ts` (a
  rule-based responder over your resume data — no external API key required).
- **More motion & color** — floating gradient blobs, glow effects, hover
  animations, sliding popups, and cyan/violet/amber accent gradients throughout.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

> Note: `next/font/google` needs internet access at build time to fetch Space
> Grotesk / Inter / JetBrains Mono. This works out of the box on Vercel or any
> machine with normal internet access.

## Build for production

```bash
npm run build
npm run start
```

## Editing content

All resume content (name, experience, skills, projects, education, certifications,
contact info) lives in one file:

```
lib/data.ts
```

Edit that file to update anything — no need to touch components. Each project
now also has a `details` array (extra bullet points shown in the "View Details"
popup) and a `cover` object (`from`/`to` gradient colors + `icon`) used to render
its cover art.

## Regenerating the resume PDF

The PDF at `public/resume.pdf` was generated from the same content as
`lib/data.ts` using a small Python script (`reportlab`). If you update your
experience/projects, keep the PDF in sync by editing the script's copy of the
content and re-running it (ask your assistant, or adapt `gen_resume.py`).

## Wiring up real email delivery (optional)

Right now `/api/contact` will:
- Send the message via [Resend](https://resend.com) if you set a `RESEND_API_KEY`
  environment variable (and optionally `CONTACT_FROM_EMAIL`), **or**
- Log the message on the server and return success, so nothing breaks if you
  haven't configured an email provider yet.

Either way, the "Or open in email app" button on the contact form always works
immediately with zero configuration, since it just opens a `mailto:` link.

To enable real delivery on Vercel:
1. Create a free Resend account and get an API key.
2. In your Vercel project settings → Environment Variables, add
   `RESEND_API_KEY` (and verify a sending domain, or use their test domain).
3. Redeploy.

## The chatbot backend

`app/api/chat/route.ts` is a real Next.js API route (server-side, no external
AI API key needed) that matches the visitor's question against your resume
data in `lib/chatbot.ts` — skills, experience, projects, education, stats, and
contact info. Edit `lib/chatbot.ts` to teach it new answers, or swap in a real
LLM later (e.g. call the Anthropic or OpenAI API from that route) if you want
open-ended answers instead of rule-based ones.

## Structure

```
app/
  page.tsx                Assembles all sections + Welcome modal + Chatbot
  layout.tsx               Fonts, metadata
  globals.css               Global styles
  api/chat/route.ts         Chatbot backend
  api/contact/route.ts      Contact form backend
components/
  Hero, Navbar, About, Experience, Skills, Projects, ProjectCover,
  ProjectModal, Education, Contact, Footer, LoadingScreen, ThreeBackground,
  WelcomeModal, ChatbotWidget
lib/
  data.ts                   All resume content, typed
  chatbot.ts                 Rule-based Q&A logic for the chatbot
public/
  profile.jpg                Your photo (used in the Hero)
  resume.pdf                  Downloadable resume
```

## Deploy

Push to GitHub and import into Vercel — zero config needed beyond the optional
`RESEND_API_KEY` above. Fonts load via `next/font/google` at build time, which
requires normal internet access (works out-of-the-box on Vercel).
