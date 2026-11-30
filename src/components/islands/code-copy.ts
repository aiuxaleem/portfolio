/* Copy for a code block marked `copy` (content/code-block.astro): the block's text goes to the clipboard and the status line
   says "Copied"; where the clipboard is blocked the text is selected and the line says to press Ctrl+C (L-101). */
document.querySelectorAll<HTMLElement>('[data-code-copy-box]').forEach(box => {
  const button = box.querySelector<HTMLButtonElement>('[data-code-copy]');
  const pre = box.querySelector<HTMLElement>('pre');
  const status = box.querySelector<HTMLElement>('.post-code-copied');
  if (!button || !pre || !status) return;
  let timer = 0;
  button.addEventListener('click', async () => {
    const text = (pre.textContent || '').trim();
    window.clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Copied';
    } catch {
      const range = document.createRange(); range.selectNodeContents(pre);
      const sel = getSelection(); sel?.removeAllRanges(); sel?.addRange(range);
      status.textContent = 'Selected. Press Ctrl+C to copy.';
    }
    timer = window.setTimeout(() => { status.textContent = ''; }, 4000);
  });
});

export {};
