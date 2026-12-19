import { wireTheme } from '../profile/theme.js?v=native2';
import { wireClipboard } from '../contact/contact.js?v=native2';

export function mountProfile(win) {
  const host = win.querySelector('.profile-app');
  const shadow = host.attachShadow({mode:'open'});
  shadow.innerHTML = `
    <link rel="stylesheet" href="profile/styles.css?v=native2">
    <link rel="stylesheet" href="contact/contact.css?v=native2">
    <link rel="stylesheet" href="src/profile.css">
    <div class="profile-root"></div>`;
  const root = shadow.querySelector('.profile-root');
  const controller = new AbortController();
  const applyTheme = wireTheme(root, controller.signal);
  const pages = new Map();

  async function show(page, focus = false) {
    try {
      if (!pages.has(page)) {
        const response = await fetch(page + '/', {signal:controller.signal});
        if (!response.ok) throw new Error('Page unavailable');
        const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
        const content = doc.querySelector('main.page');
        if (!content) throw new Error('Missing content');
        // Preserve page-relative URLs when moving the card into the desktop.
        for (const element of content.querySelectorAll('img[src], a[href]')) {
          const attr = element.localName === 'img' ? 'src' : 'href';
          element.setAttribute(attr, new URL(element.getAttribute(attr), response.url).href);
        }
        if (page === 'contact') wireClipboard(content);
        pages.set(page, content);
      }
      root.replaceChildren(pages.get(page));
      root.scrollTop = 0;
      applyTheme();
      if (focus) root.querySelector('.back, .contact').focus({preventScroll:true});
    } catch {
      if (controller.signal.aborted) return;
      const retry = document.createElement('button');
      retry.textContent = 'Retry loading ' + page;
      retry.onclick = () => show(page);
      root.replaceChildren(retry);
    }
  }

  root.addEventListener('click', event => {
    const link = event.target.closest('a.contact, a.back');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(link.matches('.contact') ? 'contact' : 'profile', true);
  });
  show('profile');
  return () => controller.abort();
}
