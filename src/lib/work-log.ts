/* The work log (/work-log, owner request, 16 December 2026, L-134): the design, product and AI work from the owner's task
   tracker at Colaberry, curated into src/content/site/work-log.json. Titles there are rewritten so they name no colleague,
   client or email address, and repeated tasks are one row with their count; IT, access, HR and compliance work is left out
   (the owner's choices). This module only reads and orders it. */
import data from '../content/site/work-log.json';

export type WorkStatus = 'Shipped' | 'In progress';
export interface WorkItem { title: string; area: string; product: string; status: WorkStatus; quarter: string; from: string; count?: number }

/** The areas in the order the page shows them: the work a product team hires for first. */
export const areaOrder = ['Product design', 'Design systems & brand', 'Websites & landing pages', 'AI workflows & automation', 'Video & AI avatars', 'Research & strategy', 'Decks & collateral', 'Content & campaigns'];

/** A short id for an area, for its anchor and its filter value. */
export const areaId = (area: string) => area.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const workItems = (data.items as WorkItem[]).filter(i => i.title && i.area);
export const workUpdated = data.updated;

/** Each area with its items, newest quarter first, then by title; empty areas left out. */
export const workAreas = () => {
  const known = [...areaOrder, ...new Set(workItems.map(i => i.area).filter(a => !areaOrder.includes(a)))];
  return known.map(area => ({ area, id: areaId(area), items: workItems.filter(i => i.area === area).sort((a, b) => b.quarter.localeCompare(a.quarter) || a.title.localeCompare(b.title)) })).filter(g => g.items.length > 0);
};

/** "2025 Q1" as words a screen reader and a reader both take in: "Q1 2025". */
export const quarterLabel = (q: string) => { const [y, n] = q.split(' '); return `${n} ${y}`; };

/** The span of the whole log, first and last quarter. */
export const workSpan = () => {
  const qs = workItems.flatMap(i => [i.from, i.quarter]).sort();
  return { first: qs[0], last: qs[qs.length - 1] };
};
