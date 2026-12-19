export function wireTheme(root, signal) {
  const device = matchMedia('(prefers-color-scheme: dark)');
  const key = 'profile-card-theme';
  let choice;
  function apply() {
    const dark = choice ? choice === 'dark' : device.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    const toggle = root.querySelector('.theme-toggle');
    if (toggle) {
      toggle.hidden = false;
      toggle.setAttribute('aria-pressed', String(dark));
    }
  }
  function restore() {
    try {
      const saved = localStorage.getItem(key);
      if (saved === 'dark' || saved === 'light') choice = saved;
    } catch { /* Private browsing can disable storage. */ }
    apply();
  }
  root.addEventListener('click', event => {
    if (!event.target.closest('.theme-toggle')) return;
    choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.classList.add('theme-motion');
    apply();
    try { localStorage.setItem(key, choice); } catch { /* Keep this session's theme. */ }
  }, {signal});
  device.addEventListener('change', apply, {signal});
  window.addEventListener('pageshow', restore, {signal});
  restore();
  return apply;
}

if (document.querySelector('article.profile')) wireTheme(document.documentElement);
