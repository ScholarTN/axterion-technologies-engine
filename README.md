# Axterion — Corporate Website

Single-page corporate website for **Axterion** (Harare, Zimbabwe) —
_Engineering Intelligent Growth_.

Built with React + Vite. Styling is plain CSS (no Tailwind classes are used in
the Axterion components), and all content lives in simple JavaScript data files.

---

## 1. Install & run

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run preview  # preview the production build
```

Then open the URL printed in the terminal.

---

## 2. Project structure

```
src/
  App.jsx                 # the page — reorder/remove sections here
  components/             # small reusable pieces
    Navbar.jsx  Footer.jsx  Button.jsx  SectionTitle.jsx
    ServiceCard.jsx  IndustryCard.jsx  ProcessStep.jsx
    Logo.jsx  Icon.jsx  NetworkVisual.jsx  Reveal.jsx
  sections/               # one file per page section
    Hero.jsx  Pillars.jsx  About.jsx  VisionMission.jsx  Services.jsx
    AISection.jsx  WhyAxterion.jsx  Process.jsx  Industries.jsx
    FounderMessage.jsx  Roadmap.jsx  Values.jsx  CTA.jsx  Contact.jsx
  data/                   # ALL editable content
    site.js  services.js  industries.js  process.js  roadmap.js
  styles/
    variables.css         # colours, fonts, spacing
    global.css            # all layout and component styles
  routes/index.tsx        # page entry + SEO tags (title, description, og:)
public/
  assets/                 # put your images/logo here
```

---

## 3. Where to edit what

| I want to change...                                    | Edit this file |
| ------------------------------------------------------ | -------------- |
| Company name, tagline, email, location, website         | `src/data/site.js` (`company`) |
| Navigation links                                        | `src/data/site.js` (`navLinks`) |
| Social links                                            | `src/data/site.js` (`socials`) |
| Brand pillars, vision, mission, values, differentiators | `src/data/site.js` |
| Founder name, title and message                         | `src/data/site.js` (`company.founder`, `founderMessage`) |
| Services and their bullet lists                         | `src/data/services.js` |
| Industries                                              | `src/data/industries.js` |
| Process steps                                           | `src/data/process.js` |
| Road-ahead / future divisions                           | `src/data/roadmap.js` |
| Colours, fonts, spacing, radii                          | `src/styles/variables.css` |
| Layout and component styles                             | `src/styles/global.css` |
| Page title / meta description / Open Graph              | `src/routes/index.tsx` |

### Add a new service

Open `src/data/services.js`, copy an existing object, and change the fields:

```js
{
  id: "cloud-hosting",          // used as the anchor link (#cloud-hosting)
  number: "06",
  title: "Cloud & Hosting",
  description: "One or two sentences describing the service.",
  items: ["Point one", "Point two"],
  cta: "Explore Cloud & Hosting",
}
```

It appears automatically in the Services section, the footer, and the contact
form's "Service Needed" dropdown.

### Change navigation

Edit `navLinks` in `src/data/site.js`. Each `href` must match the `id` of a
section (the `id` is on the `<section>` element in each file in `src/sections/`).

### Change colours or fonts

Everything is defined once at the top of `src/styles/variables.css`:

```css
--navy: #0b1f3a;
--blue: #1166ff;
--font-heading: "Poppins", "Inter", system-ui, sans-serif;
```

The Google Fonts link lives in `src/routes/__root.tsx`.

### Replace images / the logo

There are no stock photos — the hero, AI and about visuals are SVGs drawn in
`src/components/NetworkVisual.jsx`.

The logo is a temporary SVG in `src/components/Logo.jsx`. To use the official
file, save it to `public/assets/axterion-logo.svg` and swap the `<svg>` for:

```jsx
<img className="logo__mark" src="/assets/axterion-logo.svg" alt="Axterion logo" />
```

---

## 4. Contact form

The form in `src/sections/Contact.jsx` validates on the client and does **not**
send email — no backend is connected. To connect one, replace the
`console.info(...)` line in `handleSubmit` with a request to your endpoint or
email service (e.g. Formspree, Resend, or your own API).

---

## 5. Deploy

Run `npm run build` and deploy the generated output with any modern host
(Lovable's Publish button, Netlify, Vercel, Cloudflare Pages).

---

## 6. Accessibility & motion

Semantic HTML, labelled form fields, visible focus states, a skip link and
keyboard-friendly navigation are built in. All animations are disabled
automatically for visitors with `prefers-reduced-motion: reduce`.
