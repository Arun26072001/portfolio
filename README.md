# Arunkumar — MERN Stack Developer Portfolio

A modern, responsive, and interactive developer portfolio built with **React.js (Vite)**, **Tailwind CSS**, **Framer Motion**, **Three.js / React Three Fiber**, **tsParticles**, and **Lucide React**, paired with an optional **Node.js + Express + Nodemailer** backend (or **EmailJS**).

---

## Features

- **Dark & Light Theme**: Persistent preference saved in `localStorage` with `prefers-color-scheme` support and zero theme flash.
- **Interactive Hero**: `tsParticles` constellation canvas, animated job title rotation, social links, resume actions, and a lazy-loaded Three.js (`@react-three/fiber`) geometric centerpiece with WebGL & `prefers-reduced-motion` fallbacks.
- **Centralized Configuration**: Update personal info, experience dates, job titles, skills, projects, articles, and coding profiles from `src/config/portfolio.js`.
- **Experience Timeline**: Detailed breakdown of enterprise work at **IAAXIN** (Super Admin Panel) and **Webnexs** (NexsHR).
- **Categorized Skills**: Grouped by Frontend, Backend, Databases, Authentication & Security, Tools & Technologies, and Programming Languages without arbitrary percentage bars.
- **Projects & Details Modal**: Filterable project cards (`All`, `Full Stack`, `Frontend`, `Backend`) with confidential enterprise project protection and a lazy-loaded architecture modal.
- **Articles & Coding Profiles**: Blog-style draft outlines ready for Medium/Dev.to/Hashnode/LinkedIn links, plus LeetCode, GitHub (with optional live public repo lookup), and HackerRank cards.
- **Downloadable Resume**: View in new tab and cross-device download from `public/resume.pdf`.
- **Contact Form**: Client-side validation, honeypot spam protection, cooldown guard, EmailJS support, and an Express/Nodemailer backend in `server/`.

---

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── resume.pdf            # Replace with your actual resume PDF
│   ├── robots.txt
│   └── sitemap.xml
├── server/                   # Optional Node.js + Express + Nodemailer API
│   ├── .env.example
│   ├── index.js
│   └── package.json
├── src/
│   ├── components/
│   │   ├── hero/             # Hero3DScene & HeroParticles (lazy-loaded)
│   │   ├── icons/            # Brand & tech stack SVG icons
│   │   ├── layout/           # Navbar & Footer
│   │   ├── projects/         # ProjectThumbnail & lazy-loaded ProjectModal
│   │   ├── sections/         # Hero, About, Experience, Skills, Projects, Articles, Profiles, Contact, CTA
│   │   └── ui/               # Reveal & SectionHeading
│   ├── config/
│   │   └── portfolio.js      # Centralized portfolio data & placeholders
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── hooks/
│   │   └── useReducedMotion.js
│   ├── utils/
│   │   └── resume.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

---

## Installation & Setup

### 1. Install Frontend Dependencies

```bash
npm install
```

### 2. Run Frontend Development Server

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

### 3. Configure Contact Delivery (Choose Option A or Option B)

#### Option A: Backend API (Node.js + Express + Nodemailer) — Recommended

Keeps SMTP credentials strictly on the server:

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` with your SMTP credentials (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`), then start the backend:

```bash
npm run dev
```

In development, Vite proxies `/api/*` requests to `http://localhost:5000`. In production, set `VITE_CONTACT_API_URL` in the root `.env` to your deployed backend endpoint.

#### Option B: EmailJS (Client-Side)

Copy `.env.example` to `.env` in the project root and populate:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Customization Guide

1. **Personal Details & Placeholders**: Edit `src/config/portfolio.js` to replace placeholder email, location, social URLs, employment dates, official job designations, and coding profile handles.
2. **GitHub Live Stats**: Set `githubUsername` inside `CODING_PROFILES` in `src/config/portfolio.js` to fetch live public repository and follower counts from the GitHub REST API.
3. **Resume PDF**: Replace `public/resume.pdf` with your actual PDF file (keep the filename `resume.pdf`, or update `PERSONAL_INFO.resume.fileUrl` in `src/config/portfolio.js`).
4. **SEO & Domain**: Update canonical, Open Graph URLs, `public/robots.txt`, and `public/sitemap.xml` with your production domain.

---

## Production Build & Scripts

```bash
npm run build     # Outputs optimized bundle to dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint checks
```

---

## Deployment

### Vercel

1. Push the repository to GitHub/GitLab.
2. Import the project in [Vercel](https://vercel.com/).
3. Framework preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`.
4. Add environment variables (`VITE_CONTACT_API_URL` or `VITE_EMAILJS_*`) in Project Settings if using EmailJS or an external contact backend.
5. Deploy.

### Netlify

1. Connect your repository in [Netlify](https://www.netlify.com/).
2. Build Command: `npm run build`, Publish Directory: `dist`.
3. Add environment variables under **Site configuration > Environment variables**.
4. Deploy.
