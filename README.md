# Sham Sundar Ramasamy — Portfolio

A responsive, dark-first Angular portfolio for a full-stack software developer. Built with standalone Angular components, TypeScript, HTML and CSS.

## Requirements

- Node.js 22 or a version supported by your installed Angular CLI
- npm

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Production build

```bash
npm run build
```

The production output is generated in `dist/sham-portfolio/browser/`.

## Before publishing

1. Replace `public/assets/documents/resume.pdf` with your latest approved resume whenever it changes.
2. Replace the initials-based hero illustration with a professional portrait if you want a photo-led introduction. The current design deliberately uses a typographic avatar so it works without a photo.
3. Verify the LinkedIn, GitHub, email and WhatsApp details in `src/app/pages/home/home.component.html`.
4. The contact form uses a `mailto:` handoff. It does not submit to a server or store personal information. Connect a trusted backend/email provider if you need in-site submissions.
5. Add verified live project URLs only when they are public and safe to share. Current project cards are descriptive portfolio showcases, not fabricated live links.

## Architecture

- `src/app/pages/home`: portfolio sections and interactions.
- `src/app/pages/not-found`: custom 404 route.
- `src/app/shared/navbar`: responsive navigation and theme toggle.
- `src/app/shared/footer`: reusable footer.
- `src/app/core/services/theme.service.ts`: persistent light/dark preference.
- `src/app/app.routes.ts`: Angular routes.
- `public/assets`: images, icons and resume PDF.

## Notes

- Uses Angular's built-in template control flow (`@for`).
- Uses IntersectionObserver for section reveal effects.
- Respects `prefers-reduced-motion`.
- No React, Vue, external API or fake contact submission is used.


## Fintech + e-commerce hero image

The hero illustration is included at `public/assets/images/developer-fintech-hero.png`. The home page references it using `/assets/images/developer-fintech-hero.png`. The Angular build configuration copies the `public` directory to the application root, so no additional asset configuration is required.

## Dependency note

This project uses Angular 22 and TypeScript `~6.0.0` to satisfy the Angular 22.3 build peer dependency. If you already have an older `node_modules` directory, run `npm install` after extracting the project.
