/* Site configuration, read from src/content/site/config.json (editable at /admin, validated by the `site` collection).
   This module adds the things that are code, not content: navigation, and the legacy header and footer content used only
   when the site is built with LEGACY_PARITY=1 for the pixel comparison against the legacy baseline. */
import fs from 'node:fs';
import path from 'node:path';
import config from './site/config.json';
import { JOB_LIVE, CLIENTS_LIVE } from '../lib/sites';
const SITE_LINKS = { job: JOB_LIVE, clients: CLIENTS_LIVE };

export interface NavItem { key: string; label: string; href: string; /** One line under the link in a menu. */ blurb?: string; /** Its icon in the menus, a name from layout/nav-icons.ts (L-125). */ icon?: string }
/** A heading in the navigation that is not a page: it opens a menu of its pages. */
export interface NavGroup { key: string; label: string; children: NavItem[]; /** Its icon beside its name in the phone menu (L-125). */ icon?: string }
export type NavEntry = NavItem | NavGroup;
export const isGroup = (n: NavEntry): n is NavGroup => 'children' in n;

/* "View resume" everywhere opens the resume page on this site (owner, 29 November 2026, L-99: three usability testers met a
   Google Drive folder, a second tap and a PDF that disagreed with the site). The page holds the same facts as the site and links
   the file: the PDF in public/ once that file exists, until then the fallback URL from the config. */
const resumeFile = path.join(process.cwd(), 'public', config.resume.path);
const resumeUrl = '/resume';
/** The resume file, linked from /resume only. */
export const resumeFileUrl = fs.existsSync(resumeFile) ? config.resume.path : (config.resume.fallbackUrl || config.resume.path);

/** The PDF path when the file exists in public/, otherwise nothing: /resume hides its download button. */
export const resumePdf = fs.existsSync(resumeFile) ? config.resume.path : undefined;

/** Attributes for a link to the resume file: a file on this site downloads; a link to another site opens in a new tab. */
export const resumeExternal = /^https?:/.test(resumeFileUrl);
export const resumeAttrs = resumeExternal ? { target: '_blank', rel: 'noopener' } : { download: true };

/** The profiles elsewhere. Every one but LinkedIn may be missing from the settings (Instagram is added in L-69 while
    the owner sets up his handles), so the type says so and each use checks. */
export interface Socials { linkedin: string; behance?: string; youtube?: string; instagram?: string; substack?: string; github?: string }

/** The availability line with the notice period after it, where a recruiter reads facts (L-100). */
export const availabilityLine = (config.availability as { label: string; notice?: string }).notice ? `${config.availability.label}. Notice period: ${(config.availability as { notice?: string }).notice}` : config.availability.label;

export const site = {
  ...config,
  socials: config.socials as Socials,
  resumeUrl,
  rss: '/rss.xml',
  nav: [
    { key: 'home', label: 'Home', href: '/', icon: 'house' },
    { key: 'recent-work', label: 'Work', icon: 'layout-grid', children: [
      { key: 'work', label: 'My Projects', href: '/work', blurb: 'What I am building and what has shipped', icon: 'briefcase' },
      { key: 'case-studies', label: 'My Case Studies', href: '/case-studies', blurb: 'How the work was designed, and what changed', icon: 'book-open' },
      /* My Design Process (owner request, 25 December 2026, L-146): one of Work's pages in the phone menu, the footer and the
         sitemap; in the header's Work card it is the featured item, in place of the first case study (layout/site-header.astro). */
      { key: 'design-process', label: 'My Design Process', href: '/design-process', blurb: 'Six phases, seven deliverables, for people and AI agents', icon: 'workflow' },
      { key: 'work-log', label: 'My Work Log', href: '/work-log', blurb: 'Every piece of work I have done at Colaberry, in one list', icon: 'list-checks' },
      { key: 'my-design-systems', label: 'My Design Systems', href: '/my-design-systems', blurb: 'The systems I built, and how to build with them', icon: 'swatch-book' },
      { key: 'skills', label: 'My Claude Skills', href: '/skills', blurb: 'The skills I built, and how to use them', icon: 'skill-mark' },
      { key: 'services', label: 'Services', href: '/services', blurb: 'What I take on as a project, and how it runs', icon: 'handshake' },
    ] },
    { key: 'my-resources', label: 'Writing', icon: 'pen-tool', children: [
      { key: 'blog', label: 'Blog', href: '/blog', blurb: 'Guides and longer pieces written for this site', icon: 'pencil-line' },
      { key: 'posts', label: 'Posts', href: '/posts', blurb: 'Short posts and series from LinkedIn', icon: 'message-square-text' },
      { key: 'articles', label: 'Articles', href: '/articles', blurb: 'Longer pieces published on LinkedIn', icon: 'newspaper' },
      { key: 'videos', label: 'Videos', href: '/videos', blurb: 'Talks and reviews on designing AI products', icon: 'video' },
    ] },
    /* Every page has one place, the same in the header, the footer and the sitemap (task 2 of the owner's programme, 29 November
       2026, L-100): Videos is writing in video; Resume, Now and Services sit under About, so the header shows them and its
       underline on those pages points to a menu that holds them. */
    { key: 'about-group', label: 'About', icon: 'person-agent', children: [
      { key: 'about', label: 'About me', href: '/about', blurb: 'Career, expertise and how I work with AI', icon: 'user-round' },
      { key: 'resume', label: 'Resume', href: '/resume', blurb: 'Experience, skills and certifications on one page', icon: 'file-text' },
      { key: 'now', label: 'Now', href: '/now', blurb: 'What I am building and learning now', icon: 'clock' },
    ] },
  ] as NavEntry[],
  /* The resource directories are for peers and search, not for the hiring manager the header serves, so since L-111 (owner's
     choice, 2 December 2026: depth over breadth) they are out of the header and its phone menu. They keep their addresses and
     are listed in the footer and on /sitemap, which takes this group after Writing. */
  resources: { key: 'resources-group', label: 'Resources', children: [
    { key: 'resources', label: 'UX Library', href: '/resources', blurb: 'Tools, references and reading for AI product design' },
    { key: 'ai-tools', label: 'AI tools', href: '/ai-tools', blurb: 'AI tools for designers, by what they help with' },
    { key: 'design-systems', label: 'Public Design Systems', href: '/design-systems', blurb: 'The public design systems worth studying' },
    { key: 'claude-skills', label: 'Claude Skills Directory', href: '/claude-skills', blurb: 'The best Claude skills for designers, kept up to date' },
    { key: 'latest-skills', label: 'Latest Skills', href: '/latest-skills', blurb: 'New and trending skills for designers, newest first' },
  ] } as NavGroup,
  cta: { label: "Let's talk", href: '/contact' },
  /** The footer's columns: every page a visitor may look for, grouped the way the header groups them. */
  footer: [
    { label: 'Work', links: [{ label: 'My Projects', href: '/work' }, { label: 'My Case Studies', href: '/case-studies' }, { label: 'My Design Process', href: '/design-process' }, { label: 'My Work Log', href: '/work-log' }, { label: 'My Design Systems', href: '/my-design-systems' }, { label: 'My Claude Skills', href: '/skills' }, { label: 'Services', href: '/services' }] },
    { label: 'Writing', links: [{ label: 'Blog', href: '/blog' }, { label: 'Posts', href: '/posts' }, { label: 'Articles', href: '/articles' }, { label: 'Videos', href: '/videos' }] },
    { label: 'Resources', links: [{ label: 'UX Library', href: '/resources' }, { label: 'AI tools', href: '/ai-tools' }, { label: 'Public Design Systems', href: '/design-systems' }, { label: 'Claude Skills Directory', href: '/claude-skills' }, { label: 'Latest Skills', href: '/latest-skills' }] },
    { label: 'About', links: [{ label: 'About me', href: '/about' }, { label: 'Resume', href: '/resume' }, { label: 'Now', href: '/now' }, { label: "Let's talk", href: '/contact' }, { label: 'Sitemap', href: '/sitemap' }, { label: 'For hiring managers', href: SITE_LINKS.job }, { label: 'For clients', href: SITE_LINKS.clients }] },
  ],
};

export const legacyChrome = {
  nav: [
    { key: 'work', label: 'Work', href: '/case-studies' },
    { key: 'content', label: 'Content', href: '/read' },
    { key: 'guides', label: 'Guides', href: '/blog' },
    { key: 'services', label: 'Services', href: '/services' },
    { key: 'about', label: 'About', href: '/about' },
  ] as NavItem[],
  cta: { label: "Let's talk", href: '/#contact' },
};

export const parity = process.env.LEGACY_PARITY === '1';

/** Which nav item is current for a pathname (a page inside a group; the group shows it too). */
export function currentKey(pathname: string, legacy = parity): string {
  const p = pathname.replace(/^\/ar(?=\/|$)/, '').replace(/\.html$/, '') || '/';
  if (p === '/') return legacy ? '' : 'home';
  if (p.startsWith('/case-studies')) return legacy ? 'work' : 'case-studies';
  if (p === '/work' || p.startsWith('/work/')) return 'work';
  if (p === '/read') return legacy ? 'content' : 'blog';
  if (p.startsWith('/blog')) return legacy ? 'guides' : 'blog';
  if (p === '/posts') return 'posts';
  if (p === '/articles') return 'articles';
  if (p === '/services') return 'services';
  if (p === '/about') return 'about';
  if (p === '/resume') return 'resume';
  if (p === '/now') return 'now';
  if (p === '/videos') return 'videos';
  if (p === '/resources') return 'resources';
  if (p === '/ai-tools') return 'ai-tools';
  if (p === '/skills') return 'skills';
  if (p === '/claude-skills') return 'claude-skills';
  if (p === '/latest-skills') return 'latest-skills';
  if (p === '/work-log') return 'work-log';
  if (p === '/design-process') return 'design-process';
  if (p === '/my-design-systems') return 'my-design-systems';
  if (p === '/design-systems') return 'design-systems';
  if (p === '/contact') return 'contact';
  return '';
}
