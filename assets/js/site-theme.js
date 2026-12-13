(() => {
  const root = document.documentElement;
  const button = document.querySelector('[data-theme-toggle]');
  if (!button) return;

  const updateButton = () => {
    const dark = root.dataset.theme === 'dark';
    button.setAttribute('aria-pressed', String(dark));
    button.hidden = false;
  };

  button.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try { localStorage.setItem('site-theme', theme); } catch (_) { /* The toggle also works without storage. */ }
    updateButton();
  });

  window.addEventListener('storage', (event) => {
    if (event.key && event.key !== 'site-theme') return;
    applyTheme();
    updateButton();
  });
  prefersDark.addEventListener('change', () => {
    applyTheme();
    updateButton();
  });
  updateButton();
})();

(() => {
  const menu = document.querySelector('.mobile-navigation');
  if (!menu) return;
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  menu.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
})();
