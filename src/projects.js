import { PROJECTS } from './projectData.js';

const profile = 'https://github.com/the-onewho-knocks';
const galleryPath = 'assets/projects/gallery.json';
const imageFormats = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif'];

export const projectsIcon = '<img src="assets/projects/icon.png" width="48" height="48" alt="">';

export function portfolioProjectsHTML() {
  return `<div class="projects-app">
    <header class="projects-location" aria-label="Current project">
      <a href="${profile}" target="_blank" rel="noopener">GitHub</a><span aria-hidden="true">›</span>
      <span>Pinned projects</span><span aria-hidden="true">›</span><strong data-project-location></strong>
    </header>
    <div class="projects-layout">
      <nav class="projects-nav" aria-label="Pinned projects">
        <h2>Projects</h2>
        ${PROJECTS.map(project => `<button type="button" class="project-choice" data-project="${project.name}">
          <span class="project-choice-icon" aria-hidden="true">⌘</span>
          <span><strong>${project.name}</strong><small>${project.stack[0]}</small></span>
        </button>`).join('')}
      </nav>
      <div class="projects-main">
        <section class="project-panel project-overview">
          <div class="project-overview-header"><h2 data-project-title></h2>
            <div class="project-links">
              <a class="project-button" data-project-repo target="_blank" rel="noopener">GitHub ↗</a>
              <a class="project-button" data-project-stars target="_blank" rel="noopener" hidden></a>
            </div>
          </div>
          <p data-project-description></p>
          <ul class="project-stack" aria-label="Technology stack"></ul>
        </section>
        <section class="project-panel project-gallery" aria-label="Project screenshots">
          <div class="project-panel-header">
            <h3>Project images &amp; screenshots</h3>
            <button class="project-button" type="button" data-gallery-export hidden>Export gallery</button>
            <button class="project-button project-add" type="button" data-gallery-add>+ Add screenshots</button>
            <input data-gallery-input type="file" accept="${imageFormats.join(',')}" multiple hidden>
          </div>
          <div class="project-empty" data-gallery-empty>Drop screenshots here or use Add screenshots.</div>
          <div data-gallery-body hidden>
            <div class="project-gallery-frame">
              <button class="project-arrow" type="button" data-gallery-prev aria-label="Previous screenshot">‹</button>
              <figure><img data-gallery-hero alt=""><figcaption data-gallery-caption></figcaption></figure>
              <button class="project-arrow" type="button" data-gallery-next aria-label="Next screenshot">›</button>
            </div>
            <div class="project-gallery-footer">
              <div data-gallery-thumbs class="project-gallery-thumbs" aria-label="Choose screenshot"></div>
              <button class="project-button" type="button" data-gallery-remove hidden>Remove screenshot</button>
            </div>
          </div>
          <p class="project-status" role="status" data-gallery-status></p>
        </section>
        <section class="project-panel">
          <div class="project-panel-header">
            <h3>README.md</h3>
            <a class="project-source" data-project-readme target="_blank" rel="noopener">Read on GitHub ↗</a>
          </div>
          <p class="project-status" data-readme-status role="status"></p>
          <article class="project-readme" aria-label="Rendered project README"></article>
        </section>
      </div>
    </div>
  </div>`;
}

function localGallery() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('portfolio-project-screenshots', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('screenshots', {keyPath:'id'});
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function galleryTransaction(mode, action) {
  const db = await localGallery();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction('screenshots', mode);
      const request = action(transaction.objectStore('screenshots'));
      transaction.oncomplete = () => resolve(request?.result);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}

function screenshotData(file, project) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({id:crypto.randomUUID(), project, name:file.name, src:reader.result});
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export function mountPortfolioProjects(win) {
  const app = win.querySelector('.projects-app');
  const $ = selector => app.querySelector(selector);
  const main = $('.projects-main');
  const gallery = $('.project-gallery');
  const input = $('[data-gallery-input]');
  const status = $('[data-gallery-status]');
  const thumbs = $('[data-gallery-thumbs]');
  const readme = $('.project-readme');
  const readmeStatus = $('[data-readme-status]');
  const upload = $('[data-gallery-add]');
  const exportButton = $('[data-gallery-export]');
  let selected = PROJECTS[0];
  let currentImage = 0;
  let local = [];
  let published = [];
  let uploading = false;
  let readmeRequest;
  const readmes = new Map();

  const screenshots = () => [...new Map([...published, ...local].map(image => [image.id, image])).values()];
  const projectScreenshots = () => screenshots().filter(image => image.project === selected.name);
  const message = text => { status.textContent = text; };

  function renderGallery() {
    const allImages = screenshots();
    for (const button of app.querySelectorAll('[data-project]')) {
      const icon = button.querySelector('.project-choice-icon');
      const cover = allImages.find(image => image.project === button.dataset.project);
      if (!cover) {
        icon.textContent = '⌘';
      } else if (icon.firstElementChild?.getAttribute('src') !== cover.src) {
        const thumbnail = new Image();
        thumbnail.alt = '';
        thumbnail.src = cover.src;
        icon.replaceChildren(thumbnail);
      }
    }
    const images = allImages.filter(image => image.project === selected.name);
    currentImage = Math.min(currentImage, Math.max(0, images.length - 1));
    const image = images[currentImage];
    $('[data-gallery-empty]').hidden = Boolean(image);
    $('[data-gallery-body]').hidden = !image;
    exportButton.hidden = !local.length;
    if (!image) return;

    const hero = $('[data-gallery-hero]');
    hero.src = image.src;
    hero.alt = image.name;
    $('[data-gallery-caption]').textContent = `${image.name} · ${currentImage + 1} / ${images.length}`;
    $('[data-gallery-prev]').disabled = images.length < 2;
    $('[data-gallery-next]').disabled = images.length < 2;
    $('[data-gallery-remove]').hidden = published.some(item => item.id === image.id);
    thumbs.replaceChildren(...images.map((item, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.title = item.name;
      button.setAttribute('aria-label', `View ${item.name}`);
      button.setAttribute('aria-pressed', String(index === currentImage));
      const thumbnail = new Image();
      thumbnail.src = item.src;
      thumbnail.alt = '';
      button.append(thumbnail);
      button.addEventListener('click', () => {
        currentImage = index;
        renderGallery();
        thumbs.children[index]?.focus();
      });
      return button;
    }));
  }

  async function renderReadme(project) {
    readmeRequest?.abort();
    const controller = new AbortController();
    readmeRequest = controller;
    readme.replaceChildren();
    readmeStatus.textContent = 'Loading README…';

    let markdown = readmes.get(project.name);
    let statusText = '';
    try {
      const {compileProjectReadme} = await import('./projectReadme.js');
      if (controller.signal.aborted) return;
      if (!markdown) {
        const raw = `https://raw.githubusercontent.com/the-onewho-knocks/${project.name}/HEAD/${project.readme ?? 'README.md'}`;
        try {
          const response = await fetch(raw, {signal:AbortSignal.any([controller.signal, AbortSignal.timeout(4500)])});
          if (!response.ok) throw new Error('GitHub README unavailable');
          markdown = await response.text();
          readmes.set(project.name, markdown);
        } catch {
          if (controller.signal.aborted) return;
          const response = await fetch(`assets/projects/${project.name}.md`, {signal:controller.signal});
          if (!response.ok) throw new Error('Saved README unavailable');
          markdown = await response.text();
          statusText = 'Saved GitHub copy';
        }
      }
      if (controller.signal.aborted) return;
      readme.replaceChildren(compileProjectReadme(markdown, project));
      readmeStatus.textContent = statusText;
    } catch {
      if (controller.signal.aborted) return;
      readme.textContent = project.description;
      readmeStatus.textContent = 'README unavailable. Showing project summary.';
    }
  }

  function selectProject(project) {
    selected = project;
    currentImage = 0;
    for (const button of app.querySelectorAll('[data-project]')) {
      button.setAttribute('aria-current', String(button.dataset.project === project.name));
    }
    const repository = `${profile}/${project.name}`;
    $('[data-project-location]').textContent = project.name;
    $('[data-project-title]').textContent = project.name;
    $('[data-project-description]').textContent = project.description;
    $('[data-project-repo]').href = repository;
    const stars = $('[data-project-stars]');
    stars.hidden = !project.stars;
    stars.href = `${repository}/stargazers`;
    stars.textContent = `☆ ${project.stars ?? ''}`;
    stars.setAttribute('aria-label', `${project.stars} stars on GitHub`);
    $('[data-project-readme]').href = `${repository}#readme`;
    $('.project-stack').innerHTML = project.stack.map(technology => `<li>${technology}</li>`).join('');
    main.scrollTop = 0;
    message('');
    renderGallery();
    renderReadme(project);
  }

  async function addScreenshots(files) {
    if (uploading || !files.length) return;
    const project = selected.name;
    const allowed = [...files].filter(file => imageFormats.includes(file.type) && file.size <= 12 * 1024 * 1024);
    if (!allowed.length) {
      message('Choose PNG, JPEG, WebP, GIF or AVIF images up to 12 MB each.');
      return;
    }
    uploading = true;
    upload.disabled = true;
    message('Saving screenshots…');
    try {
      await galleryReady;
      const images = await Promise.all(allowed.map(file => screenshotData(file, project)));
      await galleryTransaction('readwrite', store => images.forEach(image => store.put(image)));
      local.push(...images);
      if (selected.name === project) currentImage = projectScreenshots().findIndex(image => image.id === images[0].id);
      message(allowed.length === files.length ? 'Saved in this browser. Export gallery to publish with the site.'
        : 'Saved supported images. Other files were skipped.');
      renderGallery();
    } catch {
      message('Could not save screenshots. Check available browser storage and try again.');
    } finally {
      upload.disabled = false;
      uploading = false;
      input.value = '';
    }
  }

  async function removeScreenshot() {
    const image = projectScreenshots()[currentImage];
    if (!image || published.some(item => item.id === image.id)) return;
    try {
      await galleryTransaction('readwrite', store => store.delete(image.id));
      local = local.filter(item => item.id !== image.id);
      message('Screenshot removed.');
      renderGallery();
    } catch {
      message('Could not remove the screenshot.');
    }
  }

  function exportGallery() {
    const data = Object.groupBy(screenshots(), image => image.project);
    const file = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(file);
    const download = document.createElement('a');
    download.href = url;
    download.download = 'gallery.json';
    download.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    message('To publish the exported gallery, replace assets/projects/gallery.json and redeploy.');
  }

  for (const button of app.querySelectorAll('[data-project]')) {
    button.addEventListener('click', () => selectProject(PROJECTS.find(project => project.name === button.dataset.project)));
  }
  upload.addEventListener('click', () => input.click());
  input.addEventListener('change', () => addScreenshots(input.files));
  gallery.addEventListener('dragover', event => {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    gallery.classList.add('project-drop-active');
  });
  gallery.addEventListener('dragleave', event => {
    if (!gallery.contains(event.relatedTarget)) gallery.classList.remove('project-drop-active');
  });
  gallery.addEventListener('drop', event => {
    event.preventDefault();
    gallery.classList.remove('project-drop-active');
    addScreenshots(event.dataTransfer.files);
  });
  for (const [selector, offset] of [['[data-gallery-prev]', -1], ['[data-gallery-next]', 1]]) {
    $(selector).addEventListener('click', () => {
      const count = projectScreenshots().length;
      if (!count) return;
      currentImage = (currentImage + offset + count) % count;
      renderGallery();
    });
  }
  $('[data-gallery-remove]').addEventListener('click', removeScreenshot);
  exportButton.addEventListener('click', exportGallery);
  const galleryReady = Promise.allSettled([
    fetch(galleryPath).then(response => response.ok ? response.json() : {}).then(data => {
      published = Object.values(data).flat().filter(item => item?.id && item.name &&
        typeof item.src === 'string' && (/^assets\/projects\/[a-z0-9-]+\.webp$/.test(item.src) ||
          imageFormats.some(format => item.src.startsWith(`data:${format};base64,`))));
    }),
    galleryTransaction('readonly', store => store.getAll()).then(images => {
      local = [...new Map([...images, ...local].map(image => [image.id, image])).values()];
    })
  ]).then(renderGallery);

  selectProject(selected);
  return () => readmeRequest?.abort();
}
