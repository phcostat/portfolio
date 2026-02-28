# Pedro Henrique Costa Teixeira – Portfolio

Personal website built with Next.js (App Router) to showcase my journey as a Systems Development Technician from CEFET-MG, Campus Timóteo. The interface switches between two personalities:
- **Light mode**: clean, résumé-like, focused on clarity and data.
- **Dark mode**: coder/gamer aesthetics with neon HUDs, holographic cards, particles, and geometric LED sweeps.

## ✨ Highlights

- Dual hero with signature “Pedro Henrique / PH”, holographic portrait card, and live metrics.
- Animated background featuring drifting polygons, network grids, and LED beams.
- Multi-page navigation (`/`, `/sobre`, `/projetos`) with sticky glass navigation and theme persistence.
- Project lab powered by the GitHub API; each tile reveals a hover overlay with cover art + repository description.
- Dedicated spotlight for **“Meu principal projeto de 2025 – Cefoods”**, describing how the platform helped me secure my systems development internship.
- Interaction-rich contact section linking email, LinkedIn, and GitHub.

## 📂 Structure

```
app/
 ├─ layout.tsx        // Global shell, theme toggle, animated background
 ├─ page.tsx          // Landing hero, highlights, CTA + contact
 ├─ sobre/page.tsx    // Biography, pillars, timeline, tools
 └─ projetos/page.tsx // GitHub lab + Cefoods spotlight
app/components/
 └─ ThemeToggle.tsx   // Client-side theme switcher
app/globals.css       // Design tokens, animations, glass + neon styles
```

## 🚀 Getting started

```bash
npm install
npm run dev
# visit http://localhost:3000
```

## 🔧 Scripts

- `npm run lint` – ESLint.
- `npm run build && npm start` – production build and serve.

## 🌐 Deploy

Optimized for Vercel, but any Next.js 14+ environment with the App Router works.

## 📬 Contact

- LinkedIn: [pedro-teixeira-12852a2b9](https://www.linkedin.com/in/pedro-teixeira-12852a2b9)
- GitHub: [@phcostat](https://github.com/phcostat)
- Email: [peh.costa11@gmail.com](mailto:peh.costa11@gmail.com)

---
Open to feedback and contributions!
