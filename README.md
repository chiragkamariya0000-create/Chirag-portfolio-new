# DRIVE — Personal Automotive Developer Portfolio

A dark-luxury, motorsport-inspired personal developer portfolio built with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, **Lucide React**, and an interactive **HTML5 Canvas** 2D endless highway racing mini-game.

Built for **Chirag Kamariya** (Software Developer · B.Tech CSE — Cyber Security, AITR Indore).

---

## Features

- **Showroom Hero (`#home`):** Full-screen automotive photography backdrop (`#090909` / `#E63946` visual identity), crisp typography, factual academic/project telemetry strip, and direct **Explore Portfolio** & **Enter Garage** actions.
- **Driver Profile (`#about`):** Editorial portrait layout, engineering biography, strengths, and career focus.
- **Education & Separate Semester Results (`#education`):** B.Tech CSE (Cyber Security) academic overview (`6.97` CGPA) plus interactive **Semester I–IV** cards. Clicking any semester opens its dedicated subject-wise marksheet modal separately (codes, subject names, theory/practical types, credits, grades, SGPA) without exposing sensitive identifiers.
- **Technical Skills (`#skills`):** Cleanly categorized capabilities across Languages & CS Fundamentals, Frontend & Mobile, Backend & Real-Time APIs, and Developer Tools.
- **Featured Project (`#projects`):** Detailed breakdown of **RapidResQ** (*Frontend Developer (Lead)*) with architecture highlights, contribution summary, tech stack tags, GitHub repository, and live demo link.
- **Dedicated Resume (`#resume` & `/resume`):** Separate Resume section with an instant **Quick Preview Modal** and a dedicated **`/resume`** printable page (`Print / Save as PDF`) that opens directly without exposing unrelated files.
- **Achievements (`#achievements`):** Fortinet NSE 1 & NSE 2, NPTEL Python & OOP certifications, departmental technical competitions, and State/District-level Cricket.
- **The Garage — Night Highway Run (`#garage`):** Playable 2D 4-lane highway racing game rendered on HTML5 Canvas with:
  - Keyboard controls (`A`/`D` or `←`/`→` steer, `W`/`S` or `↑`/`↓` throttle/brake, `P`/`Space` pause, `R` restart)
  - Mobile touch steering deck (`Steer Left`, `Steer Right`, `Brake`, `Throttle`) and canvas swipe support
  - Progressive speed and traffic difficulty scaling
  - Overtake bonus scoring, collision detection, and `localStorage` high-score persistence
- **Contact (`#contact`):** One-click email copy, GitHub, LinkedIn, direct Resume link, and Indore location.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React + inline SVG social icons
- **Mini-Game Engine:** HTML5 `<canvas>` + `requestAnimationFrame`

---

## Project Structure

```text
├── public/
│   └── images/
│       ├── chirag-portrait.jpg      # Driver dashboard profile portrait
│       ├── cockpit-interior.jpg     # Cockpit section interior photography
│       ├── garage-coupe.jpg         # Garage section backdrop
│       └── hero-showroom.jpg        # Hero showroom photography
├── src/
│   ├── app/
│   │   ├── globals.css              # Design tokens, tail-light bar, telemetry grid
│   │   ├── layout.tsx               # Root layout & metadata
│   │   ├── page.tsx                 # Main portfolio assembly with MotionConfig
│   │   └── resume/
│   │       └── page.tsx             # Dedicated printable /resume route
│   ├── components/
│   │   ├── AboutSection.tsx         # Interior cockpit mode switcher
│   │   ├── AchievementsSection.tsx  # Podium & lap records list
│   │   ├── CarNavigator.tsx         # Floating Car-Part Journey dock & SVG silhouette
│   │   ├── ContactSection.tsx       # Tail-light horizon & contact links
│   │   ├── EducationSection.tsx     # SGPA curve & individual Semester Result modals
│   │   ├── Footer.tsx
│   │   ├── GarageGameSection.tsx    # 2D HTML5 Canvas endless highway racer
│   │   ├── HeroSection.tsx          # Parallax showroom hero + corner Driver ID
│   │   ├── MotionPrimitives.tsx     # Reusable Framer Motion scroll/telemetry primitives
│   │   ├── Navbar.tsx
│   │   ├── ProjectsSection.tsx      # RapidResQ track prototype showcase
│   │   ├── ResumeSection.tsx        # Dedicated Resume section & preview modal
│   │   └── SkillsSection.tsx        # Interactive GT Coupe Chassis Blueprint
│   └── data/
│       └── portfolio.ts             # Centralized portfolio content (easy to edit)
├── next.config.ts
├── package.json
└── tsconfig.json
```

> **Tip for Updating Content:** All personal details, semester results, skills, projects, certifications, and links live in [`src/data/portfolio.ts`](src/data/portfolio.ts). Edit that file to add new semesters, projects, or skills without touching UI components.

---

## Installation & Local Development

1. **Clone or open the project directory:**
   ```bash
   cd Chirag-Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Verify lint and production build:**
   ```bash
   npm run lint
   npm run build
   npm run start
   ```

---

## Uploading to GitHub

1. Create a new empty repository on GitHub (for example, `drive-portfolio`).
2. Inside the `Chirag-Portfolio` folder, check git status and commit your files:
   ```bash
   git status
   git add .
   git commit -m "Build DRIVE automotive developer portfolio"
   ```
3. Connect your GitHub remote and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/chiragkamariya0000-create/<your-repo-name>.git
   git push -u origin main
   ```

---

## Deploying to Render

This repository includes a [`render.yaml`](render.yaml) Blueprint for one-click Render deployment:

1. Push your repository to GitHub (steps above).
2. Log in at [dashboard.render.com](https://dashboard.render.com).
3. Click **New + → Web Service** (or **Blueprint** to auto-read `render.yaml`) and connect your GitHub repository.
4. Configure (or verify from `render.yaml`):
   - **Runtime:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm run start`
5. Click **Create Web Service** — Render will build and publish your live URL (e.g., `https://drive-chirag-portfolio.onrender.com`).

---

## Deploying to Vercel

### Option A: Vercel Dashboard (Recommended)
1. Push your repository to GitHub (steps above).
2. Log in at [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository.
4. Keep the default **Next.js** framework preset (Build Command: `npm run build`, Output Directory: `.next`). No environment variables are required.
5. Click **Deploy**. Your live portfolio URL will be generated automatically, and future pushes to `main` will auto-deploy.

### Option B: Vercel CLI
```bash
npm install -g vercel
vercel
vercel --prod
```
