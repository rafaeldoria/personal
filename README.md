# Personal site

Personal site and portfolio of Rafael Dória. Next.js (App Router), TypeScript and Tailwind CSS. Every page is static: there is no backend or database.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The first run downloads the Google Fonts, so it needs internet access.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm run build` | Production build, with type checking |
| `npm start` | Serve the production build |

## Edit the content

All content is in `src/content`:

| File | Content |
| --- | --- |
| `site.ts` | Name, title, links, navigation, home and about texts |
| `experience.ts` | Companies, roles and technologies |
| `skills.ts` | Skills by category, and where each one was used |
| `projects.ts` | Projects, architecture and links |
| `education.ts` | Education, certifications, latest learning achievement and languages |
| `ui.ts` | Headings, labels and buttons |

Every text has an English and a Portuguese version side by side: `{ en: "...", pt: "..." }`. The build fails if one is missing. Names that do not change, such as "PHP", are plain strings.

- A skill without `contexts` shows without a marker. Add `contexts` once you confirm where it was used.
- `latestLearning.description` shows a placeholder while it is empty.
- The portrait is `src/assets/rafael-doria.jpg`.
- Colors, fonts and animations are in `src/app/globals.css`.

## Languages

English is the default and has no prefix (`/about`). Portuguese uses `/pt` (`/pt/about`).

The EN/PT switch saves the choice in the `lang` cookie for a year. When the cookie is `pt`, the redirects in `next.config.ts` send unprefixed paths to `/pt`. The browser language is not used.

The language list and the path helpers are in `src/i18n/config.ts`. Server Components read the current language with `getI18n()`, from `src/i18n/server.ts`. Links written in the content have no prefix: the components add it.

## Add a page for a project

Each project has a unique `slug`. Create `src/app/[lang]/projects/[slug]/page.tsx`, generate the routes from `projects` with `generateStaticParams`, and add the technical details to `src/content/projects.ts`.

## Site URL

Canonical links, the sitemap and social images use `NEXT_PUBLIC_SITE_URL`, then the Vercel production domain, then `http://localhost:3000`. Set `NEXT_PUBLIC_SITE_URL` when the site has its own domain.

## Credits

The visual identity is inspired by the Aurora look of [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) by Once UI, licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). This site has its own implementation and does not include code or assets from that project.
