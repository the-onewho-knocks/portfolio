import { PROJECTS } from './projectData.js?v=stack1';
import { stories } from './projectStories.js?v=covers7';

const profile = 'https://github.com/the-onewho-knocks';
const galleryPath = 'assets/projects/gallery.json?v=taskshots';
const imageFormats = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif'];

export const projectsIcon = '<img src="assets/projects/icon.png" width="48" height="48" alt="">';

const globe = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><g transform="rotate(-35 12 12)"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></g></svg>';
const ticket = label => `<i>${globe}</i><span>${label}</span>`;

function card(project, index) {
  const story = stories[project.name];
  return `<article class="work-item">
    <button class="work-cover" data-open-work="${index}" aria-label="Open ${story.title}"></button>
    <div class="work-row">
      <h2>${story.title}</h2>
      <button class="work-ticket" data-open-work="${index}" aria-label="View Project: ${story.title}">${ticket('View Project')}</button>
    </div>
    <h3>${story.type}</h3>
    <small>Independent project</small>
    <p>${project.description}</p>
  </article>`;
}

export function portfolioProjectsHTML() {
  return `<div class="projects-app work">
    <link rel="stylesheet" href="src/projects.css?v=stack1">
    <div class="work-scroll" tabindex="-1">
      <header class="work-head">
        <button data-back>Hardik Borse.</button>
        <span data-count></span>
        <button data-menu aria-expanded="false">Menu <i></i></button>
        <nav hidden aria-label="Projects menu">
          <button data-list="selected">Projects</button>
          <button data-list="all">All Projects</button>
          <button data-manage hidden>Manage images</button>
          <a href="${profile}" target="_blank" rel="noopener">GitHub ↗</a>
        </nav>
      </header>
      <section class="work-list">
        <div class="work-row">
          <h1>PROJECTS</h1>
          <button class="work-ticket" data-switch><i><b></b></i><span>View all work</span></button>
        </div>
        <div class="work-grid">${PROJECTS.map(card).join('')}</div>
      </section>
      <section class="work-case" hidden>
        <div class="work-row">
          <h1 data-title></h1>
          <div class="case-links">
            <a class="work-ticket" data-live hidden target="_blank" rel="noopener noreferrer">${ticket('Live Demo')}</a>
            <a class="work-ticket" data-project-repo target="_blank" rel="noopener">${ticket('Visit GitHub')}</a>
          </div>
        </div>
        <section class="case-stack" aria-labelledby="case-stack-title">
          <h2 id="case-stack-title">Tech Stack</h2>
          <ul></ul>
        </section>
        <p class="case-summary" data-intro></p>
        <section class="case-explanation">
          <h2>How it works</h2>
          <p data-explanation></p>
        </section>
        <section class="case-gallery" aria-label="Project screenshots">
          <div data-hero></div>
          <div data-pictures aria-label="Choose a screenshot"></div>
          <p data-caption aria-live="polite"></p>
        </section>
        <details data-tools><summary>Manage images</summary>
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
        </details>
      </section>
    </div>
    <dialog aria-label="Image preview"><button aria-label="Close preview">×</button><img alt=""></dialog>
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
  const main = $('.work-scroll');
  const gallery = $('.project-gallery');
  const input = $('[data-gallery-input]');
  const status = $('[data-gallery-status]');
  const thumbs = $('[data-gallery-thumbs]');
  const upload = $('[data-gallery-add]');
  const exportButton = $('[data-gallery-export]');
  let selected = PROJECTS[0];
  let currentImage = 0;
  let local = [];
  let published = [];
  let uploading = false;
  const screenshots = () => [...new Map([...local, ...published].map(image => [image.id, image])).values()];
  const projectScreenshots = () => screenshots().filter(image => image.project === selected.name);
  const message = text => { status.textContent = text; };

  let all = false;
  let listScroll = 0;
  let opener;
  const menu = $('.work-head nav');
  const detail = $('.work-case');
  const list = $('.work-list');
  const dialog = $('dialog');
  const listLabel = () => all ? 'All Projects' : 'Projects';

  function toggleMenu(open) {
    menu.hidden = !open;
    $('[data-menu]').setAttribute('aria-expanded', String(open));
  }

  function showList(mode) {
    toggleMenu(false);
    if (mode) all = mode === 'all';
    detail.hidden = true;
    list.hidden = false;
    $('[data-manage]').hidden = true;
    $('[data-back]').textContent = 'Hardik Borse.';
    $('[data-count]').textContent = '';
    $('.work-list h1').innerHTML = all ? '<small>ALL</small>PROJECTS' : 'PROJECTS';
    $('[data-switch] span').textContent = all ? 'Projects' : 'View all work';
    $('.work-grid').classList.toggle('index-view', all);
    main.scrollTop = mode ? 0 : listScroll;
    (mode ? $('[data-switch]') : opener || main).focus({preventScroll:true});
  }

  function selectProject(index) {
    toggleMenu(false);
    if (!list.hidden) {
      listScroll = main.scrollTop;
      opener = document.activeElement;
    }
    selected = PROJECTS[index];
    const story = stories[selected.name];
    currentImage = 0;
    list.hidden = true;
    detail.hidden = false;
    $('[data-manage]').hidden = false;
    $('[data-back]').textContent = '← ' + listLabel();
    $('[data-count]').textContent = (index + 1) + '/' + PROJECTS.length;
    $('[data-title]').textContent = story.title;
    $('.case-stack ul').replaceChildren(...selected.stack.map(technology => {
      const item = document.createElement('li');
      item.textContent = technology;
      return item;
    }));
    $('[data-intro]').textContent = story.intro;
    $('[data-explanation]').textContent = story.explanation;
    const repo = profile + '/' + selected.name;
    $('[data-project-repo]').href = repo;
    const demo = $('[data-live]');
    demo.hidden = !selected.live;
    if (selected.live) demo.href = selected.live;
    else demo.removeAttribute('href');
    $('[data-tools]').open = false;
    message('');
    renderGallery();
    main.scrollTop = 0;
    $('[data-back]').focus({preventScroll:true});
  }

  function showImage(host, project, image) {
    host.replaceChildren();
    const story = stories[project.name];
    if (!image) {
      const poster = document.createElement('span');
      poster.className = 'work-poster';
      poster.dataset.design = project.name;
      poster.innerHTML = `<strong>${story.title}</strong><small>${story.type}</small>`;
      host.append(poster);
      return;
    }
    const img = new Image();
    img.alt = image.name;
    img.src = image.src;
    if (host.matches('.work-cover')) {
      host.append(img);
      return;
    }
    const zoom = document.createElement('button');
    zoom.className = 'work-zoom';
    zoom.append(img);
    zoom.onclick = () => {
      $('dialog img').src = image.src;
      $('dialog img').alt = image.name;
      dialog.showModal();
    };
    host.append(zoom);
  }

  function renderGallery() {
    const allImages = screenshots();
    const cover = project => ({
      src: `assets/projects/${project.name.toLowerCase()}-cover.webp`,
      name: stories[project.name].title + ' — ' + stories[project.name].type
    });
    app.querySelectorAll('.work-cover').forEach((host,i) => showImage(host, PROJECTS[i], cover(PROJECTS[i])));
    const images = allImages.filter(image => image.project === selected.name);
    const slides = images.slice(0, 4);
    if (slides.length < 4 && selected.architectureImage) {
      slides.push({src:selected.architectureImage.cached, name:selected.name + ' architecture'});
    }
    const strip = $('[data-pictures]');
    function preview(index) {
      const item = slides[index];
      showImage($('[data-hero]'), selected, item);
      $('[data-caption]').textContent = item ? (index + 1) + ' / ' + slides.length + '  —  ' + item.name : '';
      [...strip.children].forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)));
    }
    strip.replaceChildren(...slides.map((item,index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', 'Show ' + item.name);
      const thumbnail = new Image();
      thumbnail.src = item.src;
      thumbnail.alt = '';
      button.append(thumbnail);
      button.onclick = () => preview(index);
      return button;
    }));
    preview(currentImage < slides.length ? currentImage : 0);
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
      const addedAt = Date.now();
      images.forEach((image, index) => { image.order = addedAt + index / images.length; });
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

  for (const button of app.querySelectorAll('[data-open-work]')) {
    button.onclick = () => selectProject(Number(button.dataset.openWork));
  }
  $('[data-menu]').onclick = () => toggleMenu(menu.hidden);
  $('[data-back]').onclick = () => showList(detail.hidden ? 'selected' : null);
  $('[data-switch]').onclick = () => showList(all ? 'selected' : 'all');
  $('[data-manage]').onclick = () => {
    toggleMenu(false);
    $('[data-tools]').open = true;
    $('[data-tools] summary').focus();
    main.scrollTop = $('[data-tools]').offsetTop - 75;
  };
  for (const button of menu.querySelectorAll('[data-list]')) {
    button.onclick = () => showList(button.dataset.list);
  }
  dialog.onclick = () => dialog.close();
  app.addEventListener('click', event => {
    if (!event.target.closest('.work-head')) toggleMenu(false);
  });
  app.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      toggleMenu(false);
      $('[data-menu]').focus();
    }
  });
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
        typeof item.src === 'string' && (/^assets\/projects\/[a-z0-9-]+\.(?:webp|png)$/.test(item.src) ||
          imageFormats.some(format => item.src.startsWith(`data:${format};base64,`))));
    }),
    galleryTransaction('readonly', store => store.getAll()).then(images => {
      local = [...new Map([...images, ...local].map(image => [image.id, image])).values()]
        .sort((a,b) => (a.order ?? 0) - (b.order ?? 0));
    })
  ]).then(renderGallery);

  renderGallery();
}
