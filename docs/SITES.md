# The audience websites

Built 25 October 2026 on the owner's instruction: "two separate websites targeting two different audiences, clients.aiuxaleem and job.aiuxaleem, with one admin to manage both; keep content only relevant to the respective page, remove unrelated content and pages, add new as per your suggestion."

## The three websites

| Website | Address today | Planned address | For | Pages |
| --- | --- | --- | --- | --- |
| Main portfolio (version 1) | aiuxaleem-portfolio-app.vercel.app | aiuxaleem.com | everyone | everything |
| Hiring teams | aiuxaleem-job.vercel.app | job.aiuxaleem.com | recruiters, hiring managers | Home, Case Studies, Projects, Experience, Resume, Contact |
| Clients | aiuxaleem-clients.vercel.app | clients.aiuxaleem.com | founders and product teams | Services (Home), Case Studies, Projects, UX Glossary, AI Tools, About, Contact |

What each website leaves out:

- **Hiring teams:** no services, no client offer, no resources directories, no videos or LinkedIn posts. The call is about a role; the contact form's subject is set to a role.
- **Clients:** no resume, no job search ("Open to roles", relocation), no career timeline. The call is a scoping call; the contact form's subject is set to a project.

Each website links to the other once (a band on the hiring Home, the "Hiring instead?" line under the buttons on the clients Home, and the footer's Elsewhere column) and to the full portfolio.

## How it is built

One repository, one build, one Vercel project, one admin.

- **Pages:** `src/pages/job/` and `src/pages/clients/`. Where a page is the same as the main site's (a case study, a project, the UX Glossary) the website's file renders the main site's page as a component, so there is one source for it. The list pages, Experience, Resume, About and AI Tools have first screens of their own; their lists are in `src/components/sites/` (copies of the main site's list bodies, so the main site stays as it is during the A/B test).
- **The two Homes are landing pages** (owner request, 18 November 2026, L-83: "a modern, awwwards-worthy winning landing page … GSAP and/or Three.js … mobile-friendly"; the owner chose a hand-written WebGL shader over Three.js, the brand kept with a new layout, and a review before it goes live). `src/pages/job/index.astro` and `src/pages/clients/index.astro` are built from `src/components/landing/`: a full-screen hero (`landing-hero.astro`: the headline in the oversized `--text-fluid-hero`, its words rising one by one, the lead and buttons beside the facts or the index of the services) over the field (`src/components/islands/landing.ts`: two lights for the person and the agent, a ribbon for the handoff, a lattice around the agent; live only with motion on, one still frame under reduced motion, the CSS picture for the checks and without JavaScript; the light under every text box is held to `--lp-floor`), the statement (`landing-statement.astro`), a band of large words that slides with the scroll (`landing-band.astro`), numbered sections (`landing-section.astro`, the head held beside the content with `split`), wide case cards that stack on the scroll (`landing-work.astro`), figures that count once, each from its case study (`landing-figures.astro`, figures in `src/lib/landing.ts`), numbered rows (`landing-rows.astro`), the process on a track (`landing-steps.astro`) and the questions (`landing-faq.astro`). The client Home reads the offer, the process and the questions from the Services snapshot as data (`src/lib/services-content.ts`), so it and `/services` say the same thing. `scripts/motion/check.mjs` section 8 tests the motion; `scripts/quality/check-landing-field.mjs` (quality step 3e) measures the hero's text over the live field and the CSS picture.
- **First screens:** every page except Contact opens the same way (the two Homes excepted since L-83) (owner request, 25 October 2026: "keep the consistency in hero section for job and clients, create stack design inspired from my main portfolio website"). `src/components/sites/site-hero.astro` holds the words (overline, title, lead, one filled and one outlined button, and an optional line under them), and its `art` slot holds `src/components/sites/hero-stack.astro`: the main site's Home deck made general, three ink cards of the page's own content with arrows and a counter (behaviour in `src/components/islands/hero-stack.ts`). Each card is one link and shows a cover, the portrait, or a sheet of up to four real points. The cards are built in `src/lib/site-stacks.ts`: featured case studies (hiring Home), the case studies after the newest, projects, one card per company (Experience), the resume, expertise and certifications (Resume), the three services with what each delivers, read from the design's snapshot (clients Home), the fullest UX Glossary categories (the main `/resources` page takes the stack in its `art` slot, which the main site does not use), the AI tool categories that hold the tools I use, and the portrait, principles and expertise (About). Contact keeps the form beside the words; on phones the form comes straight after the call to action (`formFirst` on the contact block). The stack is on `/_states` with the stress content, and `scripts/motion/check.mjs` checks that it swaps on an inner page of each website (Experience, About).
- **The website switch** (owner request, 25 October 2026; folded into the header on 14 December 2026, L-131): every public page of all three websites names "Full portfolio · For hiring managers · For clients", the current one marked (`src/components/layout/site-picker.astro`, Arabic labels on the Arabic pages). From 600 px of header it sits in the header's floating island beside the logo, the current website's name after a small North Star mark, and opens a card of the three (one line on what each holds), by click, tap, hover or the Down arrow, as the header's other groups do; below 600 px it is the first row of the phone menu, three short names in a segmented row. Until L-131 it was a thin strip above the header that slid away on the first scroll. The header's button is "Let's talk" on every website, to that website's contact form; on the Arabic Home it goes to the contact section of that page, which has no contact page of its own. `node scripts/quality/check-sites.mjs` tests it.
- **Header and footer:** `src/lib/sites.ts` holds each website's menu, footer columns, call to action and addresses. The header, footer and page head read the page's path (`/job/...`, `/clients/...`) and take that website's settings: its menu, its audience label beside the brand, no language switch (English only), its own canonical address.
- **Addresses:** `vercel.json` routes by host name. On the website's own host, its pages are served from its folder (`/experience` is `/job/experience`), its sitemap and robots file from its folder, and any other path goes to the main site. On the main host, `/job/...` and `/clients/...` redirect to the website's own host.
- **Search engines:** each website has its own sitemap and robots file on its own host (`src/pages/<site>/sitemap.xml.ts`, `robots.txt.ts`); the main sitemap leaves both out. Canonical addresses, share previews, robots files and sitemaps use the planned subdomains only on a build made for the domain (`SITE_URL` unset or `https://aiuxaleem.com`); any other build, such as Vercel's today, uses the `vercel.app` addresses that answer (L-108).
- **Content:** shared. Projects, case studies, certifications, the profile and the directories are the same files for every website, so anything published from the admin appears wherever it belongs, on every website, with one publish.
- **Visits:** counted under the website's prefix (`/job/experience`), so the admin dashboard tells the websites apart ("Website for hiring teams", "Website for clients").

## Connecting the domain (owner)

`aiuxaleem.com` does not answer at the moment: on 1 December 2026 Google's public resolver (8.8.8.8) answered "Non-existent domain", so it is not registered. To move the websites onto it:

0. Register `aiuxaleem.com` at a registrar of your choice (the owner's purchase).
1. Add `aiuxaleem.com`, `job.aiuxaleem.com` and `clients.aiuxaleem.com` to the Vercel project `aiuxaleem-portfolio-app` (Settings, Domains).
2. At the domain's registrar, create the DNS records Vercel shows (a CNAME to `cname.vercel-dns.com` for each subdomain).
3. In the Vercel project's environment variables, set `SITE_URL` to `https://aiuxaleem.com` (it is the `vercel.app` address today). The next build then names the domain and both subdomains in canonical links, sitemaps and share previews.
4. In `src/lib/sites.ts`, set `MAIN_LIVE`, `JOB_LIVE` and `CLIENTS_LIVE` to the new addresses, and in `vercel.json` change the main-site address in the redirects. One commit.
5. Add each of the three addresses to Google Search Console and Bing Webmaster Tools and submit its sitemap (`/sitemap-index.xml` on the main site, `/sitemap.xml` on each audience site).

The host rules in `vercel.json` already accept both the `vercel.app` addresses and the planned subdomains.

## Checks

- `npm run quality` checks every page of both websites (the quality build lists them).
- `node scripts/quality/check-seo.mjs` (after `npm run build`) checks that each website's pages are in its own sitemap, not in the main one, and that their canonical addresses are on their own host.
- `node scripts/quality/check-sites.mjs` (a production build) or `--live` (the three live websites) checks the bar of websites and the header's "Let's talk" on all three, at a laptop and a phone width: three links, the current one marked, 44px targets, the bar out of view after a scroll and back when a link in it has focus; with `--live`, that `/v2` leads Home.
