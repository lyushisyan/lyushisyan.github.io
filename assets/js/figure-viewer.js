(() => {
  const viewer = document.querySelector('.figure-viewer');
  if (!viewer?.showModal) return;
  const image = new Image();
  image.alt = '';
  const title = viewer.querySelector('#figure-title');
  const original = viewer.querySelector('a');
  for (const link of document.querySelectorAll('.publication-preview-block, [data-figure]')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.dataset.figure || link.closest('article').querySelector('.publication-title').textContent.trim();
      image.src = original.href = link.href;
      title.before(image);
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
})();
