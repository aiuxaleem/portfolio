# Content guide

How to add and change content on aiuxaleem.com. Written for you as the designer and owner: no code is needed for any of this.

There are two ways to edit, and they change the same files:

- **The editor**, in the browser. Best for most edits.
- **The files**, in `src/content/`. Best when you want to paste a lot of text or work offline.

## Start the editor

1. Open a terminal in the project folder and run `npm run dev`.
2. Open `http://localhost:4321/keystatic` in your browser. It opens the editor.
3. Pick a collection on the left, open an entry or press **Create**, edit, and press **Save**.

Saving writes a file in `src/content/`. The site at `http://localhost:4321` updates at once, so you can check the page before you publish.

The editor runs on your own computer only. It is not on the live site. Publishing is covered in `docs/DEPLOYMENT.md`.

## Two switches on every entry

- **Draft:** the entry is never published. Use it while you are writing.
- **Stress fixture:** test content with very long titles and missing fields. Never published. Leave it off for real content.

## Rules that the build enforces

- **Every image needs alt text.** Describe the image for someone who cannot see it. The build stops if it is empty.
- **No placeholders on a public page.** If a published entry still contains `[VERIFY]` or `[METRIC: ...]`, `npm run quality` fails and names the page. Keep an entry as a draft until its facts are confirmed.
- **Numbers need a source.** A case study metric is shown as a figure only when its **Verified** box is ticked. Fill in **Source** (how and when it was measured) first.
- **Titles in sentence case, and the kind only once.** Write "How I build one LinkedIn infographic a day", not "How I Build One LinkedIn Infographic a Day". An entry's SEO title is the title alone: the page adds "· Case study", "· Project" or "· Blog" itself, and `npm run quality` fails a title that names its kind twice.
- **A testimonial needs permission.** It cannot be published until the permission box is ticked.

## Add a blog post

In the editor: **Blog posts → Create**.

In the admin area (`/admin` on the live site, **Blog posts → New post**) the text box of a new post starts with a suggested layout: an opening, then The problem, What I did, What happened, What I would do differently and Try it yourself. Each part holds a note in square brackets that begins `[WRITE:` and says what belongs there. Replace each note with your own words and delete any part you do not need. A post cannot be published while a note is left, while its text has a mistake the site cannot build, or while it names a picture that is not in the repository; the editor says which.

| Field | What to write |
| --- | --- |
| Title | The headline. The page address comes from it (`/blog/your-title`). |
| Subtitle | One line under the headline. Optional. |
| Excerpt | One or two sentences. Shown on cards, in the feed and in search results. Required. |
| Category | One or two words, for example "Design systems". Optional. |
| Published / Updated | Dates. Leave Published empty if you do not know it; nothing is invented. |
| Cover | Image and alt text. Optional: a post without one gets a typographic cover. |
| Tags | Topics. Each tag gets its own page at `/blog/tag/...`. |
| Canonical URL, Originally published elsewhere | Only for a post you first published on another site (see "Republish a LinkedIn article" below). |
| Body | The post itself. |

In the body, type `/` on an empty line to insert a block. The list shows 18 blocks at a time, so keep typing to narrow it: `/you` brings up the YouTube block, which is otherwise below the fold of the list.

- **Heading 2, Heading 3:** use them in order. The page title is the only Heading 1.
- **Image**, or **Image with caption**.
- **Gallery:** two or more images in equal tiles.
- **Callout:** a note or a warning.
- **Blockquote, Code block, Table:** code and tables scroll sideways inside their own box on a phone.
- **YouTube video, LinkedIn post, LinkedIn article:** see "Embeds" below.

By file: create `src/content/posts/your-title.mdx`. The top of the file holds the fields; the text below it is the body.

```mdx
---
title: Your title
excerpt: One or two sentences.
published: 2026-11-02
tags: [Design systems]
cover:
  src: ../../assets/posts/your-cover.jpg
  alt: What the image shows
---

The first paragraph.

## A heading

<Callout title="Note">
Text of the note.
</Callout>
```

## Add a case study

In the editor: **Case studies → Create**. Every section is optional. The page shows only the sections you fill in, and the table of contents lists exactly those.

- **Subtitle:** the outcome in one sentence. What changed, not what was made.
- **Meta:** role, company (or tick "Show the company as Confidential"), timeline, team, platform, tools.
- **NDA notice:** tick it to show the notice at the top.
- **In short:** three to five lines for a reader with thirty seconds.
- **My part** (optional, shown after In short): what you owned (the decision, the roadmap, the outcome), who you worked with, and what you said no to. A hiring manager reads the level of the work here before the detail. Write only what is true; the section stays hidden until something is filled.
- **Problem and context, Research, Process, AI section, Key decisions, Outcomes, Reflection:** fill in what applies.
- **Before and after comparison:** two images of the same screen. Visitors compare them with a slider or two buttons.
- **Outcomes → Metrics:** up to four. Each has a value, a label, a source, and a Verified box. Unverified metrics are not shown as figures.
- **Download** (optional): a file a reader can take away, such as a PDF. Give the button's words and the file's address under `public/`, for example `/downloads/portfolio-rebuild-history.pdf`. The button sits under the subtitle, and the page reads the file's kind and size from the file itself. A file that is not there leaves the button out.
- **Featured on the home page:** tick it to show the case study in the home page's "Featured case studies" section.
- **Order:** lower numbers come first.

By file: `src/content/case-studies/your-title.mdx`. Copy `colaberry-design-system.mdx` as a starting point.

## Add a project

In the editor: **Projects → Create**.

- **Status:** In progress, Shipped or Concept. Projects marked In progress appear in the home page's "Current projects" section.
- **Summary:** up to 220 characters. Shown on the card.
- **Links:** live site and repository. Each becomes a button.
- **Related case study:** the last part of the case study's address, for example `colaberry-design-system`.
- **Download** (optional): a file a reader can take away, as on a case study. The button sits with the project's links.
- **Gallery:** images with alt text and optional captions.

By file: `src/content/projects/your-title.mdx`.

### The portfolio's change history as a PDF

The project and the case study about this site (`portfolio-rebuild`) offer its change history as a PDF, `public/downloads/portfolio-rebuild-history.pdf` (31 December 2026, L-150). The file is printed from the history page, the one published as the artifact "Portfolio rebuild history", with the same words and pictures. Its files (`index.html` and `img/`) are read from `reports/site-history/`, a folder that is not in the repository: on another machine, save the artifact's files there first. When that page changes, print it again and commit the new file:

```
node scripts/content/print-history.mjs
```

It writes an A4 PDF with the site's own fonts, tagged, with bookmarks from the headings and page numbers, and without the page's buttons. It fails if a picture or a font is missing, so a half-printed file is never written. The size beside the Download button updates by itself at the next build.

## Add an update to a project

Open the project in the editor, find **Updates log**, press **Add**, and fill in the date, a title and a short note. Save. The project page lists updates newest first.

By file: add an item under `updates:` in the project's file.

```yaml
updates:
  - date: 2026-11-02
    title: Dark theme shipped
    body: All components now have a dark variant.
```

## Add a YouTube video

In the editor: **YouTube videos → Create**.

- **YouTube id:** the 11 characters after `v=` in the video's address. For `https://www.youtube.com/watch?v=AbCdEfGhIjK` the id is `AbCdEfGhIjK`.
- **Published, Duration, Description, Tags:** all optional, but a video needs a description and a date to get search markup.
- **Poster:** optional. Without one the video shows a typographic cover.

The video appears on `/videos`, and the newest one on the home page. Nothing loads from YouTube until a visitor presses play.

By file: `src/content/videos/your-title.yaml`.

### Video posters

You don't need to add a poster. Before every build, `scripts/content/youtube-posters.mjs` saves the YouTube thumbnail of any video that has no poster of its own as `src/assets/media/youtube/<id>.jpg`, so a video published from the admin gets its picture on the next Vercel build. A poster set in the entry always wins. Run `node scripts/content/youtube-posters.mjs` yourself to fetch them locally (commit the files so every build has them), or with `--check` to list what is missing.

## Add a LinkedIn post

**From your phone:** share the post from the LinkedIn app to the admin, installed once as an app, and it arrives as a draft with its link and day filled in; type the title and publish. Or paste the link into **LinkedIn posts → Add from a link**. Both are described in `docs/LINKEDIN_CAPTURE.md`, with the API for a Shortcut or a script.

In the editor: **LinkedIn posts → Create**. Fill in the title (the first line of the post works well), the link to the post, the date, and optionally the series it belongs to and tags. It appears on the Posts page (`/posts`, under **My Resources** in the menu), newest first. A visitor can narrow the list to one series.

**Let visitors load this post on the page** is ticked for a new post. The card then has a button that shows the post itself, from LinkedIn, without leaving the site. Nothing is loaded from LinkedIn until a visitor presses it. It needs the link LinkedIn gives you under the post's menu, **Copy link to post**, because that link carries the post's number. Untick the box and the card is a title and a link only.

By file: `src/content/linkedin-posts/your-title.yaml`.

```yaml
title: "8 books I'd recommend to any designer moving into AI product design"
url: https://www.linkedin.com/posts/aiuxaleem_...
published: 2026-10-01
series: "AI x UX book series"
embed: true
```

## Add a LinkedIn article

In the editor: **LinkedIn articles → Create**. Title, link, and if you have them the date and an excerpt. It appears on the Articles page (`/articles`, under **My Resources** in the menu), newest first, and opens on LinkedIn. The newest article is shown wide at the top. An article's link can be shared from the phone or pasted into **Add from a link** like a post's (`docs/LINKEDIN_CAPTURE.md`); the day is then the day you shared it.

By file: `src/content/linkedin-articles/your-title.yaml`.

### Republish a LinkedIn article on your own site

Create a blog post with the full text, then fill in **Originally published elsewhere** (site name, link, date) and set **Canonical URL** to the LinkedIn address. The post shows an "Originally published on LinkedIn" note, and search engines are told the LinkedIn version is the original.

## Add a UX resource

The UX Library (`/resources`, under **Resources** in the menu) lists tools, references and reading you recommend, each linking out to its own site. In the admin area: **UX Library → Add a resource**. By file: `src/content/resources/your-resource.yaml`.

| Field | What to write |
| --- | --- |
| Name | The resource's own name, for example "Figma". |
| Link | Its address, starting with https://. |
| Category, Type, Cost | Chosen from lists; these are the filters on the page. |
| Why it is useful | One or two sentences in your own words, 220 characters at most. Optional, but a card without it says less. |
| Added on | The list is newest first. |
| Topics | Short tags shown on the card. |
| Made by me | Tick it for your own work: an AI workflow, a Claude skill (.md file) or a Claude artifact. Choose the matching Type. These lead the page in a section of their own, marked "Made by me". The link can be a GitHub file or gist, a Claude artifact link, or any page where it lives. |

Visitors can suggest a resource from the page. A suggestion arrives in **UX Library** as a draft with a note saying when it came and who sent it; nothing is published until you publish it. The full field rules, the categories and the API that takes a resource from outside the site are in `docs/RESOURCES_API.md`.

## Add an AI tool

The AI Tools page (`/ai-tools`, under **Resources** in the menu) lists AI tools for product designers, grouped by what they help with. Visitors can search by name, pick a category and filter by cost. In the admin area: **AI tools → Add**. By file: `src/content/ai-tools/your-tool.yaml`.

| Field | What to write |
| --- | --- |
| Name | The tool's own name, for example "Figma Make". |
| Link | Its address, starting with https://. |
| Category | What it helps a designer do. This groups the page. |
| Cost | Free, Free tier or Paid. Prices change, so the page tells visitors to check. |
| What it does for a designer | One or two sentences in your own words, 220 characters at most. Never paste the tool's own marketing copy. |
| I use this | Marks the card "I use this". Tick it only for tools you really use. |
| Added on, Topics | The date it was added, and short tags. |

```yaml
title: Figma Make
url: https://www.figma.com/make/
category: ui-generation
cost: freemium
description: Turns a prompt or a Figma frame into a working prototype inside Figma.
added: 2026-10-24
pick: false
```

## Embeds inside a post, case study or project

Type `/` in the body and choose one.

- **YouTube video:** the id and a title. Shows a cover and a play button; the video loads on click.
- **LinkedIn post:** the post's URN, its link, a title and an excerpt. Shows a card with a "Load the post here" button. If LinkedIn is blocked on the visitor's network, the card stays with its link.
- **LinkedIn article:** a link card. LinkedIn does not allow articles to be embedded, so nothing loads from LinkedIn.

### Get a LinkedIn post's URN

1. Open the post on LinkedIn.
2. Press the three dots at the top right of the post and choose **Embed this post**.
3. LinkedIn shows a block of code. Inside it is an address like `https://www.linkedin.com/embed/feed/update/urn:li:share:7511236061377748993`.
4. Copy the part that starts with `urn:li:`. That is the URN. It begins with `urn:li:share:`, `urn:li:activity:` or `urn:li:ugcPost:`, followed by a long number.

If the menu has no "Embed this post", the post is not public and cannot be embedded. Use the link card instead.

## Profile pages: About, Resume, Now, contact form

In the editor: **Profile (About, Resume, Now, contact form)**. One file feeds all four pages.

- **Career:** one entry per role, newest first. Roles at the same company are grouped on the page.
- **Note to self** fields hold things you still need to check. They are never shown on the site. `/_states` lists them all.
- **Now page:** set "Last updated" when you change the list.
- **Contact form:** paste your Formspree form id (the part after `formspree.io/f/`). The form appears on `/contact` (where "Let's talk" in the header goes) and at the end of About once the id is set.

Certifications are their own collection: **Certifications → Create**. Status "In progress" puts one on the Now page and in the "In progress now" panel that leads the Certifications section on About.

Site-wide settings (availability line, email, calendar link, social links, resume PDF path) are under **Site settings**. The two short facts under the Home page buttons, **Open to** and **Focus**, are there too, under **Home page facts**.

### Resume PDF

`public/resume.pdf` is printed from the site's own `/resume` page (2 December 2026, L-110), so the file and the site say the same thing. When you change the resume (career, summary, expertise, tools, education, certifications), print it again after a production build and commit the new file:

```
npm run build
node scripts/content/print-resume.mjs
```

It writes an A4 PDF in the light theme, tagged for screen readers and applicant tracking systems, with bookmarks from the headings, and without the site's header, footer and buttons. Never print it from a build made with `QUALITY_BUILD=1`: that build holds the test entries. The download button on `/resume` and on the hiring site's resume appears when the file exists; without it, the buttons link the fallback address in Site settings.

## Opportunity check (private)

Admin, Career, Opportunity check: each job you are weighing, scored 1 to 5 against the four questions of your framework (North Star, pay, culture, risks), with an offer checklist of what you have in writing and your notes. It lives in the database behind the sign-in and never reaches the site. The verdict reads the scores plainly: any area at 2 or below asks for a closer look, never a rejection.

## Image sizes

**Claude skills:** your own skills show on My Claude Skills (/skills), with Say this to start it (the phrases from the skill's own SKILL.md), What it needs and What you get filled in the editor; skills from others show as picks on Claude Skills (/claude-skills), and the official directory below them refreshes itself every Monday (run `node scripts/content/refresh-claude-skills.mjs` to refresh by hand). Each skill is a file in `src/content/skills/`, edited in the admin under Claude skills. For one of your own, put its zip in `public/skills/<name>.zip` (one folder inside, named as the skill, SKILL.md at its root; build it with a tool that writes forward slashes, not PowerShell 5.1's Compress-Archive) and its SKILL.md at `public/skills/<name>/SKILL.md`, then fill Download, Download size and SKILL.md in the editor. Read every file of a skill before you publish it: no keys, account IDs, contacts or private paths. For one from someone else, give the link where it is published, its licence as the repository states it and its install line as the maker documents it.

**Latest Skills:** to add a new or trending skill to Resources > Latest Skills (/latest-skills) and to the preview on Home, add it as a skill from someone else under Claude skills, then fill the Latest Skills part of the editor: tick Show on Latest Skills and on Home, write Why a designer should know it, list What's inside in the maker's own groups (each with a line on what it is for and its commands or skills, separated by commas), and give Try this first and Documentation only when the maker's docs give them. Set Added on to the day you add it: the page and Home show the newest first, and Home shows the three newest. Keep the words neutral (what it does, why a designer should know it), and take every fact from where the skill is published. The same entry is also a pick on Claude Skills.

**Design systems:** each system is a file in `src/content/design-systems/`, edited in the admin under Design systems. Tick Made by me for one of yours: it shows on My Design Systems (/my-design-systems) with What is inside (the counts as the system itself states them), Made with, and either a Line to paste into Claude (only for a system whose docs or code are public: point at them, then ask for one thing) or a Note saying why it is not public, with its project and case study. A system's cover is its project's cover unless you add one. The Design System artifact in Claude shows as Open it in Claude only when you also tick that it is shared; before you share an artifact, check it holds nothing private (personal documents, client files, signatures, other people's names), and never name the freight client. A public system from someone else shows on Design Systems (/design-systems): give its docs link and take every other fact (code and licence, official Figma kit, tokens, MCP server, llms.txt, the accessibility standard) from the maker's own pages; leave a field empty rather than guess. Strong in takes up to four of the listed keys; the six layers at the top of the page name their own systems to study in `src/lib/design-systems.ts`, and a named system shows only while it lists that strength. Change `CHECKED` there when you re-check the facts.

Every picture is shown whole, never cut, in cards, thumbnails and covers (owner instruction, 9 November 2026): a picture whose shape differs from the 16:10 frame sits over a soft copy of itself. Upload covers at 16:10, for example 3200 by 2000 pixels, and they fill the frame edge to edge. Under each image field the admin shows the picture and the picture in a 16:10 frame as the site will show it. On a page, a cover, a figure or a gallery picture opens in the image preview on a click: the full picture, zoom in and out, Escape to close.


Upload one good original. The build makes the smaller sizes and the WebP versions.

| Image | Size to upload | Notes |
| --- | --- | --- |
| Cover (post, project, case study) | 1,600 px wide, 16:9 or wider | JPEG or PNG. Keep the important part away from the edges: cards crop to a fixed shape and show the top of the image. |
| Screenshot in a body or gallery | 1,600 px wide | A full screen at its real proportions. |
| Before and after | Two images of the same size | Same screen, same crop. |
| Portrait | 840 px wide, 4:5 | |
| Certificate thumbnail | 720 px wide | |
| Testimonial photo | 176 px square | |

Keep an original under about 500 KB. Do not put text that matters inside an image; write it in the page.

## Check your work

- **Look at the page** at `http://localhost:4321` in light and dark theme, and narrow the window to phone width.
- **Open `http://localhost:4321/_states`.** It shows every component in every state, in both themes, with stress content, plus the list of facts still to check. It exists only on your computer.
- **Run `npm run quality`** before you publish. It builds the site and checks every page at ten screen sizes in both themes. It takes about half an hour. It must end with `PASSED`.

## For agents: /llms.txt

`src/pages/llms.txt.ts` builds `/llms.txt` at build time from the same content as the pages: the site's name and positioning, the About summary, then every published case study, project and blog post with a one-line description, and the other sections. Nothing to maintain: a new entry appears there when it is published. Drafts and fixtures never appear. The header's groups since 5 November 2026 are Work (Projects, Case studies), Writing (Blog, Posts, Articles), Videos, Resources (UX Library, AI tools) and About; the labels live in `src/content/site.ts` and, for the audience websites, `src/lib/sites.ts`.
