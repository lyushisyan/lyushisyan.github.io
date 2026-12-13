(() => {
  for (const citation of document.querySelectorAll('[data-citation]')) {
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'pub-btn';
    copy.textContent = 'Copy BibTeX';
    const status = document.createElement('span');
    status.setAttribute('role', 'status');
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(citation.textContent);
        status.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(citation);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Text selected. Use Copy on your device.';
      }
    });
    citation.after(copy, status);
  }
})();
