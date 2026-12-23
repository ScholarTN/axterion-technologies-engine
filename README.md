# Axterion website

The corporate website of **Axterion** (Harare, Zimbabwe), _Engineering Intelligent Growth_.

Built with React, TanStack Start (server-rendered, file-based routing) and Vite, and deployed
to Vercel. Styling is plain CSS driven by design tokens.

## Run it

```bash
npm install
npm run dev        # development server
npm run build      # production build, written to .vercel/output
npm run lint
npm run typecheck
```

`npm run preview` does not support the Vercel build preset. Use `npm run dev` locally and a
Vercel preview deployment to check a production build.

The project uses npm. If you change dependencies, also run `bun install --lockfile-only` so that
`bun.lock` stays in step with `package-lock.json`.

## Structure

```
src/
  routes/       one file per URL: metadata, structured data, and the view it renders
  views/        page content and composition
  components/   shared pieces (header, footer, sections, lists, contact form)
  data/         editable content
  styles/       fonts.css, variables.css (design tokens), global.css
  lib/          SEO helper and server error handling
public/         fonts, images, icons, social preview image, robots.txt
docs/           internal notes, not published
```

| Page             | Route               | View                          |
| ---------------- | ------------------- | ----------------------------- |
| Home             | `/`                 | `src/views/Home.jsx`          |
| Services         | `/services`         | `src/views/Services.jsx`      |
| Service detail   | `/services/<id>`    | `src/views/ServiceDetail.jsx` |
| Work             | `/work`             | `src/views/Work.jsx`          |
| About            | `/about`            | `src/views/About.jsx`         |
| Contact          | `/contact`          | `src/views/Contact.jsx`       |
| Contact endpoint | `POST /api/contact` | `src/routes/api.contact.ts`   |
| Sitemap          | `/sitemap.xml`      | `src/routes/sitemap[.]xml.ts` |

Links to sections of the earlier single-page site (for example `/#contact`) are redirected in
`src/routes/index.tsx`.

## Graphics

- `src/lib/tower.js` draws the Axterion mark as a 3D structure in WebGL, without a library. It is
  loaded after the page is interactive, pauses off screen, and shows a still frame to visitors who
  prefer reduced motion. `Tower.jsx` falls back to the flat mark where WebGL is unavailable.
- `ProcessBuild.jsx` ties the same structure to scrolling, one build stage per process step.
- `ServiceVisual.jsx` and `ProjectCover.jsx` hold the service diagrams and project covers. Their
  movement is CSS, in `src/styles/visuals.css`. The diagrams are illustrative, not client data.

## Edit content

| To change                                                      | Edit                       |
| -------------------------------------------------------------- | -------------------------- |
| Contact details, navigation, social links, process, leadership | `src/data/site.js`         |
| Services                                                       | `src/data/services.js`     |
| Sectors                                                        | `src/data/industries.js`   |
| Projects                                                       | `src/data/projects.js`     |
| Colours, type sizes, spacing, motion                           | `src/styles/variables.css` |

- **Add a service:** copy an entry in `services.js` and give it a new `id`. Its page, navigation
  links, sitemap entry and contact-form option follow automatically.
- **Link a project:** set its `url` in `projects.js`.
- **Add a project screenshot:** save `name-800.webp`, `name-1600.webp` and `name-2400.webp` (16:10) in
  `public/images/work`, then set `image` on the project. Without one, its drawn `cover` is shown.
- **Add a case study:** give a project an `id` and a `study`. Its page at `/work/<id>` and its sitemap
  entry follow automatically.
- **Add a leadership portrait:** save `name-480.webp`, `name-900.webp` and `name-480.jpg` (4:5) in
  `public/images`, then set `portrait: "/images/name"` in `site.js`.
- **Change the domain:** update `websiteUrl` in `site.js` and the sitemap line in
  `public/robots.txt`.
- **Testimonials:** publish only wording the contributor has approved. See
  `docs/pending-testimonials.md`.

## Preview on GitHub Pages

Every push to `main` publishes a preview through `.github/workflows/pages.yml`. Turn it on once, under
**Settings > Pages > Source: GitHub Actions**.

`npm run build:pages` writes the same files to `dist/client`; set `PAGES_BASE` to the path the site is
served from. GitHub Pages has no server, so in the preview the contact form opens the visitor's email
app, the security headers are not sent, and search engines are asked not to index it. Production needs
a host that runs the server build.

## Contact form

The form posts to `/api/contact`, which sends the enquiry through [Resend](https://resend.com).
Set these in the hosting provider's environment settings and never commit real values:

| Variable            | Purpose                                       |
| ------------------- | --------------------------------------------- |
| `RESEND_API_KEY`    | Resend API key                                |
| `RESEND_FROM_EMAIL` | Sender address on a domain verified in Resend |

Without them the form tells the visitor to use email instead.
