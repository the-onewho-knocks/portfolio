import { sysStats } from './widgets.js';
import { sysmonWindowHTML, mountSysmon } from './sysmon.js';
import { REPOS, SKILLS, RESUME } from '../data.js';
import { BREEZE, GLYPHS, ICONS } from './icons.js';
import { notify } from './notifications.js';
import { mountTerminal, termWindowHTML } from './terminal.js';
import { desktop, toggleApp } from './windowManager.js';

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
        <button class="dtool-btn active" title="Split View">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><path d="M1 2h6v12H1zM9 2h6v12H9z"/></svg> Split
        </button>
        <button class="dtool-btn" id="dSearchToggle" title="Filter files">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="7" cy="7" r="5"/><line x1="11" y1="11" x2="15" y2="15"/></svg>
        </button>
      </div>
    </div>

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
          <div class="dside-item" data-folder="Recent Files"><span class="dside-ic">${BREEZE.folder}</span> Recent Files</div>
          <div class="dside-item" data-folder="Recent Locations"><span class="dside-ic">${BREEZE.folder}</span> Recent Locations</div>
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
  const grid = win.querySelector('#dFileGrid');
  const crumbs = win.querySelector('#dBreadcrumbs');
  const status = win.querySelector('#dStatusText');
  const backBtn = win.querySelector('#dBack');
  const upBtn = win.querySelector('#dUp');
  const zoomSlider = win.querySelector('.dzoom-slider');

  function render(folderName){
    const data = FS_DATA[folderName] || FS_DATA["backend"];
    currentFolder = folderName;

    // Update breadcrumbs
    crumbs.innerHTML = data.path.map((p, idx)=>{
      const isLast = idx === data.path.length - 1;
      return `<span class="dcrumb ${isLast?'active':''}" data-target="${p}">${p}</span>${!isLast?'<span class="dsep">›</span>':''}`;
    }).join("");

    crumbs.querySelectorAll('.dcrumb').forEach(c=>{
      c.addEventListener('click', ()=>render(c.dataset.target));
    });

    // Render items
    let html = "";
    // Folders
    data.folders.forEach(f=>{
      html += `<div class="dfile-item folder" data-folder="${f}">
        <div class="dfile-icon">${BREEZE.folder}</div>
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
        <div class="dfile-icon">${ic}</div>
        <div class="dfile-name">${f.name}</div>
      </div>`;
    });

    grid.innerHTML = html;
    status.textContent = `${data.folders.length} folders, ${(data.files||[]).length} files (1.1 KiB)`;

    // Attach listeners
    grid.querySelectorAll('.dfile-item.folder').forEach(el=>{
      el.addEventListener('dblclick', ()=>{
        const target = el.dataset.folder;
        if(FS_DATA[target]) render(target);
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
      if(FS_DATA[target]) render(target);
      else render("backend");
    });
  });

  upBtn.addEventListener('click', ()=>{
    const cur = FS_DATA[currentFolder];
    if(cur && cur.path.length > 1){
      const parent = cur.path[cur.path.length - 2];
      render(parent);
    }
  });

  backBtn.addEventListener('click', ()=>render("project-gng"));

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
    <div class="vsc-sidebar">
      <div class="vsc-act-icon active" title="Explorer">📂</div>
      <div class="vsc-act-icon" title="Search">🔍</div>
      <div class="vsc-act-icon" title="Source Control">🌿</div>
      <div class="vsc-act-icon" title="Run & Debug">▶️</div>
      <div class="vsc-act-icon" title="Extensions">🧩</div>
    </div>
    <div class="vsc-explorer">
      <div class="vsc-exp-title">EXPLORER: RESEARCHMATE</div>
      <div class="vsc-tree-item open">📁 app</div>
      <div class="vsc-tree-item file sub active">🐍 main.py</div>
      <div class="vsc-tree-item file sub">🐍 rag_pipeline.py</div>
      <div class="vsc-tree-item file sub">🐍 vector_store.py</div>
      <div class="vsc-tree-item open">📁 config</div>
      <div class="vsc-tree-item file sub">⚙️ settings.yaml</div>
      <div class="vsc-tree-item file">🐳 Dockerfile</div>
      <div class="vsc-tree-item file">📦 pyproject.toml</div>
      <div class="vsc-tree-item file">📄 requirements.txt</div>
    </div>
    <div class="vsc-editor-col">
      <div class="vsc-tabs">
        <div class="vsc-tab active">🐍 main.py <span class="vsc-close">✕</span></div>
        <div class="vsc-tab">🐳 Dockerfile</div>
        <div class="vsc-tab">📦 pyproject.toml</div>
      </div>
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
      <div class="vsc-term-panel">
        <div class="vsc-term-hdr">TERMINAL: zsh (git:main)</div>
        <div class="vsc-term-body">
          <span style="color:#38bdf8">hardik@fedora</span>:<span style="color:#a78bfa">~/project-gng/researchmate/backend</span>$ uvicorn app.main:app --reload --port 8000<br>
          <span style="color:#10b981">INFO</span>:     Uvicorn running on <b>http://127.0.0.1:8000</b> (Press CTRL+C to quit)<br>
          <span style="color:#10b981">INFO</span>:     Application startup complete. Multi-agent graph compiled.
        </div>
      </div>
    </div>
  </div>`;
}
export function mountVSCode(win){}

/* =========================================================
   CLOCK APP
   ========================================================= */
export function clockWindowHTML(){
  return `<div class="pad clock-app-wrap">
    <h2 class="wh">World Clocks</h2>
    <div class="clock-grid">
      <div class="clock-card">
        <div class="clock-city">Pune, IN (IST)</div>
        <div class="clock-time" id="cTimePune">--:--:--</div>
        <div class="clock-sub">Local Time (UTC+5:30)</div>
      </div>
      <div class="clock-card">
        <div class="clock-city">San Francisco, US (PST)</div>
        <div class="clock-time" id="cTimeSF">--:--:--</div>
        <div class="clock-sub">UTC-8:00</div>
      </div>
      <div class="clock-card">
        <div class="clock-city">London, UK (GMT)</div>
        <div class="clock-time" id="cTimeLon">--:--:--</div>
        <div class="clock-sub">UTC+0:00</div>
      </div>
      <div class="clock-card">
        <div class="clock-city">Tokyo, JP (JST)</div>
        <div class="clock-time" id="cTimeTyo">--:--:--</div>
        <div class="clock-sub">UTC+9:00</div>
      </div>
    </div>
  </div>`;
}
export function mountClock(win){
  function tick(){
    const now = new Date();
    win.querySelector('#cTimePune').textContent = now.toLocaleTimeString('en-US', {timeZone:'Asia/Kolkata', hour12:true});
    win.querySelector('#cTimeSF').textContent = now.toLocaleTimeString('en-US', {timeZone:'America/Los_Angeles', hour12:true});
    win.querySelector('#cTimeLon').textContent = now.toLocaleTimeString('en-US', {timeZone:'Europe/London', hour12:true});
    win.querySelector('#cTimeTyo').textContent = now.toLocaleTimeString('en-US', {timeZone:'Asia/Tokyo', hour12:true});
  }
  tick();
  const iv = setInterval(tick, 1000);
  new MutationObserver(()=>{ if(!document.body.contains(win)) clearInterval(iv); }).observe(document.body,{childList:true});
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
    { name: "Fedora Linux", ver: "41 (Rawhide)", desc: "Cutting-edge workstation OS with KDE Plasma 6.2.", cat: "System" }
  ];
  return `<div class="pad">
    <h2 class="wh">Software Center — Discover</h2>
    <div class="lede">Installed engineering packages, developer toolchains, and runtime environments.</div>
    <div class="disc-grid">
      ${pkgs.map(p=>`<div class="disc-card">
        <div class="disc-hdr">
          <b>${p.name}</b>
          <span class="disc-badge">Installed</span>
        </div>
        <div class="disc-ver">v${p.ver} · ${p.cat}</div>
        <div class="disc-desc">${p.desc}</div>
      </div>`).join('')}
    </div>
  </div>`;
}

/* =========================================================
   BROWSER APP (Firefox / Falkon)
   ========================================================= */
export function browserWindowHTML(){
  return `<div class="browser-wrap">
    <div class="browser-toolbar">
      <button class="bnav-btn">‹</button>
      <button class="bnav-btn">›</button>
      <button class="bnav-btn">↺</button>
      <div class="browser-url">🔒 https://github.com/the-onewho-knocks</div>
    </div>
    <div class="browser-body">
      <iframe src="https://github.com/the-onewho-knocks" style="width:100%;height:100%;border:none;background:#fff;" title="Hardik Borse GitHub"></iframe>
    </div>
  </div>`;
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
  { id: 'twilight', n: 'Japanese Twilight (Fedora)', bg: 'url("assets/wallpaper-clean.jpg") center center/cover no-repeat' },
  { id: 'original', n: 'Fedora Rice (Original)', bg: 'url("assets/wallpaper-desktop.jpg") center center/cover no-repeat' },
  { id: 'fedora', n: 'Fedora Blue', bg: 'radial-gradient(900px 600px at 80% 10%,rgba(90,160,255,.35),transparent 60%),linear-gradient(160deg,#0b1a33,#16396a 55%,#2a6fb0)' },
  { id: 'midnight', n: 'Midnight Purple', bg: 'radial-gradient(900px 600px at 20% 0%,rgba(139,124,246,.35),transparent 60%),linear-gradient(160deg,#07070f,#15102e 60%,#2a1b55)' },
  { id: 'ember', n: 'Ember Dark', bg: 'linear-gradient(160deg,#1a0b14,#4a1530 55%,#c2410c)' }
];
export let wallCur = 'twilight';

export function settingsWindowHTML(){
  return `<div class="fm">
    <div class="fm-side">
      <h4>Appearance</h4>
      <div class="fm-item active">Wallpaper</div>
      <div class="fm-item">Colors &amp; Theme</div>
      <div class="fm-item">Window Decorations</div>
      <h4>System</h4>
      <div class="fm-item">About this System</div>
    </div>
    <div class="fm-col">
      <div class="fm-bar"><b>Wallpaper &amp; Desktop Themes</b></div>
      <div class="fm-main">
        <div class="wp-grid">
          ${WALLS.map(w=>`<div class="wp-i ${w.id===wallCur?'sel':''}" data-w="${w.id}">
            <div class="wp-th" style="background:${w.bg};background-size:cover;background-position:center;"></div>
            <span>${w.n}</span>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

export function mountSettings(win){
  win.querySelectorAll('.wp-i').forEach(i=>i.addEventListener('click',()=>{
    const w = WALLS.find(x=>x.id===i.dataset.w);
    wallCur = w.id;
    desktop.style.background = w.bg;
    win.querySelectorAll('.wp-i').forEach(x=>x.classList.toggle('sel', x===i));
    notify('Wallpaper changed', w.n, 'System Settings');
  }));
}

/* =========================================================
   APP REGISTRY
   ========================================================= */
export const APPS = [
  {id:"dolphin",   title:"Dolphin",         winTitle:"backend — Dolphin",                 icon:BREEZE.dolphin,   w:920, h:580, html:projectsWindowHTML, onMount:mountProjects},
  {id:"projects",  title:"Projects",        winTitle:"backend — Dolphin",                 icon:BREEZE.projects,  w:920, h:580, html:projectsWindowHTML, onMount:mountProjects, nodesk:true},
  {id:"terminal",  title:"kitty",           winTitle:"hardik@fedora: ~ — kitty",          icon:BREEZE.kitty,     w:760, h:540, html:termWindowHTML, onMount:mountTerminal},
  {id:"konsole",   title:"Konsole",         winTitle:"hardik@fedora: ~ — Konsole",        icon:BREEZE.terminal,  w:760, h:540, html:termWindowHTML, onMount:mountTerminal, nodesk:true},
  {id:"vscode",    title:"VS Code",         winTitle:"backend [WSL: Fedora] — VS Code",   icon:BREEZE.vscode,    w:960, h:620, html:vscodeWindowHTML, onMount:mountVSCode},
  {id:"pgadmin",   title:"pgAdmin 4",       winTitle:"pgAdmin 4 — PostgreSQL 16",         icon:BREEZE.pgadmin,   w:940, h:600, html:pgadminWindowHTML, onMount:mountPgAdmin},
  {id:"clock",     title:"Clock",           winTitle:"Clock & World Time",                icon:BREEZE.clock,     w:620, h:440, html:clockWindowHTML, onMount:mountClock},
  {id:"discover",  title:"Discover",        winTitle:"Software Center — Discover",        icon:BREEZE.discover,  w:780, h:540, html:discoverWindowHTML},
  {id:"falkon",    title:"Falkon",          winTitle:"Falkon Web Browser",                icon:BREEZE.falkon,    w:880, h:580, html:browserWindowHTML},
  {id:"firefox",   title:"Firefox",         winTitle:"Firefox Browser",                   icon:BREEZE.firefox,   w:880, h:580, html:browserWindowHTML, nodesk:true},
  {id:"settings",  title:"System Settings", winTitle:"Appearance — System Settings",      icon:BREEZE.settings,  w:680, h:460, html:settingsWindowHTML, onMount:mountSettings},
  {id:"about",     title:"About Me",        winTitle:"about.md — Kate",                   icon:BREEZE.about,     w:660, h:520, html:aboutWindowHTML, onMount:mountKate},
  {id:"resume",    title:"Resume",          winTitle:"resume.pdf — Okular",               icon:BREEZE.resume,    w:760, h:620, html:resumeWindowHTML, onMount:mountResume},
  {id:"skills",    title:"Skills",          winTitle:"Technical Skills",                  icon:BREEZE.skills,    w:560, h:540, html:skillsWindowHTML},
  {id:"opensource",title:"Open Source",     winTitle:"Open Source Contributions",         icon:BREEZE.opensource,w:600, h:520, html:openSourceWindowHTML},
  {id:"sysmon",    title:"System Monitor",  winTitle:"System Monitor",                    icon:BREEZE.sysmon,    w:940, h:640, html:sysmonWindowHTML, onMount:mountSysmon},
  {id:"kcalc",     title:"KCalc",           winTitle:"Calculator — KCalc",                icon:BREEZE.kcalc,     w:340, h:440, html:kcalcWindowHTML, onMount:mountKCalc},
  {id:"contact",   title:"Contact",         winTitle:"Contact Hardik",                    icon:BREEZE.contact,   w:480, h:400, html:contactWindowHTML}
];
