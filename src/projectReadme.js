import { marked } from './vendor/marked.js';
import DOMPurify from './vendor/purify.mjs';

function resolveURL(value, base, protocols) {
  try {
    const url = new URL(value, base);
    return protocols.includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

function architectureImageSources(content) {
  const sources = new Set();
  let sectionDepth = 0;
  for (const element of content.children) {
    if (/^H[1-6]$/.test(element.tagName)) {
      const depth = Number(element.tagName[1]);
      if (sectionDepth && depth <= sectionDepth) sectionDepth = 0;
      if (!sectionDepth && /\b(architecture|system diagram)\b/i.test(element.textContent)) sectionDepth = depth;
    }
    for (const image of element.querySelectorAll('img')) {
      if (sectionDepth || /\b(architecture|arch|system diagram)\b/i.test(image.alt)) sources.add(image.src);
    }
    if (element.matches('img') && (sectionDepth || /\b(architecture|arch|system diagram)\b/i.test(element.alt))) {
      sources.add(element.src);
    }
  }
  return sources;
}

export function compileProjectReadme(markdown, project) {
  const repo = `https://github.com/the-onewho-knocks/${project.name}`;
  const path = project.readme ?? 'README.md';
  const raw = `https://raw.githubusercontent.com/the-onewho-knocks/${project.name}/HEAD/${path}`;
  const content = DOMPurify.sanitize(marked.parse(markdown), {
    USE_PROFILES: {html:true},
    FORBID_TAGS: ['form', 'style', 'input', 'button', 'audio', 'video'],
    FORBID_ATTR: ['style', 'srcset'],
    RETURN_DOM_FRAGMENT: true
  });

  for (const link of content.querySelectorAll('a[href]')) {
    const href = link.getAttribute('href');
    const url = resolveURL(href, href.startsWith('#') ? repo : `${repo}/blob/HEAD/${path}`,
      ['https:', 'http:', 'mailto:']);
    if (!url) {
      link.removeAttribute('href');
      continue;
    }
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  for (const image of content.querySelectorAll('img')) {
    const src = resolveURL(image.getAttribute('src') ?? '', raw, ['https:']);
    if (!image.getAttribute('src') || !src) {
      image.remove();
      continue;
    }
    if (src === project.architectureImage?.source) {
      image.addEventListener('error', () => { image.src = project.architectureImage.cached; }, {once:true});
    }
    image.loading = 'lazy';
    image.src = src;
    image.removeAttribute('width');
    image.removeAttribute('height');
  }

  const sources = architectureImageSources(content);
  for (const image of content.querySelectorAll('img')) {
    if (!sources.has(image.src) && image.src !== project.architectureImage?.source) continue;
    image.classList.add('project-readme-architecture');
    if (!image.alt || image.alt === 'image') image.alt = `${project.name} architecture diagram`;
  }
  return content;
}
