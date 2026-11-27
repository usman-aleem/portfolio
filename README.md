# Usman Aleem — Portfolio

Premium dark portfolio built with **React 18 + Vite + Tailwind CSS + Framer Motion + Lenis**.
Every section — and every small part of every section — lives in its own file.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

Deploy the `dist` folder (or the repo) on Vercel / Netlify / Firebase Hosting.

## Edit your content (no code needed)

Everything you'd want to change is in **`src/data/`**:

| File | What it controls |
| --- | --- |
| `profile.js` | Name, status badge, tagline, typed roles, **email**, **WhatsApp**, resume link |
| `social.js` | LinkedIn + GitHub links |
| `projects.js` | Your 4 projects (add more, add screenshots via `image`) |
| `skills.js` | Tech stack groups |
| `about.js` | About paragraphs + learning path |
| `services.js` | Services cards |
| `stats.js` | Animated counters under the hero |
| `education.js` | Education cards (add your university name) |
| `experience.js` | Jobs / internships — section appears automatically once you add one |
| `hero.js` | Code snippets typed in the hero panel |

**Project screenshots:** real screenshots of your live sites load automatically (via thum.io). For rock-solid
results, save your own PNG in `public/projects/` and set `image: "/projects/azu-wear.png"` in `projects.js` — it always wins.
If a screenshot can't load, an animated preview stays in its place.

**Profile photo:** put a square photo in `public/` and set `photo: "/usman.jpg"` in `profile.js`.

**Contact form:** sends through WhatsApp (and email once you add `email` in `profile.js`) — no backend needed.

**Resume button:** put your PDF in `public/` and set `resumeUrl: "/Usman_Aleem_Resume.pdf"`.

## Colour palette

Defined once in `tailwind.config.js`:

| Token | Hex | Use |
| --- | --- | --- |
| `ink-950` | `#05060C` | Page background |
| `brand-violet` | `#8B7CFF` | Primary |
| `brand-cyan` | `#22D3EE` | Secondary |
| `brand-mint` | `#34F5C5` | Success / code strings |
| `brand-gold` | `#FFC86B` | Accent highlights |
| `brand-rose` | `#FF7AA8` | Soft accent |
| `snow` / `mist` / `haze` | `#F5F7FF` / `#A3ACC4` / `#6B7390` | Text levels |

## Structure

```
src/
├── data/                 # all your content
├── hooks/                # useTypewriter, useScrollSpy, useLineReveal, useHideOnScroll
├── lib/                  # motion variants, icon maps
├── styles/               # base.css, components.css
└── components/
    ├── loader/           # Loader, LoaderRing, LoaderProgress
    ├── layout/           # Navbar, NavLinks, MobileMenu, Logo, SocialLinks, Footer,
    │                     # Background, ScrollProgress, CursorGlow, BackToTop, SmoothScroll
    ├── ui/               # Reveal, SectionHeading, SpotlightCard, Magnetic, Button,
    │                     # Counter, BrowserFrame, Tag
    └── sections/
        ├── hero/         # Hero, HeroCopy, HeroTitle, TypingRole, HeroActions,
        │                 # HeroVisual, HeroCodePanel, HeroCodeLine, FloatingChips,
        │                 # ParticleField, HeroStats, HeroStatusBadge
        ├── about/        # About, AboutText, LearningTimeline, TimelineItem
        ├── skills/       # Skills, SkillGroup, SkillChip, TechMarquee
        ├── projects/     # Projects, ProjectCard, ProjectPreview, ProjectMock, ProjectLinks
        ├── services/     # Services, ServiceCard
        ├── education/    # Education, EducationCard
        ├── experience/   # Experience, ExperienceCard
        └── contact/      # Contact, ContactCard, contactCards
```

## Sections (in order)

Hero (switchable Code / App flow / Deploy panels) → About (animated laptop + learning path) → Skills (+ marquee) →
**Featured Work** (big case-study cards with metrics) → Services → Experience* → Education → More Projects →
**Live GitHub** (real stats, language bar, latest repos, contribution graph) → Contact (Hire banner + message form + cards).
Press **Ctrl/⌘ + K** anywhere for the quick-jump command palette.
\* appears automatically once you add entries in `src/data/experience.js`.

**Featured vs. more projects:** set `featured: true` on a project in `projects.js` (with `metrics` and `features`)
to show it as a big case study; the rest appear in the "More Projects" grid.

## Animations included

Curtain-reveal intro loader · scroll progress bar · cursor-follow glow · drifting aurora
background · typewriter roles · 3D-tilt typed code panel · particle network · magnetic buttons ·
spotlight-on-hover cards · animated counters · drawing timeline line · infinite tech marquee ·
staggered scroll reveals · animated project previews · smooth (Lenis) scrolling.
All animations respect `prefers-reduced-motion`.
