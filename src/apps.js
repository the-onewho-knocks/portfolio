import { resumePortfolioHTML, mountResumePortfolio } from './resumePortfolio.js';
import { sysmonWindowHTML, mountSysmon } from './sysmon.js';
import { REPOS, SKILLS, RESUME } from '../data.js';
import { BREEZE, GLYPHS, ICONS, iconInstance } from './icons.js';
import { notify } from './notifications.js';
import { mountTerminal, termWindowHTML } from './terminal.js';
import { desktop, toggleApp } from './windowManager.js';
import { projectsIcon, portfolioProjectsHTML, mountPortfolioProjects } from './projects.js';
import {
  browserWindowHTML, mountBrowser, clockWindowHTML, mountClock,
  captureWindowHTML, mountCapture, lmStudioWindowHTML
} from './desktopApps.js';

/* Helper functions for Resume formatting */
const rcIc = p => `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const rcLink = (url, txt) => `<a class="rc-link" href="${url}" target="_blank" rel="noopener">${txt}</a>`;
const rcRow = (l, r, cls) => `<div class="rc-row ${cls||''}"><span>${l}</span><span>${r}</span></div>`;
const rcPts = pts => `<ul class="rc-pts">${pts.map(p => `<li>${p}</li>`).join('')}</ul>`;

/* =========================================================
   DOLPHIN FILE MANAGER (Matches Screenshot 3)
   ========================================================= */

const FS_DATA = {
  "backend": {
    path: ["Home", "project-gng", "researchmate", "backend"],
    folders: ["app", "config", "data", "scripts", "tests", "training"],
    files: [
      { name: "Dockerfile", type: "docker", size: "348 B", date: "Nov 17 21:30" },
      { name: "pyproject.toml", type: "toml", size: "482 B", date: "Nov 17 21:32" },
      { name: "requirements.txt", type: "text", size: "296 B", date: "Nov 17 21:35" }
    ]
  },
  "researchmate": {
    path: ["Home", "project-gng", "researchmate"],
    folders: ["backend", "frontend", "docs", ".github"],
    files: [
      { name: "README.md", type: "markdown", size: "4.2 KiB", date: "Nov 16 18:20" },
      { name: "docker-compose.yml", type: "docker", size: "860 B", date: "Nov 16 19:10" },
      { name: ".gitignore", type: "text", size: "120 B", date: "Nov 15 12:00" }
    ]
  },
  "project-gng": {
    path: ["Home", "project-gng"],
    folders: ["researchmate", "PipelineForge", "HexaFinance", "grid-wars", "no-as-a-service-in-go", "finance-sentiment-analysis", "CodeSage", "KalshiX", "tokenscope"],
    files: [
      { name: "notes.txt", type: "text", size: "1.1 KiB", date: "Nov 14 09:15" },
      { name: "workspace.json", type: "json", size: "540 B", date: "Nov 12 14:00" }
    ]
  },
  "Home": {
    path: ["Home"],
    folders: ["project-gng", "Desktop", "Documents", "Downloads", "Music", "Pictures", "Videos"],
    files: [
      { name: "about.md", type: "markdown", size: "1.8 KiB", date: "Nov 17 21:40" },
      { name: "resume.pdf", type: "pdf", size: "84 KiB", date: "Jul 24 16:30" }
    ]
  }
};

const FILE_CONTENTS = {
  "Dockerfile": `# ResearchMate AI Backend Container
FROM python:3.12-slim AS runtime

WORKDIR /app
ENV PYTHONUNBUFFERED=1 \\
    PYTHONDONTWRITEBYTECODE=1

RUN apt-get update && apt-get install -y --no-install-recommends \\
    curl libpq-dev gcc && \\
    rm -rf /var/lib/apt/lists/*

COPY pyproject.toml requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]`,

  "pyproject.toml": `[project]
name = "researchmate-backend"
version = "0.2.0"
description = "Multi-agent academic research assistant backend powered by FastAPI & LangGraph"
authors = [{ name = "Hardik Borse", email = "borsehardik@gmail.com" }]
license = { text = "MIT" }
requires-python = ">=3.11"

dependencies = [
    "fastapi>=0.115.0",
    "uvicorn[standard]>=0.30.0",
    "langgraph>=0.2.20",
    "langchain-core>=0.3.15",
    "pydantic>=2.9.2",
    "asyncpg>=0.29.0",
    "pgvector>=0.3.2",
    "redis>=5.0.8",
    "httpx>=0.27.2",
]

[build-system]
requires = ["setuptools>=61.0"]
build-backend = "setuptools.build_meta"`,

  "requirements.txt": `fastapi>=0.115.0
uvicorn[standard]>=0.30.0
langgraph>=0.2.20
langchain-core>=0.3.15
asyncpg>=0.29.0
pgvector>=0.3.2
pydantic>=2.9.2
pytest>=8.3.0
httpx>=0.27.0
numpy>=1.26.0`,

  "about.md": `# Hardik Borse
**Backend & AI systems engineer** · Pune, India
I build distributed systems in Go and Python, and stress-test them under concurrent real-world load.
GitHub: https://github.com/the-onewho-knocks`,

  "README.md": `# ResearchMate
Intelligent multi-agent academic assistant for research paper indexing, semantic vector retrieval (pgvector), and synthesis.`
};

export function projectsWindowHTML(){
  return `<div class="dolphin-wrap">
    <!-- Menu Bar -->
    <div class="dolphin-menubar">
      <span>File</span>
      <span>Edit</span>
      <span>View</span>
      <span>Go</span>
      <span>Tools</span>
      <span>Settings</span>
      <span>Help</span>
    </div>

    <!-- Navigation & Breadcrumb Toolbar -->
    <div class="dolphin-toolbar">
      <div class="dolphin-nav-btns">
        <button class="dnav-btn" id="dBack" title="Back">‹</button>
        <button class="dnav-btn dis" id="dFwd" title="Forward">›</button>
        <button class="dnav-btn" id="dUp" title="Up">↑</button>
      </div>

      <div class="dolphin-breadcrumbs" id="dBreadcrumbs">
        <span class="dcrumb" data-target="Home">Home</span>
        <span class="dsep">›</span>
        <span class="dcrumb" data-target="project-gng">project-gng</span>
        <span class="dsep">›</span>
        <span class="dcrumb" data-target="researchmate">researchmate</span>
        <span class="dsep">›</span>
        <span class="dcrumb active" data-target="backend">backend</span>
      </div>

      <div class="dolphin-tools">
        <button class="dtool-btn" id="dSplit" aria-pressed="false" title="Toggle file preview">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><path d="M1 2h6v12H1zM9 2h6v12H9z"/></svg> Preview
        </button>
        <button class="dtool-btn" id="dSearchToggle" title="Filter files">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="7" cy="7" r="5"/><line x1="11" y1="11" x2="15" y2="15"/></svg>
        </button>
      </div>
    </div>

    <input id="dSearch" class="dolphin-search" type="search" aria-label="Filter files in this folder" placeholder="Filter this folder…" hidden>
    <!-- Main Content: Sidebar + File Area -->
    <div class="dolphin-body">
      <!-- Places / Devices Sidebar -->
      <div class="dolphin-sidebar">
        <div class="dside-group">
          <div class="dside-title">Places</div>
          <div class="dside-item active" data-folder="Home"><span class="dside-ic">${BREEZE.placesHome}</span> Home</div>
          <div class="dside-item" data-folder="Desktop"><span class="dside-ic">${BREEZE.placesDesktop}</span> Desktop</div>
          <div class="dside-item" data-folder="Documents"><span class="dside-ic">${BREEZE.placesDocuments}</span> Documents</div>
          <div class="dside-item" data-folder="Downloads"><span class="dside-ic">${BREEZE.placesDownloads}</span> Downloads</div>
          <div class="dside-item" data-folder="Music"><span class="dside-ic">${BREEZE.placesMusic}</span> Music</div>
          <div class="dside-item" data-folder="Pictures"><span class="dside-ic">${BREEZE.placesPictures}</span> Pictures</div>
          <div class="dside-item" data-folder="Videos"><span class="dside-ic">${BREEZE.placesVideos}</span> Videos</div>
          <div class="dside-item" data-folder="Wastebin"><span class="dside-ic">${BREEZE.placesTrash}</span> Wastebin</div>
        </div>

        <div class="dside-group">
          <div class="dside-title">Remote</div>
          <div class="dside-item" data-folder="Network"><span class="dside-ic">${BREEZE.placesNetwork}</span> Network</div>
        </div>

        <div class="dside-group">
          <div class="dside-title">Recent</div>
          <div class="dside-item" data-folder="Recent Files"><span class="dside-ic">${iconInstance(BREEZE.folder)}</span> Recent Files</div>
          <div class="dside-item" data-folder="Recent Locations"><span class="dside-ic">${iconInstance(BREEZE.folder)}</span> Recent Locations</div>
        </div>

        <div class="dside-group">
          <div class="dside-title">Devices</div>
          <div class="dside-item"><span class="dside-ic">${BREEZE.placesDisk}</span> LAPTOP-76K5MCIG OS 24-01-2026</div>
          <div class="dside-item"><span class="dside-ic">${BREEZE.placesDisk}</span> fedora-boot</div>
          <div class="dside-item"><span class="dside-ic">${BREEZE.placesDisk}</span> fedora-root</div>
          <div class="dside-item"><span class="dside-ic">${BREEZE.placesDisk}</span> RESTORE</div>
        </div>
      </div>

      <!-- File Grid Area -->
      <div class="dolphin-files-col">
        <div class="dolphin-file-grid" id="dFileGrid"></div>
      </div>
      <pre class="dolphin-preview" hidden aria-label="File preview">Select a file to preview it.</pre>
    </div>

    <!-- Status Bar -->
    <div class="dolphin-statusbar">
      <span id="dStatusText">6 folders, 3 files (1.1 KiB)</span>
      <div class="dstatus-right">
        <input type="range" class="dzoom-slider" min="60" max="140" value="95">
      </div>
    </div>
  </div>`;
}

export function mountProjects(win){
  let currentFolder = "backend";
  const history = [currentFolder];
  let historyIndex = 0;
  const grid = win.querySelector('#dFileGrid');
  const crumbs = win.querySelector('#dBreadcrumbs');
  const status = win.querySelector('#dStatusText');
  const backBtn = win.querySelector('#dBack');
  const forward = win.querySelector('#dFwd');
  const search = win.querySelector('#dSearch');
  const preview = win.querySelector('.dolphin-preview');
  const split = win.querySelector('#dSplit');

  function navigate(folder) {
    if (!FS_DATA[folder] || folder === currentFolder) return;
    history.splice(historyIndex + 1, history.length, folder);
    historyIndex++;
    render(folder);
  }

  function filter() {
    const query = search.value.trim().toLowerCase();
    grid.querySelectorAll('.dfile-item').forEach(item => {
      item.hidden = !item.textContent.trim().toLowerCase().includes(query);
    });
  }
  const upBtn = win.querySelector('#dUp');
  const zoomSlider = win.querySelector('.dzoom-slider');

  function render(folderName){
    const data = FS_DATA[folderName] || FS_DATA["backend"];
    currentFolder = folderName;
    win.querySelector('.ttitle').textContent = `${folderName} — Dolphin`;
    backBtn.disabled = historyIndex === 0;
    forward.disabled = historyIndex === history.length - 1;
    backBtn.classList.toggle('dis', backBtn.disabled);
    forward.classList.toggle('dis', forward.disabled);
    search.value = '';
    preview.textContent = 'Select a file to preview it.';

    // Update breadcrumbs
    crumbs.innerHTML = data.path.map((p, idx)=>{
      const isLast = idx === data.path.length - 1;
      return `<span class="dcrumb ${isLast?'active':''}" data-target="${p}">${p}</span>${!isLast?'<span class="dsep">›</span>':''}`;
    }).join("");

    crumbs.querySelectorAll('.dcrumb').forEach(c=>{
      c.addEventListener('click', ()=>navigate(c.dataset.target));
    });

    // Render items
    let html = "";
    // Folders
    data.folders.forEach(f=>{
      html += `<div class="dfile-item folder" data-folder="${f}">
        <div class="dfile-icon">${iconInstance(BREEZE.folder)}</div>
        <div class="dfile-name">${f}</div>
      </div>`;
    });
    // Files
    (data.files || []).forEach(f=>{
      let ic = BREEZE.fileText;
      if(f.type === 'docker') ic = BREEZE.fileDocker;
      else if(f.type === 'toml') ic = BREEZE.fileToml;
      else if(f.type === 'python') ic = BREEZE.filePython;
      
      html += `<div class="dfile-item file" data-file="${f.name}">
        <div class="dfile-icon">${iconInstance(ic)}</div>
        <div class="dfile-name">${f.name}</div>
      </div>`;
    });

    grid.innerHTML = html;
    status.textContent = `${data.folders.length} folders, ${(data.files||[]).length} files (1.1 KiB)`;

    // Attach listeners
    grid.querySelectorAll('.dfile-item.folder').forEach(el=>{
      el.addEventListener('dblclick', ()=>{
        const target = el.dataset.folder;
        if(FS_DATA[target]) navigate(target);
        else notify('Directory empty', `${target}/ contains module files`, 'Dolphin');
      });
      el.addEventListener('click', ()=>{
        grid.querySelectorAll('.dfile-item').forEach(x=>x.classList.remove('selected'));
        el.classList.add('selected');
      });
    });

    grid.querySelectorAll('.dfile-item.file').forEach(el=>{
      el.addEventListener('dblclick', ()=>showFileModal(win, el.dataset.file));
      el.addEventListener('click', ()=>{
        grid.querySelectorAll('.dfile-item').forEach(x=>x.classList.remove('selected'));
        el.classList.add('selected');
        preview.textContent = FILE_CONTENTS[el.dataset.file] ?? 'This file has no preview.';
      });
    });
  }

  function showFileModal(w, filename){
    const content = FILE_CONTENTS[filename] || `# ${filename}\nFile content preview not available.`;
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `<div class="modal code-modal">
      <div class="modal-hdr">
        <span>${filename} — Kate Editor</span>
        <button class="mclose-btn" data-close>✕</button>
      </div>
      <pre class="modal-code"><code>${escapeHTML(content)}</code></pre>
      <div class="modal-actions">
        <button class="btn btn-accent" data-close>Close</button>
      </div>
    </div>`;
    w.querySelector('.wbody').appendChild(overlay);
    overlay.addEventListener('click', e=>{ if(e.target === overlay) overlay.remove(); });
    overlay.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click', ()=>overlay.remove()));
  }

  function escapeHTML(str){
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  // Sidebar clicks
  win.querySelectorAll('.dside-item[data-folder]').forEach(item=>{
    item.addEventListener('click', ()=>{
      win.querySelectorAll('.dside-item').forEach(x=>x.classList.remove('active'));
      item.classList.add('active');
      const target = item.dataset.folder;
      if(FS_DATA[target]) navigate(target);
      else notify("Place unavailable", "This portfolio shows selected project folders.", "Dolphin");
    });
  });

  upBtn.addEventListener('click', ()=>{
    const cur = FS_DATA[currentFolder];
    if(cur && cur.path.length > 1){
      const parent = cur.path[cur.path.length - 2];
      navigate(parent);
    }
  });

  backBtn.addEventListener('click', () => render(history[--historyIndex]));
  forward.addEventListener('click', () => render(history[++historyIndex]));
  search.addEventListener('input', filter);
  win.querySelector('#dSearchToggle').addEventListener('click', () => {
    search.hidden = !search.hidden;
    if (search.hidden) { search.value = ''; filter(); }
    else search.focus();
  });
  split.addEventListener('click', () => {
    preview.hidden = !preview.hidden;
    split.setAttribute('aria-pressed', String(!preview.hidden));
    split.classList.toggle('active', !preview.hidden);
  });

  zoomSlider.addEventListener('input', e=>{
    grid.style.setProperty('--item-size', e.target.value + 'px');
  });

  render("backend");
}

/* =========================================================
   PGADMIN 4 APP (Database Tool)
   ========================================================= */
export function pgadminWindowHTML(){
  return `<div class="pga-wrap">
    <div class="pga-topbar">
      <span class="pga-logo">${BREEZE.pgadmin}</span>
      <b>pgAdmin 4 (PostgreSQL 16.2)</b>
      <div class="pga-actions">
        <button class="pga-btn run" id="pgaRun">▶ Execute (F5)</button>
        <button class="pga-btn" id="pgaClear">Clear</button>
      </div>
    </div>
    <div class="pga-main">
      <div class="pga-tree">
        <div class="pga-titem">🗄️ Servers (1)</div>
        <div class="pga-titem sub">🐘 PostgreSQL 16</div>
        <div class="pga-titem sub2">📁 Databases (2)</div>
        <div class="pga-titem sub3 active">📦 researchmate_db</div>
        <div class="pga-titem sub4">📊 Tables: research_papers (12.4k)</div>
        <div class="pga-titem sub4">📊 Tables: embeddings_index</div>
        <div class="pga-titem sub3">📦 hexafinance_db</div>
      </div>
      <div class="pga-editor-col">
        <div class="pga-sql-box">
          <div class="pga-editor-title">Query Tool - [researchmate_db on PostgreSQL 16]</div>
          <textarea class="pga-sql-input" id="pgaSql">SELECT id, title, authors, year, citations, 
       ROUND((1 - (embedding <=> '[0.042, -0.015, 0.129, ...]'::vector))::numeric, 4) AS cosine_similarity
FROM research_papers 
WHERE status = 'indexed' AND year >= 2024
ORDER BY cosine_similarity DESC 
LIMIT 5;</textarea>
        </div>
        <div class="pga-results-box">
          <div class="pga-results-hdr">Data Output (5 rows returned in 14 ms)</div>
          <div class="pga-table-wrap">
            <table class="pga-table">
              <thead>
                <tr>
                  <th>id</th>
                  <th>title</th>
                  <th>authors</th>
                  <th>year</th>
                  <th>citations</th>
                  <th>cosine_similarity</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1042</td>
                  <td>Attention Is All You Need: Scaling Distributed MoE</td>
                  <td>Vaswani et al.</td>
                  <td>2024</td>
                  <td>142</td>
                  <td><b style="color:#10b981">0.9412</b></td>
                </tr>
                <tr>
                  <td>1088</td>
                  <td>LangGraph: Multi-Agent State Orchestration</td>
                  <td>Chase, H. et al.</td>
                  <td>2024</td>
                  <td>89</td>
                  <td><b style="color:#10b981">0.9128</b></td>
                </tr>
                <tr>
                  <td>1105</td>
                  <td>FastAPI Async Engine High-Throughput Benchmarks</td>
                  <td>Ramírez, S.</td>
                  <td>2025</td>
                  <td>64</td>
                  <td><b style="color:#10b981">0.8845</b></td>
                </tr>
                <tr>
                  <td>1192</td>
                  <td>Hexagonal Architecture in Cloud Microservices</td>
                  <td>Cockburn, A.</td>
                  <td>2024</td>
                  <td>51</td>
                  <td><b style="color:#10b981">0.8670</b></td>
                </tr>
                <tr>
                  <td>1240</td>
                  <td>Zero-Copy Asynchronous Queuing with RabbitMQ</td>
                  <td>Borse, H.</td>
                  <td>2026</td>
                  <td>38</td>
                  <td><b style="color:#10b981">0.8520</b></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}
export function mountPgAdmin(win){
  const runBtn = win.querySelector('#pgaRun');
  runBtn.addEventListener('click', ()=>{
    notify('Query executed', 'Query returned 5 rows in 12 msec successfully.', 'pgAdmin 4');
  });
}

/* =========================================================
   VISUAL STUDIO CODE APP
   ========================================================= */
export function vscodeWindowHTML(){
  return `<div class="vsc-wrap">
    <nav class="vsc-explorer" aria-label="ResearchMate files">
      <div class="vsc-exp-title">RESEARCHMATE / BACKEND</div>
      ${['main.py','Dockerfile','pyproject.toml','requirements.txt','README.md'].map((name, index) =>
        `<button class="vsc-tree-item file ${index === 0 ? 'active' : ''}" data-source="${name}" aria-pressed="${index === 0}">${name}</button>`).join('')}
    </nav>
    <div class="vsc-editor-col">
      <div class="vsc-tabs"><div class="vsc-tab active">main.py</div></div>
      <div class="vsc-code-area">
        <div class="vsc-gutters">
          ${Array.from({length:22}, (_,i)=>`<div>${i+1}</div>`).join('')}
        </div>
        <pre class="vsc-code"><code><span class="kw">from</span> fastapi <span class="kw">import</span> FastAPI, Depends, HTTPException
<span class="kw">from</span> fastapi.middleware.cors <span class="kw">import</span> CORSMiddleware
<span class="kw">from</span> app.rag_pipeline <span class="kw">import</span> ResearchPipeline

app = FastAPI(
    title=<span class="str">"ResearchMate API"</span>,
    description=<span class="str">"Multi-Agent Academic Paper Research Engine"</span>,
    version=<span class="str">"0.2.0"</span>,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[<span class="str">"*"</span>],
    allow_credentials=<span class="kw">True</span>,
    allow_methods=[<span class="str">"*"</span>],
    allow_headers=[<span class="str">"*"</span>],
)

pipeline = ResearchPipeline()

<span class="dec">@app.get</span>(<span class="str">"/api/v1/research/query"</span>)
<span class="kw">async def</span> <span class="fn">execute_query</span>(query: <span class="typ">str</span>, top_k: <span class="typ">int</span> = <span class="num">5</span>):
    <span class="str">"""Synthesize academic answers across indexed papers."""</span>
    results = <span class="kw">await</span> pipeline.search_and_summarize(query, top_k=top_k)
    <span class="kw">return</span> results</code></pre>
      </div>
      <div class="editor-footer"><a href="${REPOS[0].url}" target="_blank" rel="noopener">Repository ↗</a><span>Read-only preview</span></div>
    </div>
  </div>`;
}
export function mountVSCode(win) {
  const code = win.querySelector('.vsc-code code');
  const original = code.innerHTML;
  const links = [...win.querySelectorAll('[data-source]')];
  links.forEach(button => button.addEventListener('click', () => {
    const filename = button.dataset.source;
    if (filename === 'main.py') code.innerHTML = original;
    else code.textContent = FILE_CONTENTS[filename];
    const lines = code.textContent.split('\n');
    win.querySelector('.vsc-gutters').replaceChildren(...lines.map((_, index) => {
      const number = document.createElement('div');
      number.textContent = index + 1;
      return number;
    }));
    win.querySelector('.vsc-tab').textContent = filename;
    links.forEach(link => {
      link.classList.toggle('active', link === button);
      link.setAttribute('aria-pressed', String(link === button));
    });
  }));
}

/* =========================================================
   DISCOVER APP (Software Center)
   ========================================================= */
export function discoverWindowHTML(){
  const pkgs = [
    { name: "Go (Golang)", ver: "1.23.2", desc: "Core language for distributed microservices & systems.", cat: "Development" },
    { name: "Python", ver: "3.12.6", desc: "Data pipelines, FastAPI, LangGraph & PyTorch models.", cat: "Development" },
    { name: "PostgreSQL", ver: "16.4", desc: "Advanced SQL database with pgvector semantic search.", cat: "Databases" },
    { name: "RabbitMQ", ver: "3.13.0", desc: "Robust asynchronous message broker for job queues.", cat: "Infrastructure" },
    { name: "Docker & Podman", ver: "27.1.1", desc: "Container virtualization & reproducible runtimes.", cat: "Infrastructure" },
    { name: "Fedora Linux", ver: "44", desc: "Workstation OS with KDE Plasma.", cat: "System" }
  ];
  return `<div class="plasma-app discover-app">
    <nav class="plasma-nav" aria-label="Package categories">
      ${['All packages', ...new Set(pkgs.map(pkg => pkg.cat))].map((category, index) =>
        `<button class="plasma-nav-button" data-package-category="${category}" aria-pressed="${index === 0}">${category}</button>`).join('')}
    </nav>
    <div class="plasma-main">
      <h2 class="app-heading">Engineering toolchain</h2>
      <div class="package-list">
        <input type="search" aria-label="Find a package" placeholder="Find a package…">
        ${pkgs.map(pkg => `<article data-package="${pkg.cat}">
          <div><b>${pkg.name}</b><p>${pkg.desc}</p></div><small>${pkg.ver}</small>
        </article>`).join('')}
        <p data-package-empty hidden>No matching packages</p>
      </div>
    </div>
  </div>`;
}

function mountDiscover(win) {
  const search = win.querySelector('input[type="search"]');
  const groups = [...win.querySelectorAll('[data-package-category]')];
  const packages = [...win.querySelectorAll('[data-package]')];
  let category = groups[0];
  function filter() {
    const query = search.value.trim().toLowerCase();
    packages.forEach(pkg => {
      pkg.hidden = (category !== groups[0] && category.dataset.packageCategory !== pkg.dataset.package)
        || !pkg.textContent.toLowerCase().includes(query);
    });
    win.querySelector('[data-package-empty]').hidden = packages.some(pkg => !pkg.hidden);
  }
  search.addEventListener('input', filter);
  groups.forEach(group => group.addEventListener('click', () => {
    category = group;
    groups.forEach(button => button.setAttribute('aria-pressed', String(button === group)));
    filter();
  }));
}

/* =========================================================
   KCALC APP
   ========================================================= */
export function kcalcWindowHTML(){
  return `<div class="pad kcalc-wrap" style="max-width:320px;margin:auto;">
    <div class="kcalc-display" id="kcDisp">0</div>
    <div class="kcalc-grid">
      <button class="kc-b op">C</button><button class="kc-b op">±</button><button class="kc-b op">%</button><button class="kc-b op fn">÷</button>
      <button class="kc-b">7</button><button class="kc-b">8</button><button class="kc-b">9</button><button class="kc-b op fn">×</button>
      <button class="kc-b">4</button><button class="kc-b">5</button><button class="kc-b">6</button><button class="kc-b op fn">−</button>
      <button class="kc-b">1</button><button class="kc-b">2</button><button class="kc-b">3</button><button class="kc-b op fn">+</button>
      <button class="kc-b zero">0</button><button class="kc-b">.</button><button class="kc-b eq">=</button>
    </div>
  </div>`;
}
export function mountKCalc(win){
  const disp = win.querySelector('#kcDisp');
  let cur = "0";
  win.querySelectorAll('.kc-b').forEach(b=>{
    b.addEventListener('click', ()=>{
      const txt = b.textContent;
      if(txt === 'C') cur = "0";
      else if(txt === '='){
        try { cur = String(eval(cur.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-'))); } catch(e){ cur = "Error"; }
      } else {
        if(cur === "0" && !isNaN(txt)) cur = txt;
        else cur += txt;
      }
      disp.textContent = cur;
    });
  });
}

/* =========================================================
   EXISTING APP WINDOW CONTENT (Kate, Skills, Resume, etc.)
   ========================================================= */
export function aboutWindowHTML(){
  const L=[
    '# Hardik Borse',
    '',
    '**Backend & AI systems engineer** · Pune, India',
    '',
    'I build distributed systems for fun and',
    'stress-test them in production — an AI',
    'student learning to think in systems.',
    '',
    '## What I build',
    '- Go services, clean / hexagonal architecture',
    '- Python AI services (FastAPI, LangGraph, pgvector)',
    '- Async pipelines (RabbitMQ, PostgreSQL, worker pools)',
    '- Open-source contributions to ClickHouse, Grafana k6, Apache Iceberg',
    '',
    '## Status',
    'Open to SWE and AI/ML engineering internships and early-career roles.',
    '',
    '[github.com/the-onewho-knocks](https://github.com/the-onewho-knocks)'
  ];
  const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const hl=l=>{
    if(l.startsWith('# ')) return '<span class="k-h1">'+esc(l)+'</span>';
    if(l.startsWith('## ')) return '<span class="k-h2">'+esc(l)+'</span>';
    let s=esc(l);
    s=s.replace(/\*\*(.+?)\*\*/g,'<span class="k-b">**$1**</span>');
    s=s.replace(/^- /,'<span class="k-li">- </span>');
    s=s.replace(/\[(.+?)\]\((.+?)\)/g,'<span class="k-br">[</span><a class="k-a" href="$2" target="_blank" rel="noopener">$1</a><span class="k-br">]($2)</span>');
    return s;
  };
  return `<div class="kate">
    <div class="kate-tabs">
      <div class="kt active">about.md <i>✕</i></div>
      <div class="kt" data-open="skills">skills.json</div>
      <div class="kt" data-open="resume">resume.pdf</div>
    </div>
    <div class="kate-body">
      <div class="kate-gutter">${L.map((_,i)=>`<div class="${i===0?'cur':''}">${i+1}</div>`).join('')}</div>
      <div class="kate-code">${L.map((l,i)=>`<div class="${i===0?'cur':''}">${l?hl(l):'&nbsp;'}</div>`).join('')}</div>
    </div>
    <div class="kate-status">
      <span>Line 1, Column 1</span><span>INSERT</span><span>Soft Tabs: 4</span><span>UTF-8</span><span>LF</span><span>Markdown</span>
    </div>
  </div>`;
}
export function mountKate(win){
  win.querySelectorAll('[data-open]').forEach(el=>el.addEventListener('click',()=>toggleApp(el.dataset.open,true)));
}

export function skillsWindowHTML(){
  let html = `<div class="pad"><h2 class="wh">Skills &amp; Tech Stack</h2><div class="lede">Technologies used across production systems, personal projects, and open source.</div>`;
  for(const [group, items] of Object.entries(SKILLS)){
    html += `<h3 class="wh">${group}</h3><div class="tagrow">${items.map(i=>`<span class="tag">${i}</span>`).join("")}</div>`;
  }
  html += `</div>`;
  return html;
}

export function barRows(items,max){
  return items.map(([l,v,c])=>`<div class="br"><span>${l}</span><div><i style="width:${Math.round(v/max*100)}%;background:${c||'var(--accent)'}"></i></div><b>${v}</b></div>`).join('');
}
export function starBars(){
  const a=REPOS.slice().sort((x,y)=>y.stars-x.stars);
  return barRows(a.map(x=>[x.name,x.stars,x.color]),a[0].stars||1);
}
export function langBars(){
  const m={};
  REPOS.forEach(x=>{ m[x.lang]=m[x.lang]||[0,x.color]; m[x.lang][0]++; });
  return barRows(Object.entries(m).map(([k,v])=>[k,v[0],v[1]]),Math.max(...Object.values(m).map(v=>v[0])));
}

export function openSourceWindowHTML(){
  return `<div class="pad">
    <h2 class="wh">Open Source Contributions</h2>
    <div class="lede">Active contributor to major open-source infrastructure projects: ClickHouse, Grafana (k6), and Apache Iceberg. All personal projects are built in the open.</div>
    <div class="statgrid">
      <div class="stat"><b>39</b><span>Public repos</span></div>
      <div class="stat"><b>57</b><span>Total stars</span></div>
      <div class="stat"><b>3</b><span>Major OSS PRs merged</span></div>
      <div class="stat"><b>19</b><span>Followers</span></div>
    </div>
    <h3 class="wh">Featured OSS Contributions</h3>
    ${RESUME.oss.map(o=>`<div class="oss-card">
      <div class="oss-hdr"><b>${o.org}</b><span>${o.date}</span></div>
      <div class="oss-sub">${o.sub} — <a href="${o.url}" target="_blank" rel="noopener">Pull Request</a></div>
      <div class="oss-desc">${o.pts.join(" ")}</div>
    </div>`).join('')}
    <h3 class="wh">Stars by project</h3>${starBars()}
    <h3 class="wh">Languages</h3>${langBars()}
  </div>`;
}

export function resumeWindowHTML(){
  const R = RESUME;
  const contact =
    `<span>${rcIc('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>')} 9370353250</span>` +
    `<span>${rcIc('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>')} ${rcLink('mailto:borsehardik@gmail.com', 'borsehardik@gmail.com')}</span>` +
    `<span>${rcIc('<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>')} ${rcLink('https://www.linkedin.com/in/hardik-borse-aa7729324/', 'LinkedIn')}</span>` +
    `<span>${rcIc('<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>')} ${rcLink('https://github.com/the-onewho-knocks', 'GitHub')}</span>`;

  const edu = R.edu.map(e => rcRow(`<b>${e.org}</b>`, `<b>${e.date}</b>`) + rcRow(`<i>${e.sub}</i>`, `<i>${e.loc}</i>`, 'rc-sub')).join('');
  const exp = R.exp.map(e => rcRow(`<b>${e.org}</b>`, `<b>${e.date}</b>`) + rcRow(`<i>${e.sub}</i>`, `<i>${e.loc}</i>`, 'rc-sub') + rcPts(e.pts)).join('');
  const oss = R.oss.map(e => rcRow(`<b>${e.org}</b>`, `<b>${e.date}</b>&emsp;<b>${rcLink(e.url, 'Link')}</b>`) + rcRow(`<i>${e.sub}</i>`, '', 'rc-sub') + rcPts(e.pts)).join('');
  const proj = R.proj.map(e => rcRow(`<b>${e.org}</b>`, `<b>${rcLink(e.url, 'GitHub')}</b>`) + rcRow(`<i>${e.sub}</i>`, '', 'rc-sub') + rcPts(e.pts)).join('');
  const skills = `<div class="rc-skills">${R.skills.map(s => `<div><b>${s[0]}</b>: ${s[1]}</div>`).join('')}</div>`;

  return `<div class="okular">
    <div class="ok-tool">
      <span class="ok-b">☰</span><span class="ok-sp"></span>
      <button class="ok-b ok-zout">−</button><span class="ok-zl">100%</span><button class="ok-b ok-zin">+</button>
      <span class="ok-sp"></span><span class="ok-pg">‹ &nbsp;1 / 1&nbsp; ›</span>
    </div>
    <div class="ok-main">
      <div class="ok-thumbs"><div class="ok-th"><div></div></div><span>1</span></div>
      <div class="ok-view">
        <div class="paper latex" id="paper">
          <h1>Hardik Borse</h1>
          <div class="rc-contact">${contact}</div>
          <h2>Education</h2>${edu}
          <h2>Experience</h2>${exp}
          <h2>Open Source Contributions</h2>${oss}
          <h2>Projects</h2>${proj}
          <h2>Technical Skills</h2>${skills}
        </div>
      </div>
    </div>
  </div>`;
}

export function mountResume(win){
  let z = 1;
  const paper = win.querySelector('#paper'), lab = win.querySelector('.ok-zl');
  const set = v => { z = Math.max(0.6, Math.min(1.6, v)); paper.style.zoom = z; lab.textContent = Math.round(z * 100) + '%'; };
  win.querySelector('.ok-zin').addEventListener('click', ()=>set(z + 0.1));
  win.querySelector('.ok-zout').addEventListener('click', ()=>set(z - 0.1));
}

export function contactWindowHTML(){
  return `<div class="pad">
    <h2 class="wh">Get in Touch</h2>
    <div class="lede">The fastest way to reach Hardik is through GitHub or email.</div>
    <div class="tagrow" style="margin-top:18px;">
      <a class="tag" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:var(--text);" href="https://github.com/the-onewho-knocks" target="_blank" rel="noopener">${ICONS.gh} GitHub</a>
      <a class="tag" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:var(--text);" href="mailto:borsehardik@gmail.com">${ICONS.mail} Email</a>
    </div>
    <h3 class="wh">Location</h3>
    <div class="lede" style="margin-top:0;">Pune, Maharashtra, India</div>
    <h3 class="wh">Status</h3>
    <div class="lede" style="margin-top:0;">Open to SWE and AI/ML engineering internships and early-career full-time roles.</div>
  </div>`;
}

export const WALLS = [
  { id: 'world', n: 'The World Is Yours', bg: 'url("assets/world-is-yours.png") center center/cover no-repeat' },
  { id: 'twilight', n: 'Japanese Twilight (Fedora)', bg: 'url("assets/wallpaper-02.png") center center/cover no-repeat' },
  { id: 'fedora', n: 'Fedora Blue', bg: 'radial-gradient(900px 600px at 80% 10%,rgba(90,160,255,.35),transparent 60%),linear-gradient(160deg,#0b1a33,#16396a 55%,#2a6fb0)' },
  { id: 'midnight', n: 'Midnight Purple', bg: 'radial-gradient(900px 600px at 20% 0%,rgba(139,124,246,.35),transparent 60%),linear-gradient(160deg,#07070f,#15102e 60%,#2a1b55)' },
  { id: 'ember', n: 'Ember Dark', bg: 'linear-gradient(160deg,#1a0b14,#4a1530 55%,#c2410c)' }
];
export let wallCur = 'world';

export function settingsWindowHTML(){
  return `<div class="plasma-app settings-app">
    <nav class="plasma-nav" aria-label="System settings">
      <button class="plasma-nav-button" data-settings="quick" aria-pressed="true">Quick Settings</button>
      <button class="plasma-nav-button" data-settings="wallpaper" aria-pressed="false">Wallpaper</button>
      <button class="plasma-nav-button" data-settings="system" aria-pressed="false">About This System</button>
    </nav>
    <div class="plasma-main">
      <h2 class="app-heading">Quick Settings</h2>
      <section class="settings-page" data-settings-view="quick">
        <fieldset><legend>Appearance</legend>
          <div class="theme-choices">${[['light','Breeze'], ['dark','Breeze Dark'], ['auto','Automatic']].map(([id, name]) =>
            `<button class="theme-choice" data-theme="${id}" aria-pressed="false"><span class="theme-preview"></span>${name}</button>`).join('')}
          </div>
          <button class="app-button" data-settings-link="wallpaper">Change wallpaper</button>
        </fieldset>
        <fieldset><legend>Window animations</legend>
          <label class="settings-speed">Animation speed
            <input type="range" min="0" max="800" step="20" value="${800 - Number(desktop.dataset.animationDuration ?? 460)}">
          </label>
          <div class="settings-range-labels"><span>Slow</span><span>Instant</span></div>
        </fieldset>
      </section>
      <section class="settings-page" data-settings-view="wallpaper" hidden>
        <div class="wp-grid">${WALLS.map(wall => `<button class="wp-i ${wall.id === wallCur ? 'sel' : ''}" data-w="${wall.id}">
          <span class="wp-th" style='background:${wall.bg}'></span><span>${wall.n}</span>
        </button>`).join('')}</div>
      </section>
      <section class="settings-page" data-settings-view="system" hidden>
        <h3>Fedora Linux 44</h3><p>KDE Plasma Desktop Edition</p>
        <p>Hardik Borse’s interactive portfolio</p>
        <a class="app-button" href="https://apps.kde.org/" target="_blank" rel="noopener">KDE Applications ↗</a>
      </section>
    </div>
  </div>`;
}

export function mountSettings(win) {
  const pages = [...win.querySelectorAll('[data-settings-view]')];
  const nav = [...win.querySelectorAll('[data-settings]')];
  const themes = [...win.querySelectorAll('[data-theme]')];
  function showPage(id) {
    pages.forEach(page => { page.hidden = page.dataset.settingsView !== id; });
    nav.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.settings === id)));
    win.querySelector('.app-heading').textContent = nav.find(button => button.dataset.settings === id).textContent;
  }
  function setTheme(id) {
    document.body.dataset.theme = id;
    themes.forEach(theme => theme.setAttribute('aria-pressed', String(theme.dataset.theme === id)));
  }
  setTheme(document.body.dataset.theme || 'dark');
  nav.forEach(button => button.addEventListener('click', () => showPage(button.dataset.settings)));
  win.querySelector('[data-settings-link]').addEventListener('click', () => showPage('wallpaper'));
  themes.forEach(theme => theme.addEventListener('click', () => setTheme(theme.dataset.theme)));
  win.querySelector('input[type="range"]').addEventListener('input', event => {
    desktop.dataset.animationDuration = 800 - event.currentTarget.valueAsNumber;
  });
  const wallpapers = [...win.querySelectorAll('[data-w]')];
  wallpapers.forEach(button => button.addEventListener('click', () => {
    const wall = WALLS.find(item => item.id === button.dataset.w);
    wallCur = wall.id;
    desktop.style.background = wall.bg;
    wallpapers.forEach(item => item.classList.toggle('sel', item === button));
  }));
}

/* =========================================================
   APP REGISTRY
   ========================================================= */
export const APPS = [
  {id:"dolphin",   title:"Dolphin",         winTitle:"backend — Dolphin",                 icon:BREEZE.dolphin,   w:920, h:580, html:projectsWindowHTML, onMount:mountProjects},
  {id:"projects", title:"Projects", icon:projectsIcon, w:1060, h:700, html:portfolioProjectsHTML, onMount:mountPortfolioProjects},
  {id:"terminal",  title:"kitty",           winTitle:"hardik@fedora: ~ — kitty",          icon:BREEZE.kitty,     w:760, h:540, html:termWindowHTML, onMount:mountTerminal},
  {id:"konsole",   title:"Konsole",         winTitle:"hardik@fedora: ~ — Konsole",        icon:BREEZE.terminal,  w:760, h:540, html:termWindowHTML, onMount:mountTerminal, nodesk:true},
  {id:"vscode",    title:"VS Code",         winTitle:"backend [WSL: Fedora] — VS Code",   icon:BREEZE.vscode,    w:960, h:620, html:vscodeWindowHTML, onMount:mountVSCode},
  {id:"pgadmin",   title:"pgAdmin 4",       winTitle:"pgAdmin 4 — PostgreSQL 16",         icon:BREEZE.pgadmin,   w:940, h:600, html:pgadminWindowHTML, onMount:mountPgAdmin},
  {id:"clock",     title:"Clock",           winTitle:"Time — Clock",         icon:BREEZE.clock,     w:552, h:536, html:clockWindowHTML, onMount:mountClock},
  {id:"discover",  title:"Discover",        winTitle:"Software Center — Discover",        icon:BREEZE.discover,  w:780, h:540, html:discoverWindowHTML, onMount:mountDiscover},
  {id:"falkon",    title:"Falkon",          winTitle:"Falkon Web Browser",                icon:BREEZE.falkon,    w:880, h:580, html:browserWindowHTML, onMount:mountBrowser},
  {id:"firefox",   title:"Firefox",         winTitle:"Firefox Browser",                   icon:BREEZE.firefox,   w:880, h:580, html:browserWindowHTML, onMount:mountBrowser, nodesk:true},
  {id:"settings",  title:"System Settings", winTitle:"System Settings",      icon:BREEZE.settings,  w:830, h:520, html:settingsWindowHTML, onMount:mountSettings},
  {id:"about",     title:"About Me",        winTitle:"about.md — Kate",                   icon:BREEZE.about,     w:660, h:520, html:aboutWindowHTML, onMount:mountKate},
  {id:"portfolio-resume", title:"Resume", icon:'<img src="assets/resume/icon.png" width="48" height="48" alt="">', w:1140, h:710, html:resumePortfolioHTML, onMount:mountResumePortfolio},
  {
    id:"profile", title:"Profile", w:1000, h:740,
    icon:'<svg viewBox="30 4 110 110" width="48" height="48" aria-hidden="true" style="overflow:hidden;border-radius:22%"><image href="assets/profile-icon.png" width="165" height="176"/></svg>',
    html:()=>'<div class="profile-app" style="height:100%;container:profile-window / size"></div>',
    onMount(win) {
      let disposed = false;
      let cleanup;
      import('./profile.js?v=native2').then(({mountProfile}) => {
        if (!disposed) cleanup = mountProfile(win);
      }).catch(error => {
        console.error('Profile failed to load', error);
        if (!disposed) win.querySelector('.profile-app').innerHTML =
          '<a href="profile/" target="_blank" rel="noopener">Open Profile in a new tab</a>';
      });
      return () => { disposed = true; cleanup?.(); };
    }
  },
  {id:"resume",    title:"Okular",          winTitle:"resume.pdf — Okular",               icon:BREEZE.resume,    w:760, h:620, html:resumeWindowHTML, onMount:mountResume},
  {id:"skills",    title:"Skills",          winTitle:"Technical Skills",                  icon:BREEZE.skills,    w:560, h:540, html:skillsWindowHTML},
  {id:"opensource",title:"Open Source",     winTitle:"Open Source Contributions",         icon:BREEZE.opensource,w:600, h:520, html:openSourceWindowHTML},
  {id:"sysmon",    title:"System Monitor",  winTitle:"System Monitor",                    icon:BREEZE.sysmon,    w:940, h:640, html:sysmonWindowHTML, onMount:mountSysmon},
  {id:"kcalc",     title:"KCalc",           winTitle:"Calculator — KCalc",                icon:BREEZE.kcalc,     w:340, h:440, html:kcalcWindowHTML, onMount:mountKCalc},
  {id:"kwrite", title:"KWrite", winTitle:"about.md — KWrite", icon:BREEZE.kwrite, w:660, h:480, html:aboutWindowHTML, onMount:mountKate},
  {id:"kontact", title:"Kontact", winTitle:"Hardik Borse — Kontact", icon:BREEZE.kontact, w:500, h:430, html:contactWindowHTML},
  {id:"lmstudio", title:"LM Studio", icon:BREEZE.sysmon, w:600, h:390, html:lmStudioWindowHTML},
  {id:"kooha", title:"Kooha", icon:BREEZE.settings, w:520, h:400, html:captureWindowHTML, onMount:mountCapture},
  {id:"kamoso", title:"Kamoso", icon:BREEZE.clock, w:600, h:450, html:captureWindowHTML, onMount:mountCapture},
  {id:"contact",   title:"Contact",         winTitle:"Contact Hardik",                    icon:BREEZE.contact,   w:480, h:400, html:contactWindowHTML}
];
