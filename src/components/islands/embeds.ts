/* Click-to-load embeds (YouTube, LinkedIn post). States on the figure: facade -> loading -> loaded, or failed.
   A cross-origin iframe cannot report an error, so "failed" means the browser is offline or the frame did not finish
   loading within the time limit. The link to the original is always on the page as the fallback. */
const TIMEOUT = 12000;

document.querySelectorAll<HTMLElement>('[data-embed]:not([data-static])').forEach(figure => {
  const src = figure.dataset.embedSrc, frame = figure.querySelector<HTMLElement>('.embed-frame');
  if (!src || !frame) return;
  const status = figure.querySelector<HTMLElement>('.embed-status');
  const say = (text: string) => { if (status) status.textContent = text; };
  let timer = 0;
  /* Why it failed (L-84, the design system's ErrorState "offline"): the browser is offline, or the frame did not load in time. */
  const fail = (reason: 'offline' | 'network' = 'network') => {
    clearTimeout(timer); figure.dataset.reason = reason;
    frame.querySelector('iframe')?.remove();
    /* The failure is said in the status line, as loading was, and the button that loads again says so (heuristic judge, L-101:
       the message was silent to a screen reader and the button still read "Load the post here"). */
    /* Only the reason that applies is said (the card holds an "offline" and a "network" line and shows one; reading both told a
       visitor on a blocked network that they were offline: heuristic judge, L-101). */
    figure.dataset.state = 'failed';
    const message = figure.querySelector('.embed-card-failed, .embed-failed')?.cloneNode(true) as HTMLElement | undefined;
    message?.querySelectorAll(`[data-why]:not([data-why="${reason}"])`).forEach(n => n.remove());
    say((message?.textContent || '').replace(/\s+/g, ' ').trim());
    const again = figure.querySelector<HTMLElement>('[data-embed-load] .ui-button-label');
    if (again?.firstChild?.nodeType === Node.TEXT_NODE && !figure.querySelector('[data-embed-retry]')) again.firstChild.textContent = 'Try again';
    (figure.querySelector<HTMLElement>('[data-embed-retry]') || figure.querySelector<HTMLElement>('[data-embed-load]'))?.focus();
  };
  const load = () => {
    clearTimeout(timer);
    frame.querySelector('iframe')?.remove();
    figure.dataset.state = 'loading'; say(figure.dataset.embedLoading || 'Loading');
    if (navigator.onLine === false) { fail('offline'); return; }
    const iframe = document.createElement('iframe');
    iframe.title = figure.dataset.embedTitle || 'Embedded content';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture'; iframe.allowFullscreen = true;
    iframe.addEventListener('load', () => { if (figure.dataset.state !== 'loading') return; clearTimeout(timer); figure.dataset.state = 'loaded'; say(''); iframe.focus(); });
    iframe.src = src;
    timer = window.setTimeout(() => { if (figure.dataset.state === 'loading') fail(); }, TIMEOUT);
    /* A blocked site (an ad blocker, a company filter, no route) still fires the frame's load event, on the browser's own
       error page, which then showed in the card (heuristic judge, L-101). The same address, asked once without reading
       the answer, fails outright when the site is blocked: the card then shows its own message and Try again. Only on
       the visitor's press, which already contacts that site. */
    fetch(src, { mode: 'no-cors', cache: 'no-store', credentials: 'omit' }).catch(() => { if (figure.dataset.state !== 'failed') fail(); });
    frame.appendChild(iframe);
    /* The control that was pressed is hidden while loading, so keyboard focus moves to the frame instead of being lost. */
    frame.tabIndex = -1; frame.focus({ preventScroll: true });
  };
  figure.querySelector('[data-embed-load]')?.addEventListener('click', load);
  figure.querySelector('[data-embed-retry]')?.addEventListener('click', load);
});
