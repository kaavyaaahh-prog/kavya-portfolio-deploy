# Kavya M — Personal Developer Portfolio

A modern, responsive personal developer portfolio built with **React**, **TypeScript**, **Vite**, and **CSS / Tailwind CSS**, designed around a Midnight Navy, Electric Blue, and White palette with Dark Mode default and persistent Light Mode support.

## Features

- **Full-Screen Entry Welcome Screen:** Animated architectural grid and smooth transition into the main portfolio via **ENTER PORTFOLIO**.
- **Split-Screen Hero & Portrait Frame:** Clean rectangular portrait display referencing `public/images/kavya-profile.jpg` with an identifiable fallback and local photo preview option.
- **Sticky Navigation & Theme System:** Active section tracking via `IntersectionObserver`, smooth scrolling, responsive mobile drawer, and persistent Dark/Light mode toggle.
- **Interactive Education Timeline:** Expandable vertical timeline covering B.E. Computer and Communication Engineering (V.S.B. Engineering College, Karur) and Higher Secondary education.
- **Filterable & Searchable Project Showcase:** Category filtering (`All Projects`, `Web Development`, `AI & Data`, `Security`), keyword search, workflow architecture diagrams, and keyboard-accessible project detail modals.
- **Hackathon Spotlight, Achievements & Certifications:** Highlights **NIRAL Hackathon 2026**, competition achievements, verified certifications, coding profiles, and a validated contact form with one-click email copying.

## Project Structure

```text
├── public/
│   ├── favicon.svg                  # Custom K monogram favicon
│   └── images/
│       └── kavya-profile.jpg        # Place your portrait photograph here
├── src/
│   ├── components/
│   │   ├── IntroGate.tsx
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutEducationSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── HackathonAchievementsSection.tsx
│   │   ├── CertificationsSection.tsx
│   │   ├── CodingProfilesSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   └── NotFoundView.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
└── index.html
```

## Adding Your Portrait Photograph

Save your real portrait image at:

```text
public/images/kavya-profile.jpg
```

Once placed there, Vite automatically serves it at `/images/kavya-profile.jpg` in both development and production builds.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
