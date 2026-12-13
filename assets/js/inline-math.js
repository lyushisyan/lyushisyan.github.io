// Most papers have no math. Only request the typesetter for visible formulas.
(() => {
  const needsMath = node => /\$[^$]+\$|\\\(.+?\\\)/.test(node.textContent);
  let startup;
  function typeset(node) {
    if (!node || !needsMath(node) || node.dataset.typeset) return;
    node.dataset.typeset = 'true';
    if (!startup) {
      startup = new Promise((resolve, reject) => {
        window.MathJax = {
          tex: { inlineMath: [['$', '$'], ['\\(', '\\)']] },
          startup: { typeset: false }
        };
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js';
        script.onload = () => resolve(window.MathJax.startup.promise);
        script.onerror = reject;
        document.head.append(script);
      });
    }
    startup = startup.then(() => window.MathJax.typesetPromise([node]))
      .catch(() => { startup = null; delete node.dataset.typeset; });
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('.publication-toggles button[aria-expanded="true"]');
    if (button) typeset(document.getElementById(button.getAttribute('aria-controls'))?.querySelector('p'));
  });
  const titles = Array.from(document.querySelectorAll('.publication-title')).filter(needsMath);
  if (!window.IntersectionObserver) return titles.forEach(typeset);
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      typeset(entry.target);
    }
  }, {rootMargin: '250px'});
  titles.forEach(title => observer.observe(title));
})();
