# NOVARISE — Rise Beyond Code

Full-Stack Developer &amp; Web Agency portfolio built around a dark cyber/neon developer workspace aesthetic, with the supplied `NOVARISE1111.jpeg` hero workspace image featured in a 3D floating glassmorphic showcase.

## Preview locally

Open `index.html` directly in a browser, or serve the folder:

```powershell
python -m http.server 8080
```

Then visit <http://localhost:8080/>.

## What's included

- **Sticky glassmorphic navigation** — orbital logo, section links, glowing "Let's Talk" CTA, live availability indicator, theme toggle, mobile drawer.
- **Hero** — floating badge, conversion-focused headline with gradient "Rise", dual CTAs, social proof, 3D tilt-responsive neon workspace showcase with HUD, ambient glow and floating metric chips.
- **Metrics bar** — animated count-up stats (50+ projects, 99.8% uptime &amp; speed, 100% custom architecture, 4x conversion boost).
- **Services** — 4 glowing cards with custom SVG illustrations, tech badges, and "Learn More" links.
- **Tech stack** — infinite horizontal marquee (React, Next.js, TypeScript, Tailwind CSS, Node.js, Python, PostgreSQL, AWS, Vercel, Docker).
- **Selected works** — filterable grid (All / Web Apps / UI-UX / E-Commerce) with custom UI previews, hover zoom, result badges and case-study links.
- **How We Rise** — 4-step visual timeline from discovery to launch.
- **Testimonials** — interactive card slider with arrows, dots, avatars, company logos and concrete business results.
- **Contact / estimation form** — glassmorphic card, validation, success state, direct email, discovery call, 12-hour response guarantee.
- **Footer** — branding, navigation, tech badges, social icons, copyright.

## Files

```
novarise/
  index.html
  README.md
  assets/
    css/fonts.css           # self-hosted variable fonts (Inter, Space Grotesk, JetBrains Mono)
    css/novarise.css        # design system, layout, animations, responsive & reduced-motion
    js/novarise.js          # tilt, reveals, counters, filters, slider, validation, theme
    fonts/*.woff2           # local latin-subset font files
    img/novarise-hero.jpeg  # supplied NOVARISE1111.jpeg hero workspace visual
    img/favicon.svg
```

## Implementation note

This environment has no Node.js/npm runtime, so the site is delivered as a fully self-contained, dependency-free static build (no CDN requests, works offline) with a Tailwind-compatible design-token system and Framer-Motion-style interactions (3D tilt, parallax glow, scroll reveals, spring hover states, card slider). All motion respects `prefers-reduced-motion`.

To port into a Next.js App Router project with Tailwind CSS and Framer Motion: move the section markup into `app/page.tsx` components, map the CSS custom properties into `tailwind.config.ts`, swap `[data-reveal]` and the tilt/slider logic for `framer-motion` `motion.*` elements with `whileInView` and `useMotionValue`/`useTransform`, and keep `assets/css/novarise.css` for bespoke effects. The contact form currently shows a client-side confirmation; wire it to a server action or API route for real lead delivery.
