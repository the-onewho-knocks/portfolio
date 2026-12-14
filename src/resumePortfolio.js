const asset = 'assets/resume/';
const pdf = asset + 'hardik-borse-resume.pdf';
const drive = 'https://drive.google.com/file/d/1lYLePGkHwNY4gmZgWQij2rjYm32K1PNP/view?pli=1';
const github = 'https://github.com/the-onewho-knocks';
const linkedin = 'https://www.linkedin.com/in/hardik-borse-aa7729324/';
const email = 'borsehardik@gmail.com';
const phone = '9370353250';

const contributions = [
  ['ClickHouse', 'clickhouse-go', 'Jul 2026', 'ClickHouse/clickhouse-go/pull/1902',
    'Reworked minimum server-version validation in the official Go client, replacing runtime YAML parsing and removing a path that could panic.'],
  ['Grafana', 'k6', 'Jul 2026', 'grafana/k6/pull/6144',
    'Improved executor cleanup by explicitly cancelling deadline contexts.'],
  ['Apache Software Foundation', 'Apache Iceberg Go', 'Jun 2026', 'apache/iceberg-go/pull/1321',
    'Added Iceberg v3 first-row ID support to manifest writing and expanded compatibility tests. Also fixed equality-delete planning for binary partition values.']
];

const views = [
  ['resume', 'Résumé', 'Résumé Preview', '▤'],
  ['experience', 'Open Source & Education', 'Open Source Contributions & Education', '◈'],
  ['contact', 'Contact', 'Contact', '✉']
];

const downloadPDF = (primary = false) => `<a class="cv-button${primary ? ' cv-primary' : ''}" href="${pdf}" download>↓ Download PDF</a>`;
const profileLink = (url, label) => `<a class="cv-button" href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;

function quickActions() {
  return `<aside class="cv-quick" aria-label="Contact and download shortcuts">
    <h3>Quick actions</h3>
    ${downloadPDF(true)}
    <a class="cv-button" href="mailto:${email}">✉ Direct email</a>
    <button class="cv-button" data-cv-copy="contact">Copy contact details</button>
    ${profileLink(github, 'View GitHub')}
    ${profileLink(linkedin, 'View LinkedIn')}
  </aside>`;
}

export function resumePortfolioHTML() {
  return `<div class="cv-app">
    <aside class="cv-sidebar">
      <div class="cv-profile">
        <img src="${asset}github-avatar.jpg" width="144" height="144" alt="">
        <div><strong>Hardik Borse</strong><span>AI &amp; Data Science student</span></div>
      </div>
      <nav class="cv-nav" aria-label="Portfolio and résumé sections">
        ${views.map(([id, label, title, icon]) => `<button type="button" data-cv-tab="${id}" aria-pressed="${id === 'resume'}"><span aria-hidden="true">${icon}</span>${label}</button>`).join('')}
      </nav>
      <div class="cv-downloads">
        <h3>Quick downloads</h3>
        ${downloadPDF(true)}
        <a class="cv-button" href="${asset}hardik-borse-resume.txt" download>Export as text</a>
      </div>
    </aside>
    <div class="cv-workspace">
      <header class="cv-toolbar">
        <h2 data-cv-title>Résumé Preview</h2>
        <div class="cv-toolbar-actions">
          ${downloadPDF()}
          <button type="button" class="cv-button" data-cv-print>Print</button>
          <button type="button" class="cv-button" data-cv-copy="link">Copy résumé link</button>
        </div>
      </header>
      <div class="cv-content">
        <section data-cv-view="resume" class="cv-with-aside">
          <div class="cv-viewer">
            <div class="cv-viewer-tools" aria-label="Résumé zoom controls">
              <button class="cv-button" data-cv-zoom="-1" aria-label="Zoom out">−</button>
              <button class="cv-button" data-cv-zoom="1" aria-label="Zoom in">+</button>
              <button class="cv-button" data-cv-fit>Fit to width</button>
              <span data-cv-zoom-level>Page 1 of 1</span>
            </div>
            <div class="cv-paper-scroll"><img class="cv-paper" src="${asset}preview.webp" width="1275" height="1650" alt="Hardik Borse’s one-page résumé. A plain-text version is available under Quick downloads."></div>
          </div>
          ${quickActions()}
        </section>
        <section data-cv-view="experience" hidden>
          <section class="cv-panel cv-calendar">
            <div class="cv-panel-title"><h3>GitHub contributions</h3>${profileLink(github, 'GitHub profile')}</div>
            <p data-cv-calendar-summary role="status"></p>
            <div class="cv-heatmap" data-cv-heatmap></div>
            <div class="cv-heatmap-footer">
              <span data-cv-calendar-date></span>
              <span class="cv-legend">Less ${[0,1,2,3,4].map(level => `<i data-level="${level}"></i>`).join('')} More</span>
            </div>
          </section>
          <section class="cv-panel">
            <h3>Open source contributions</h3>
            ${contributions.map(([organization, project, date, url, description]) => `<article class="cv-contribution">
              <div class="cv-panel-title"><h4>${organization}</h4><span>${date}</span></div>
              <a href="https://github.com/${url}" target="_blank" rel="noopener">${project} · PR #${url.split('/').at(-1)} ↗</a>
              <p>${description}</p>
            </article>`).join('')}
          </section>
          <section class="cv-panel cv-education">
            <h3>Education</h3>
            <h4>B.E. Artificial Intelligence and Data Science</h4>
            <p>Dr. D. Y. Patil Institute of Engineering, Management and Research</p>
            <p>Jun 2023 – May 2027 · Pune, Maharashtra</p>
            <p><strong>SGPA</strong> 7.76 / 10</p>
          </section>
        </section>
        <section data-cv-view="contact" class="cv-with-aside" hidden>
          <div class="cv-contact">
            <section class="cv-panel">
              <h3>Direct contact</h3>
              <dl>
                <dt>Email</dt><dd><a href="mailto:${email}">${email}</a><button class="cv-button" data-cv-copy="email" aria-label="Copy email">Copy</button></dd>
                <dt>Phone</dt><dd><a href="tel:${phone}">${phone}</a><button class="cv-button" data-cv-copy="phone" aria-label="Copy phone">Copy</button></dd>
                <dt>Location</dt><dd>Pune, Maharashtra</dd>
              </dl>
              <div class="cv-contact-links">${profileLink(github, 'GitHub')}${profileLink(linkedin, 'LinkedIn')}</div>
            </section>
            <form class="cv-panel cv-message">
              <h3>Write a message</h3>
              <label>Name <input name="name" autocomplete="name" required maxlength="100"></label>
              <label>Company <input name="company" autocomplete="organization" maxlength="120"></label>
              <label>Email <input name="email" type="email" autocomplete="email" required maxlength="180"></label>
              <label>Message <textarea name="message" rows="4" required maxlength="1200"></textarea></label>
              <button type="submit" class="cv-button cv-primary">Open email draft</button>
            </form>
          </div>
          ${quickActions()}
        </section>
      </div>
      <p class="cv-status" data-cv-status role="status"></p>
    </div>
  </div>`;
}

function renderContributionGraph(win, calendar) {
  const origin = new Date(`${calendar.start}T00:00:00Z`);
  const firstDay = origin.getUTCDay();
  const dateLabel = new Intl.DateTimeFormat('en-GB', {dateStyle:'medium', timeZone:'UTC'});
  const monthLabel = new Intl.DateTimeFormat('en', {month:'short', timeZone:'UTC'});
  const months = [];
  const cells = calendar.days.map(([level, count], index) => {
    const date = new Date(origin.getTime() + index * 86400000);
    const x = 28 + Math.floor((index + firstDay) / 7) * 12;
    const y = 21 + ((index + firstDay) % 7) * 12;
    if (date.getUTCDate() === 1) months.push({x, label:monthLabel.format(date)});
    return `<rect data-level="${level}" x="${x}" y="${y}" width="10" height="10" rx="2"><title>${count} ${count === 1 ? 'contribution' : 'contributions'} on ${dateLabel.format(date)}</title></rect>`;
  });
  const width = 30 + Math.ceil((calendar.days.length + firstDay) / 7) * 12;
  const total = calendar.days.reduce((sum, [, count]) => sum + count, 0);
  const active = calendar.days.filter(([, count]) => count > 0).length;
  win.querySelector('[data-cv-calendar-summary]').textContent =
    `${total.toLocaleString()} contributions · ${active} active days · past year`;
  win.querySelector('[data-cv-heatmap]').innerHTML = `
    <svg viewBox="0 0 ${width} 108" role="img" aria-label="GitHub contribution heatmap, weeks across and weekdays down">
      ${months.map(({x,label}) => `<text x="${x}" y="12">${label}</text>`).join('')}
      <text x="0" y="41">Mon</text><text x="0" y="65">Wed</text><text x="0" y="89">Fri</text>
      ${cells.join('')}
    </svg>`;
  win.querySelector('[data-cv-calendar-date]').textContent =
    `${dateLabel.format(origin)} – ${dateLabel.format(new Date(`${calendar.end}T00:00:00Z`))} · GitHub snapshot`;
}

export function mountResumePortfolio(win) {
  const status = win.querySelector('[data-cv-status]');
  const page = win.querySelector('.cv-paper');
  const tabs = [...win.querySelectorAll('[data-cv-tab]')];
  const sections = [...win.querySelectorAll('[data-cv-view]')];
  const calendarSummary = win.querySelector('[data-cv-calendar-summary]');
  const controller = new AbortController();
  let zoom = 1;
  let calendarRequested = false;
  let printPage;
  const clearPrint = () => { printPage?.remove(); printPage = null; };

  tabs.forEach(tab => tab.addEventListener('click', () => {
    const view = tab.dataset.cvTab;
    tabs.forEach(button => button.setAttribute('aria-pressed', String(button === tab)));
    sections.forEach(section => { section.hidden = section.dataset.cvView !== view; });
    win.querySelector('[data-cv-title]').textContent = views.find(([id]) => id === view)[2];
    win.querySelector('.cv-content').scrollTop = 0;
    status.textContent = '';
    if (view !== 'experience' || calendarRequested) return;
    calendarRequested = true;
    calendarSummary.textContent = 'Loading contributions…';
    fetch(asset + 'contributions.json', {signal:controller.signal})
      .then(response => {
        if (!response.ok) throw new Error('Contribution calendar unavailable');
        return response.json();
      }).then(calendar => renderContributionGraph(win, calendar))
      .catch(() => {
        if (controller.signal.aborted) return;
        calendarRequested = false;
        calendarSummary.textContent = 'Contribution data unavailable. View the calendar on GitHub.';
      });
  }));

  function setZoom(next) {
    zoom = Math.max(.5, Math.min(2, next));
    if (zoom === 1) page.style.removeProperty('width');
    else page.style.width = `${Math.floor(Math.min(570, page.parentElement.clientWidth - 28) * zoom)}px`;
    win.querySelector('[data-cv-zoom-level]').textContent = `Page 1 of 1${zoom === 1 ? '' : ` · ${Math.round(zoom * 100)}%`}`;
    win.querySelector('[data-cv-zoom="-1"]').disabled = zoom === .5;
    win.querySelector('[data-cv-zoom="1"]').disabled = zoom === 2;
  }
  win.querySelectorAll('[data-cv-zoom]').forEach(button =>
    button.addEventListener('click', () => setZoom(zoom + Number(button.dataset.cvZoom) * .25)));
  win.querySelector('[data-cv-fit]').addEventListener('click', () => setZoom(1));

  const copyValues = {link:drive, email, phone, contact:`Hardik Borse\n${email}\n${phone}\n${github}\n${linkedin}`};
  win.querySelectorAll('[data-cv-copy]').forEach(button => button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyValues[button.dataset.cvCopy]);
      status.textContent = button.dataset.cvCopy === 'link' ? 'Résumé link copied.' : 'Copied to clipboard.';
    } catch {
      status.textContent = 'Clipboard unavailable. Select the contact information to copy it.';
    }
  }));

  win.querySelector('[data-cv-print]').addEventListener('click', async () => {
    if (printPage) return;
    printPage = document.createElement('img');
    printPage.className = 'cv-print-page';
    printPage.src = page.src;
    printPage.alt = page.alt;
    document.body.append(printPage);
    try {
      await printPage.decode();
      if (!controller.signal.aborted) window.print();
    } catch {
      status.textContent = 'Print preview unavailable. Open the downloaded PDF to print it.';
    } finally {
      clearPrint();
    }
  });

  win.querySelector('.cv-message').addEventListener('submit', event => {
    event.preventDefault();
    const details = new FormData(event.currentTarget);
    const company = details.get('company').trim();
    const subject = `Portfolio enquiry from ${details.get('name')}${company ? ` at ${company}` : ''}`;
    const body = `${details.get('message')}\n\nReply to ${details.get('email')}`;
    location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  return () => { controller.abort(); clearPrint(); };
}
