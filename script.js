/* =========================================================
   ICON LIBRARY (inline SVG, original stylized set)
   ========================================================= */
const ICONS = {
  user: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="#3daee9"/><circle cx="12" cy="9.5" r="3.6" fill="#0c1e33"/><path d="M5 19c1.2-3.4 4-5 7-5s5.8 1.6 7 5" fill="none" stroke="#0c1e33" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  folder: `<svg viewBox="0 0 24 24"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H10l2 2h7.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" fill="#3daee9"/><path d="M3 8.5h18v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" fill="#63c1f0"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="#3daee9" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="16" rx="2" fill="#232629" stroke="#4d4d4d"/><path d="M9 9l-3 3 3 3M15 9l3 3-3 3"/></svg>`,
  terminal: `<svg viewBox="0 0 24 24"><rect x="2.5" y="3.5" width="19" height="17" rx="2" fill="#161a1d" stroke="#4d4d4d"/><path d="M6 9l4 3-4 3" fill="none" stroke="#27ae60" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="15" x2="17" y2="15" stroke="#eff0f1" stroke-width="2" stroke-linecap="round"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="#3daee9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.8" y="5" width="18.4" height="14" rx="2" fill="#232629"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="#f4c542"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.6 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`,
  fork: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="6" cy="5.5" r="2"/><circle cx="18" cy="5.5" r="2"/><circle cx="12" cy="18.5" r="2"/><path d="M6 7.5v3a3 3 0 0 0 3 3h1M18 7.5v3a3 3 0 0 0-3 3h-1M12 13.5v3"/></svg>`,
  min: `<svg viewBox="0 0 12 12"><rect x="2" y="5.2" width="8" height="1.6" fill="currentColor"/></svg>`,
  max: `<svg viewBox="0 0 12 12"><rect x="2" y="2" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`,
  close: `<svg viewBox="0 0 12 12"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"/></svg>`,
  gh: `<svg viewBox="0 0 24 24" fill="#eff0f1"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.96 0-1.1.39-1.99 1.03-2.69-.1-.26-.45-1.29.1-2.68 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.29 2.75-1.02 2.75-1.02.55 1.39.2 2.42.1 2.68.64.7 1.03 1.59 1.03 2.69 0 3.86-2.35 4.7-4.58 4.95.36.31.68.92.68 1.85v2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2z"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>`
};

/* =========================================================
   CONTENT DATA — sourced from github.com/the-onewho-knocks
   ========================================================= */


/* =========================================================
   WINDOW CONTENT TEMPLATES
   ========================================================= */
function repoCardHTML(r){
  return `<div class="repo-card" data-repo="${r.name}">
    <div class="repo-top">${ICONS.folder}<div class="repo-name">${r.name}</div></div>
    <div class="repo-desc">${r.desc}</div>
    <div class="repo-meta">
      <span><span class="lang-dot" style="background:${r.color}"></span>${r.lang}</span>
      <span class="star">${ICONS.star.replace('viewBox="0 0 24 24"','viewBox="0 0 24 24" width="11" height="11"')} ${r.stars}</span>
    </div>
  </div>`;
}

function projectsWindowHTML(){
  return `<div class="fm">
    <div class="fm-side">
      <h4>Places</h4>
      <div class="fm-item active" data-filter="all">${ICONS.folder} All Repositories</div>
      <div class="fm-item" data-filter="Go">${ICONS.folder} Go</div>
      <div class="fm-item" data-filter="Python">${ICONS.folder} Python</div>
      <div class="fm-item" data-filter="JavaScript">${ICONS.folder} JS / TS</div>
      <h4>Account</h4>
      <div class="fm-item" data-action="gh">${ICONS.gh} github.com/the-onewho-knocks</div>
    </div>
    <div class="fm-col">
      <div class="fm-bar"><span class="fm-nav dis">‹</span><span class="fm-nav dis">›</span><span class="fm-nav">↑</span><span class="fm-crumb">Home <i>›</i> <b>Projects</b></span><span class="fm-sp"></span><span class="fm-vbtn on" data-v="icons" title="Icons">▦</span><span class="fm-vbtn" data-v="list" title="Details">☰</span></div>
      <div class="fm-main"><div class="fm-grid" id="repoGrid"></div></div>
      <div class="fm-status"><span id="fmStatus"></span><input type="range" class="fm-zoom" min="0" max="100" value="30"></div>
    </div>
  </div>`;
}

function aboutWindowHTML(){
  const L=['# Hardik Borse','','**Backend & AI systems engineer** · Pune, India','','I build distributed systems for fun and','stress-test them in production — an AI','student learning to think in systems.','','## What I build','- Go services, clean / hexagonal architecture','- Python AI services (FastAPI, LangGraph)','- Async pipelines (RabbitMQ, PostgreSQL)','- Real-time systems under concurrent load','','## GitHub','- 39 public repositories · 57 stars','- 19 followers · Starstruck · Quickdraw','','## Status','Open to SWE and AI/ML engineering internships','and early-career roles.','','[github.com/the-onewho-knocks](https://github.com/the-onewho-knocks)'];
  const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const hl=l=>{ if(l.startsWith('# ')) return '<span class="k-h1">'+esc(l)+'</span>'; if(l.startsWith('## ')) return '<span class="k-h2">'+esc(l)+'</span>';
    let s=esc(l); s=s.replace(/\*\*(.+?)\*\*/g,'<span class="k-b">**$1**</span>'); s=s.replace(/^- /,'<span class="k-li">- </span>');
    s=s.replace(/\[(.+?)\]\((.+?)\)/g,'<span class="k-br">[</span><a class="k-a" href="$2" target="_blank" rel="noopener">$1</a><span class="k-br">]($2)</span>'); return s; };
  return '<div class="kate"><div class="kate-tabs"><div class="kt active">about.md <i>✕</i></div><div class="kt" data-open="skills">skills.json</div><div class="kt" data-open="resume">resume.pdf</div></div>'+
    '<div class="kate-body"><div class="kate-gutter">'+L.map((_,i)=>'<div class="'+(i===0?'cur':'')+'">'+(i+1)+'</div>').join('')+'</div>'+
    '<div class="kate-code">'+L.map((l,i)=>'<div class="'+(i===0?'cur':'')+'">'+(l?hl(l):'&nbsp;')+'</div>').join('')+'</div></div>'+
    '<div class="kate-status"><span>Line 1, Column 1</span><span>INSERT</span><span>Soft Tabs: 4</span><span>UTF-8</span><span>LF</span><span>Markdown</span></div></div>';
}
function mountKate(win){ win.querySelectorAll('[data-open]').forEach(el=>el.addEventListener('click',()=>toggleApp(el.dataset.open,true))); }

function skillsWindowHTML(){
  let html = `<div class="pad"><h2 class="wh">Skills &amp; Stack</h2><div class="lede">Tools and technologies used across production systems, personal projects, and experiments.</div>`;
  for(const [group, items] of Object.entries(SKILLS)){
    html += `<h3 class="wh">${group}</h3><div class="tagrow">${items.map(i=>`<span class="tag">${i}</span>`).join("")}</div>`;
  }
  html += `</div>`;
  return html;
}

function barRows(items,max){ return items.map(([l,v,c])=>'<div class="br"><span>'+l+'</span><div><i style="width:'+Math.round(v/max*100)+'%;background:'+(c||'var(--accent)')+'"></i></div><b>'+v+'</b></div>').join(''); }
function starBars(){ const a=REPOS.slice().sort((x,y)=>y.stars-x.stars); return barRows(a.map(x=>[x.name,x.stars,x.color]),a[0].stars||1); }
function langBars(){ const m={}; REPOS.forEach(x=>{ m[x.lang]=m[x.lang]||[0,x.color]; m[x.lang][0]++; }); return barRows(Object.entries(m).map(([k,v])=>[k,v[0],v[1]]),Math.max(...Object.values(m).map(v=>v[0]))); }
function openSourceWindowHTML(){
  return `<div class="pad">
    <h2 class="wh">Open Source</h2>
    <div class="lede">39 public repositories live on GitHub, spanning backend infrastructure, AI-assisted tooling, and small utility services — together earning 57 stars from other developers. Everything is built and shared in the open: clone it, read it, fork it.</div>
    <div class="statgrid">
      <div class="stat"><b>39</b><span>Public repos</span></div>
      <div class="stat"><b>57</b><span>Total stars</span></div>
      <div class="stat"><b>6</b><span>Pinned projects</span></div>
      <div class="stat"><b>2</b><span>GitHub achievements</span></div>
    </div>
    <h3 class="wh">Stars by project</h3>${starBars()}<h3 class="wh">Languages (pinned projects)</h3>${langBars()}
    <h3 class="wh">Get involved</h3>
    <div class="lede" style="margin-top:0;">Open an issue, send a pull request, or just star the repos you find useful on <a class="klink" href="https://github.com/the-onewho-knocks" target="_blank" rel="noopener">github.com/the-onewho-knocks</a>.</div>
  </div>`;
}

function contactWindowHTML(){
  return `<div class="pad">
    <h2 class="wh">Get in Touch</h2>
    <div class="lede">The fastest way to reach Hardik is through GitHub — open an issue on a project, send a pull request, or follow along with new work.</div>
    <div class="tagrow" style="margin-top:18px;">
      <a class="tag" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:var(--text);" href="https://github.com/the-onewho-knocks" target="_blank" rel="noopener">${ICONS.gh.replace('width','data-w')} GitHub</a>
    </div>
    <h3 class="wh">Location</h3>
    <div class="lede" style="margin-top:0;">Pune, India</div>
    <h3 class="wh">Status</h3>
    <div class="lede" style="margin-top:0;">Open to Software Engineering and AI/ML Engineering internships and early-career roles.</div>
  </div>`;
}

const ARCH={
  HexaFinance:{n:[['Web UI (TS)',10,100],['Go core API',215,100],['FastAPI + LangGraph',420,100],['Ports & adapters',215,200]],e:[[0,1],[1,2],[1,3]]},
  PipelineForge:{n:[['Scraper',10,40],['RabbitMQ queue',215,40],['Worker pool',420,40],['PostgreSQL',420,170],['Prometheus',215,170]],e:[[0,1],[1,2],[2,3],[2,4]]},
  'no-as-a-service-in-go':{n:[['Client',10,100],['Go HTTP API',215,100],['Rejection reasons',420,100]],e:[[0,1],[1,2]]},
  'grid-wars':{n:[['Browsers',10,100],['Realtime server',215,100],['Shared grid state',420,100]],e:[[0,1],[1,2],[1,0]]},
  'finance-sentiment-analysis':{n:[['Reddit scraper',10,40],['Sentiment model',215,40],['FastAPI REST',420,40],['Live dashboard',420,170]],e:[[0,1],[1,2],[2,3]]},
  CodeSage:{n:[['DSA problem',10,100],['Pattern finder',215,100],['Step-by-step hints',420,100]],e:[[0,1],[1,2]]}
};
function diagramHTML(name){
  const a=ARCH[name]; if(!a) return '';
  const c=i=>[a.n[i][1]+65,a.n[i][2]+17];
  const edges=a.e.map(([i,j])=>{const[p,q]=c(i),[s,t]=c(j);return '<path class="flow" d="M'+p+','+q+' L'+s+','+t+'"/>';}).join('');
  const nodes=a.n.map(([l,x,y])=>'<g class="node" transform="translate('+x+','+y+')"><rect width="130" height="34" rx="7"/><text x="65" y="21" text-anchor="middle">'+l+'</text></g>').join('');
  return '<svg class="diagram" viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg">'+edges+nodes+'</svg>';
}

function sysmonWindowHTML(){
  return `<div class="pad">
    <div class="lede" style="margin-top:0;">Uptime: <b id="smUptime" style="color:var(--accent);">0s</b></div>
    <div class="smtabs"><span class="on" data-t="o">Overview</span><span data-t="p">Processes</span></div><div id="smOv"><div class="sm-grid">
      <div class="sm-card"><h4>CPU <b id="smCpuVal">—</b></h4><div class="meter"><i id="smCpu"></i></div><svg class="spark" viewBox="0 0 100 24" preserveAspectRatio="none"><polyline id="smCpuSpark" points=""/></svg></div>
      <div class="sm-card"><h4>Memory <b id="smMemVal">—</b></h4><div class="meter"><i id="smMem"></i></div></div>
      <div class="sm-card"><h4>Network ↓ <b id="smNetVal">—</b></h4><div class="meter"><i id="smNet"></i></div><svg class="spark" viewBox="0 0 100 24" preserveAspectRatio="none"><polyline id="smNetSpark" points=""/></svg></div>
      <div class="sm-card"><h4>Disk I/O <b id="smDiskVal">—</b></h4><div class="meter"><i id="smDisk"></i></div></div>
    </div>
    </div><div id="smPr" style="display:none"><h3 class="wh">Processes</h3>
    <table class="sm-proc"><thead><tr><th>PID</th><th>Name</th><th>CPU%</th><th>Mem</th></tr></thead>
    <tbody id="smProcs"></tbody></table></div>
  </div>`;
}
function mountSysmon(win){
  const cpuI=win.querySelector('#smCpu'), memI=win.querySelector('#smMem'), netI=win.querySelector('#smNet'), diskI=win.querySelector('#smDisk');
  const cpuV=win.querySelector('#smCpuVal'), memV=win.querySelector('#smMemVal'), netV=win.querySelector('#smNetVal'), diskV=win.querySelector('#smDiskVal');
  const upEl = win.querySelector('#smUptime');
  win.querySelectorAll('.smtabs span').forEach(s=>s.addEventListener('click',()=>{ win.querySelectorAll('.smtabs span').forEach(x=>x.classList.remove('on')); s.classList.add('on'); win.querySelector('#smOv').style.display=s.dataset.t==='o'?'':'none'; win.querySelector('#smPr').style.display=s.dataset.t==='p'?'':'none'; }));
  const startedAt = Date.now();
  const procs=[["1201","go-api-server"],["1188","postgres"],["1305","redis-server"],["1410","kafka"],["1522","ai-inference"],["1099","konsole"]];
  const tbody=win.querySelector('#smProcs');
  tbody.innerHTML = procs.map(p=>`<tr><td>${p[0]}</td><td>${p[1]}</td><td class="p-cpu">--</td><td>${(Math.random()*400+80).toFixed(0)} MB</td></tr>`).join("");
  const hist={};
  function spark(id,v){ const a=hist[id]=(hist[id]||[]); a.push(+v); if(a.length>40) a.shift(); win.querySelector('#'+id).setAttribute('points',a.map((y,i)=>(i*100/39).toFixed(1)+','+(24-Math.min(y,100)*0.22).toFixed(1)).join(' ')); }
  function tick(){
    const cpu=(28+Math.random()*40).toFixed(0), mem=(45+Math.random()*20).toFixed(0), net=(2+Math.random()*18).toFixed(1), disk=(5+Math.random()*30).toFixed(0);
    cpuI.style.width=cpu+'%'; cpuV.textContent=cpu+'%'; spark('smCpuSpark',cpu);
    memI.style.width=mem+'%'; memV.textContent=mem+'%';
    netI.style.width=Math.min(net*4,100)+'%'; netV.textContent=net+' MB/s'; spark('smNetSpark',net*4);
    diskI.style.width=disk+'%'; diskV.textContent=disk+'%';
    win.querySelectorAll('.p-cpu').forEach(td=>td.textContent=(Math.random()*18).toFixed(1)+'%');
    const s = Math.floor((Date.now()-startedAt)/1000);
    upEl.textContent = s<60 ? `${s}s` : `${Math.floor(s/60)}m ${s%60}s`;
  }
  tick();
  const iv=setInterval(tick, 1000);
  new MutationObserver(()=>{ if(!document.body.contains(win)) clearInterval(iv); }).observe(document.body,{childList:true});
}

function resumeWindowHTML(){
  const proj=REPOS.map(r=>'<li><b>'+r.name+'</b> ('+r.lang+', '+r.stars+'★) — '+r.desc+'</li>').join('');
  return '<div class="okular"><div class="ok-tool"><span class="ok-b">☰</span><span class="ok-sp"></span><span class="ok-b ok-zout">−</span><span class="ok-zl">100%</span><span class="ok-b ok-zin">+</span><span class="ok-sp"></span><span class="ok-pg">‹ &nbsp;1 / 1&nbsp; ›</span></div>'+
  '<div class="ok-main"><div class="ok-thumbs"><div class="ok-th"><div></div></div><span>1</span></div><div class="ok-view"><div class="paper" id="paper">'+
  '<h1>Hardik Borse</h1><div class="p-sub">Backend &amp; AI Systems Engineer · Pune, India · github.com/the-onewho-knocks</div>'+
  '<h2>Summary</h2><p>Software engineer building backend and AI systems. Go is my primary language, with Python for AI/ML. I care about clean architecture, clear APIs, database design and reliability, and about LLM-powered software that holds up under real traffic.</p>'+
  '<h2>Technical Skills</h2><p><b>Languages:</b> Go, Python, TypeScript, JavaScript, C++, Java<br><b>Backend &amp; AI:</b> FastAPI, Django, Flask, LangGraph, PyTorch, TensorFlow<br><b>Data:</b> PostgreSQL, MySQL, MongoDB, Redis, SQLite<br><b>Infra:</b> RabbitMQ, Prometheus, Grafana, Nginx, GitHub Actions, Google Cloud</p>'+
  '<h2>Selected Projects</h2><ul>'+proj+'</ul>'+
  '<h2>Open Source</h2><p>39 public repositories on GitHub · 57 stars · 19 followers · GitHub achievements: Starstruck, Quickdraw.</p>'+
  '<h2>Status</h2><p>Open to Software Engineering and AI/ML Engineering internships and early-career roles.</p></div></div></div></div>';
}
function mountResume(win){
  let z=1; const paper=win.querySelector('#paper'), lab=win.querySelector('.ok-zl');
  const set=v=>{ z=Math.max(.6,Math.min(1.6,v)); paper.style.zoom=z; lab.textContent=Math.round(z*100)+'%'; };
  win.querySelector('.ok-zin').addEventListener('click',()=>set(z+.1)); win.querySelector('.ok-zout').addEventListener('click',()=>set(z-.1));
}

function termWindowHTML(){
  return `<div style="display:flex;flex-direction:column;height:100%">
    <div class="kmenu"><span>File</span><span>Edit</span><span>View</span><span>Bookmarks</span><span>Plugins</span><span>Settings</span><span>Help</span></div>
    <div class="ktabs"><div class="ktab">Shell <i>✕</i></div><div class="ktab-plus">+</div></div>
    <div class="term" id="termBody" style="flex:1;height:auto">
      <div id="termLog"></div>
      <div class="term-in"><span class="prompt">hardik@fedora</span>:<span class="path">~</span>$ <input id="termInput" autocomplete="off" spellcheck="false"></div>
    </div></div>`;
}
function mountTerminal(win){
  const log = win.querySelector('#termLog');
  const input = win.querySelector('#termInput');
  const body = win.querySelector('#termBody');
  const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const print = html => { const d=document.createElement('div'); d.className='term-line'; d.innerHTML=html; log.appendChild(d); body.scrollTop=body.scrollHeight; };
  const echo = cmd => print(`<span class="prompt">hardik@fedora</span>:<span class="path">~</span>$ ${cmd}`);
  print(fastfetchHTML());
  print(`<b style="color:var(--accent)">Hardik Borse</b> — backend &amp; AI systems engineer. Go · Python · distributed systems · open source.<br>Type <b style="color:var(--accent)">help</b> to explore (Tab completes, ↑ shows history).`);
  const CMDS = {
    help:()=>`Commands: about · projects · skills · opensource · resume · contact · github · sysmon · fastfetch · cat · echo · date · uname · pwd · whoami · reboot · clear`,
    about:()=>`Hardik Borse — backend &amp; AI systems engineer based in Pune, building distributed systems in Go and Python.`,
    projects:()=>{ toggleApp('projects', true); return `Opening Projects…`; },
    skills:()=>{ toggleApp('skills', true); return `Opening Skills…`; },
    resume:()=>{ toggleApp('resume', true); return `Opening Resume…`; },
    sysmon:()=>{ toggleApp('sysmon', true); return `Opening System Monitor…`; },
    fastfetch:()=>fastfetchHTML(true),
    neofetch:()=>fastfetchHTML(true),
    github:()=>{ window.open('https://github.com/the-onewho-knocks','_blank','noopener'); return `Launching https://github.com/the-onewho-knocks`; },
    whoami:()=>`hardik`,
    clear:()=>{ log.innerHTML=''; return null; },
    sudo:()=>`Nice try. This shell runs on trust, not root. 😼`,
    ls:()=>`about.md  projects/  skills.json  resume.pdf  contact.txt`,
    contact:()=>{ toggleApp('contact',true); return 'Opening Contact…'; },
    opensource:()=>{ toggleApp('opensource',true); return 'Opening Open Source…'; },
    date:()=>new Date().toString(),
    pwd:()=>'/home/hardik',
    uname:()=>'Linux fedora 7.2.5-200.fc44.x86_64 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux',
    echo:a=>esc(a),
    cat:a=>a==='about.md'?'Hardik Borse — backend &amp; AI systems engineer in Pune. Go, Python, distributed systems.':(a?'cat: '+esc(a)+': No such file or directory':'usage: cat &lt;file&gt;'),
    party:()=>{ party(); return 'Letting the colors loose…'; },
    reboot:()=>{ setTimeout(()=>location.reload(),900); return `Restarting Fedora\u2026 (replaying the boot intro)`; },
  };
  const hist=[]; let hi=0;
  input.addEventListener('keydown', e=>{
    if(e.key==='ArrowUp'){ e.preventDefault(); if(hi>0){hi--; input.value=hist[hi];} return; }
    if(e.key==='ArrowDown'){ e.preventDefault(); if(hi<hist.length-1){hi++; input.value=hist[hi];} else {hi=hist.length; input.value='';} return; }
    if(e.key==='Tab'){ e.preventDefault(); const v=input.value.trim().toLowerCase(); if(!v) return; const m=Object.keys(CMDS).filter(k=>k.startsWith(v)); if(m.length===1) input.value=m[0]; else if(m.length>1) print(m.join('  ')); return; }
    if(e.key!=='Enter') return;
    const raw=input.value; input.value=''; echo(esc(raw));
    const parts=raw.trim().split(/\s+/), cmd=(parts[0]||'').toLowerCase(), arg=parts.slice(1).join(' ');
    if(!cmd) return; hist.push(raw); hi=hist.length;
    const fn=CMDS[cmd]; const out=fn?fn(arg):'bash: '+esc(cmd)+': command not found — try help';
    if(out) print(out);
  });
  win.addEventListener('mousedown', ()=>setTimeout(()=>input.focus(),0));
  setTimeout(()=>input.focus(), 50);
}

const APP_START = Date.now();
function formatUptime(){
  const mins = Math.floor((Date.now()-APP_START)/60000);
  const h = Math.floor(mins/60), m = mins%60;
  return h>0 ? `${h} hour${h>1?'s':''}, ${m} min${m!==1?'s':''}` : `${m} min${m!==1?'s':''}`;
}
function fastfetchHTML(noPromptEcho){
  const art =
`          .',;::::;,'.
       .';:cccccccccccccc:;,.
     .:cccccccccccccccccccccc:.
   .;ccccccccccccc;.:dddl:.;ccccccc;.
  .:ccccccccccccc;OWMKOOXMWd;ccccccc:.
 .:cccccccccccccc;KMMc;cc;xMMc;ccccccc:.
,ccccccccccccccc;MMM.;cc;;WW:;cccccccc,
:cccccc;ox0OOo.;MMM000k.;cccccccccccc:
cccccc;0MMKxdd:;MMMkddc.;cccccccccccc;
cccccc;XMO';cccc;MMM.;cccccccccccccccc'
cccccc;MMo;cccc;MMW.;cccccccccccccccc;
cccccc;0MNc.ccc;xMMd;cccccccccccccccc;
cccccc;dNMWXXXWM0:;cccccccccccccccc:,.
cccccccc;.:odl:.;cccccccccccccccccc:'.
:cccccccccccccccccccccccccccccc:;,..
 ':cccccccccccccccccccccc::;,.`;
  const g = v => `<span style="color:var(--ok)">${v}</span>`;
  const header = noPromptEcho ? '' : `<span class="prompt">hardik@fedora</span>:<span class="path">~</span>$ fastfetch\n`;
  return `<div>${header}<div class="neowrap">
<div class="neoart">${art}</div>
<div class="neoinfo">
<div class="name">hardik@fedora</div>
<div>-------------</div>
<div><b>OS:</b> Fedora Linux 44 (KDE Plasma Desktop Edition) x86_64</div>
<div><b>Host:</b> ASUS TUF Gaming A15 FA506NCQ_FA506NCQ (1.0)</div>
<div><b>Kernel:</b> Linux 7.2.5-200.fc44.x86_64</div>
<div><b>Uptime:</b> ${formatUptime()}</div>
<div><b>Packages:</b> 2348 (rpm)</div>
<div><b>Shell:</b> bash 5.3.9</div>
<div><b>Display (CMN1521):</b> 1920x1080 in 16", 144 Hz [Built-in]</div>
<div><b>Desktop Environment:</b> KDE Plasma 6.7.5</div>
<div><b>Window Manager:</b> KWin (Wayland)</div>
<div><b>WM Theme:</b> MacTahoe-Dark</div>
<div><b>Theme:</b> MacTahoeDark (BreezeDark) [Qt], Breeze-Dark [GTK2], Breeze [GTK3/4]</div>
<div><b>Icons:</b> breeze-dark [Qt], breeze-dark [GTK2/3/4]</div>
<div><b>Font:</b> Noto Sans (10pt) [Qt], Noto Sans (10pt) [GTK2/3/4]</div>
<div><b>Cursor:</b> macOS (32px)</div>
<div><b>Terminal:</b> kitty 0.47.1</div>
<div><b>Terminal Font:</b> NotoSansMono-Regular (12pt)</div>
<div><b>CPU:</b> AMD Ryzen 7 170 (16) @ 4.83 GHz</div>
<div><b>GPU 1:</b> NVIDIA GeForce RTX 3050 Mobile [Discrete]</div>
<div><b>GPU 2:</b> AMD Radeon 680M [Integrated]</div>
<div><b>Memory:</b> 4.62 GiB / 14.93 GiB (${g('31%')})</div>
<div><b>Swap:</b> 0 B / 8.00 GiB (${g('0%')})</div>
<div><b>Disk (/):</b> 24.13 GiB / 118.14 GiB (${g('20%')}) - btrfs</div>
<div><b>Local IP (wlp3s0):</b> 192.168.1.11/24</div>
<div><b>Battery (A32-K55):</b> ${g('85%')} (2 hours, 29 mins remaining) [Discharging]</div>
<div><b>Locale:</b> en_GB.UTF-8</div>
</div>
</div>
<div class="colorbar">
<span style="background:#1a1d1f"></span><span style="background:#e01b24"></span><span style="background:#33d17a"></span><span style="background:#f6d32d"></span><span style="background:#3daee9"></span><span style="background:#c061cb"></span><span style="background:#26c6da"></span><span style="background:#d3d7cf"></span>
</div>
<div class="colorbar">
<span style="background:#5c6166"></span><span style="background:#f66151"></span><span style="background:#8ff0a4"></span><span style="background:#f9e876"></span><span style="background:#6bcaf4"></span><span style="background:#dc8adc"></span><span style="background:#7af0f5"></span><span style="background:#ffffff"></span>
</div>
</div>`;
}

/* =========================================================
   iOS-STYLE TILE GLYPHS (monochrome, sit on gradient squircles)
   ========================================================= */
const GLYPHS = {
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 19.2c1.3-3.3 4-5 7.2-5s5.9 1.7 7.2 5"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a1.5 1.5 0 0 1 1.5-1.5H10l1.8 2H19.5A1.5 1.5 0 0 1 21 9v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17z"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 8.5 4.5 12 9 15.5M15 8.5l4.5 3.5-4.5 3.5"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/><path d="M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3"/></svg>`,
  terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8l4 4-4 4"/><line x1="12" y1="16" x2="18" y2="16"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h7l4 4v13h-11z"/><path d="M9 12h6M9 15.5h6M9 8.5h3"/></svg>`,
  pulse: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-6 4 12 2-6h6"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M4 7l8 6 8-6"/></svg>`
};

/* =========================================================
   APP REGISTRY
   ========================================================= */
const APPS = [
  {id:"about", title:"About Me", winTitle:"about.md — Kate",        icon:ICONS.user,     tile:GLYPHS.user,     grad:"linear-gradient(160deg,#5eb2fe,#2f6fe0)", w:640, h:500, html:aboutWindowHTML, onMount:mountKate},
  {id:"projects", title:"Projects", winTitle:"Projects — Dolphin",        icon:ICONS.folder,   tile:GLYPHS.folder,   grad:"linear-gradient(160deg,#a78bfa,#6d28d9)", w:780, h:500, html:projectsWindowHTML, onMount:mountProjects},
  {id:"opensource",title:"Open Source",    icon:ICONS.code,     tile:GLYPHS.code,     grad:"linear-gradient(160deg,#34d399,#0d8f52)", w:520, h:480, html:openSourceWindowHTML},
  {id:"skills",   title:"Skills",          icon:ICONS.cpu,      tile:GLYPHS.cpu,      grad:"linear-gradient(160deg,#fbbf24,#c2650a)", w:520, h:520, html:skillsWindowHTML},
  {id:"terminal", title:"Konsole", winTitle:"hardik@fedora: ~ — Konsole",         icon:ICONS.terminal, tile:GLYPHS.terminal, grad:"linear-gradient(160deg,#3a3f47,#0c0e11)", w:740, h:560, html:termWindowHTML, onMount:mountTerminal},
  {id:"resume", title:"Resume", winTitle:"resume.pdf — Okular",          icon:ICONS.code,     tile:GLYPHS.doc,      grad:"linear-gradient(160deg,#f472b6,#a3116b)", w:720, h:580, html:resumeWindowHTML, onMount:mountResume},
  {id:"sysmon", title:"System Monitor", winTitle:"System Monitor",  icon:ICONS.cpu,      tile:GLYPHS.pulse,    grad:"linear-gradient(160deg,#22d3ee,#0f7186)", w:560, h:480, html:sysmonWindowHTML, onMount:mountSysmon},
  {id:"contact",  title:"Contact",         icon:ICONS.mail,     tile:GLYPHS.mail,     grad:"linear-gradient(160deg,#60c8f5,#2f80b8)", w:460, h:380, html:contactWindowHTML},
  {id:"settings", title:"System Settings", winTitle:"Wallpaper — System Settings", nodesk:true, icon:ICONS.cpu, tile:GLYPHS.cpu, grad:"linear-gradient(160deg,#94a3b8,#475569)", w:640, h:440, html:settingsWindowHTML, onMount:mountSettings},
];

/* =========================================================
   WINDOW MANAGER
   ========================================================= */
const desktop = document.getElementById('desktop');
const iconsWrap = document.getElementById('icons');
const taskbar = document.getElementById('taskbar');
let zTop = 20;
const openWins = {}; // id -> {el, minimized}

function buildIcons(){
  const colW = 92, rowH = 96, top0 = 18, left0 = 14, perCol = Math.max(3, Math.floor((window.innerHeight-140)/rowH));
  APPS.forEach((app, i)=>{
    if(app.nodesk) return;
    const d = document.createElement('div');
    d.className = 'dicon';
    d.tabIndex = 0;
    d.innerHTML = `${app.icon}<span>${app.title}</span>`;
    const col = Math.floor(i/perCol), row = i%perCol;
    d.style.left = (left0 + col*colW) + 'px';
    d.style.top = (top0 + row*rowH) + 'px';

    let sx=0, sy=0, ox=0, oy=0, dragged=false;
    d.addEventListener('pointerdown', e=>{
      dragged = false;
      sx=e.clientX; sy=e.clientY;
      ox=parseInt(d.style.left); oy=parseInt(d.style.top);
      d.setPointerCapture(e.pointerId);
      d.classList.add('dragging');
    });
    d.addEventListener('pointermove', e=>{
      if(!d.classList.contains('dragging')) return;
      const dx=e.clientX-sx, dy=e.clientY-sy;
      if(Math.abs(dx)>4 || Math.abs(dy)>4) dragged = true;
      if(!dragged) return;
      const maxX = window.innerWidth-84, maxY = window.innerHeight-96;
      d.style.left = Math.max(0, Math.min(ox+dx, maxX)) + 'px';
      d.style.top = Math.max(0, Math.min(oy+dy, maxY)) + 'px';
    });
    d.addEventListener('pointerup', ()=>{
      d.classList.remove('dragging');
      if(!dragged) toggleApp(app.id);
    });
    d.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' ') toggleApp(app.id); });
    iconsWrap.appendChild(d);
  });
}

function buildLauncherGrid(){
  const grid = document.getElementById('lm-grid');
  APPS.forEach(app=>{
    const d = document.createElement('div');
    d.className = 'lm-app';
    d.dataset.name = app.title.toLowerCase(); d.dataset.id = app.id;
    d.innerHTML = `${app.icon}<span>${app.title}</span>`;
    d.addEventListener('click', ()=>{ toggleApp(app.id, true); closeLauncher(); });
    grid.appendChild(d);
  });
}

function toggleApp(id, forceOpen){
  const existing = openWins[id];
  if(existing && !forceOpen){
    if(existing.minimized){ restoreWin(id); } else { focusWin(id); }
    return;
  }
  if(existing){ restoreWin(id); focusWin(id); return; }
  openApp(id);
}

function openApp(id){
  const app = APPS.find(a=>a.id===id);
  if(!app) return;
  const win = document.createElement('div');
  win.className = 'win focused';
  win.dataset.id = id;

  const isMobile = window.innerWidth <= 720;
  const w = isMobile ? window.innerWidth - 8 : app.w;
  const h = isMobile ? Math.min(window.innerHeight - 100, app.h+60) : app.h;
  const x = isMobile ? 4 : 150 + Object.keys(openWins).length*26;
  const y = isMobile ? 10 : 50 + Object.keys(openWins).length*24;

  win.style.width = w+'px';
  win.style.height = h+'px';
  win.style.left = x+'px';
  win.style.top = y+'px';
  win.style.zIndex = ++zTop;

  win.innerHTML = `
    <div class="titlebar">
      <span class="ticon">${app.icon}</span>
      <span class="ttitle">${app.winTitle||app.title}</span>
      <div class="wbtns">
        <button class="wbtn wmin" aria-label="Minimize">${ICONS.min}</button>
        <button class="wbtn wmax" aria-label="Maximize">${ICONS.max}</button>
        <button class="wbtn close wclose" aria-label="Close">${ICONS.close}</button>
      </div>
    </div>
    <div class="wbody">${app.html()}</div>
    <div class="resizer"></div>
  `;
  desktop.appendChild(win);
  openWins[id] = {el:win, minimized:false};

  makeDraggable(win);
  makeResizable(win);
  win.addEventListener('pointerdown', ()=>focusWin(id));
  win.querySelector('.wclose').addEventListener('click', e=>{e.stopPropagation(); closeWin(id);});
  win.querySelector('.wmin').addEventListener('click', e=>{e.stopPropagation(); minimizeWin(id);});
  win.querySelector('.wmax').addEventListener('click', e=>{e.stopPropagation(); toggleMaximize(id);});
  win.querySelector('.titlebar').addEventListener('dblclick', ()=>toggleMaximize(id));

  if(app.onMount) app.onMount(win);
  addTaskbarEntry(app, id);
  focusWin(id);
}

function addTaskbarEntry(app, id){
  const btn = document.createElement('div');
  btn.className = 'task-btn active';
  btn.dataset.id = id;
  btn.innerHTML = `${app.icon}<span>${app.title}</span>`;
  btn.addEventListener('click', ()=>{
    const w = openWins[id];
    if(!w) return;
    if(w.minimized){ restoreWin(id); focusWin(id); }
    else if(w.el.classList.contains('focused')){ minimizeWin(id); }
    else { focusWin(id); }
  });
  taskbar.appendChild(btn);
}

function focusWin(id){
  Object.entries(openWins).forEach(([k,v])=>v.el.classList.remove('focused'));
  document.querySelectorAll('.task-btn').forEach(b=>b.classList.remove('active'));
  const w = openWins[id];
  if(!w) return;
  w.el.style.zIndex = ++zTop;
  w.el.classList.add('focused');
  const tb = taskbar.querySelector(`.task-btn[data-id="${id}"]`);
  if(tb) tb.classList.add('active');
}

function minimizeWin(id){
  const w = openWins[id];
  if(!w) return;
  w.el.style.display = 'none';
  w.minimized = true;
  w.el.classList.remove('focused');
  const tb = taskbar.querySelector(`.task-btn[data-id="${id}"]`);
  if(tb) tb.classList.remove('active');
}
function restoreWin(id){
  const w = openWins[id];
  if(!w) return;
  w.el.style.display = 'flex';
  w.minimized = false;
}
function closeWin(id){
  const w = openWins[id];
  if(!w) return;
  w.el.classList.add('closing');
  setTimeout(()=>w.el.remove(), 150);
  delete openWins[id];
  const tb = taskbar.querySelector(`.task-btn[data-id="${id}"]`);
  if(tb) tb.remove();
}
function toggleMaximize(id){
  const w = openWins[id];
  if(!w) return;
  const el = w.el;
  if(el.classList.contains('maximized')){
    el.classList.remove('maximized');
    const s = el.dataset.prev ? JSON.parse(el.dataset.prev) : null;
    if(s){ el.style.left=s.l; el.style.top=s.t; el.style.width=s.w; el.style.height=s.h; }
  } else {
    el.dataset.prev = JSON.stringify({l:el.style.left,t:el.style.top,w:el.style.width,h:el.style.height});
    el.classList.add('maximized');
    el.style.left='0px'; el.style.top='0px';
    el.style.width='100vw'; el.style.height=(window.innerHeight-64)+'px';
  }
  focusWin(id);
}

/* ---- Drag & resize (pointer events cover mouse + touch) ---- */
function snapWin(win,e){
  const W=innerWidth,H=innerHeight-64; let g=null;
  if(e.clientY<=4){ toggleMaximize(win.dataset.id); return; }
  if(e.clientX<=4) g=[0,0,W/2,H]; else if(e.clientX>=W-5) g=[W/2,0,W/2,H];
  if(!g) return;
  if(!win.dataset.prev) win.dataset.prev=JSON.stringify({l:win.style.left,t:win.style.top,w:win.style.width,h:win.style.height});
  win.style.left=g[0]+'px'; win.style.top=g[1]+'px'; win.style.width=g[2]+'px'; win.style.height=g[3]+'px';
}
function makeDraggable(win){
  const bar = win.querySelector('.titlebar');
  let sx=0, sy=0, ox=0, oy=0, dragging=false;
  bar.addEventListener('pointerdown', e=>{
    if(win.classList.contains('maximized')) return;
    if(e.target.closest('.wbtns')) return;
    dragging = true;
    bar.setPointerCapture(e.pointerId);
    sx=e.clientX; sy=e.clientY;
    ox=parseInt(win.style.left); oy=parseInt(win.style.top);
  });
  bar.addEventListener('pointermove', e=>{
    if(!dragging) return;
    let nx = ox + (e.clientX-sx);
    let ny = oy + (e.clientY-sy);
    ny = Math.max(0, Math.min(ny, window.innerHeight-64-30));
    win.style.left = nx+'px';
    win.style.top = ny+'px';
  });
  ['pointerup','pointercancel'].forEach(ev=>bar.addEventListener(ev, e=>{ if(dragging && ev==='pointerup' && Math.hypot(e.clientX-sx,e.clientY-sy)>8) snapWin(win,e); dragging=false; }));
}
function makeResizable(win){
  const r = win.querySelector('.resizer');
  let sx=0, sy=0, ow=0, oh=0, resizing=false;
  r.addEventListener('pointerdown', e=>{
    resizing = true;
    r.setPointerCapture(e.pointerId);
    sx=e.clientX; sy=e.clientY;
    ow=win.offsetWidth; oh=win.offsetHeight;
    e.stopPropagation();
  });
  r.addEventListener('pointermove', e=>{
    if(!resizing) return;
    win.style.width = Math.max(300, ow+(e.clientX-sx))+'px';
    win.style.height = Math.max(220, oh+(e.clientY-sy))+'px';
  });
  ['pointerup','pointercancel'].forEach(ev=>r.addEventListener(ev, ()=>resizing=false));
}
function reflowWindows(){
  const panelH = 64;
  Object.values(openWins).forEach(w=>{
    const el = w.el;
    if(el.classList.contains('maximized')){
      el.style.width = '100vw';
      el.style.height = (window.innerHeight - panelH) + 'px';
      return;
    }
    const maxW = window.innerWidth - 8, maxH = window.innerHeight - panelH - 8;
    if(el.offsetWidth > maxW) el.style.width = maxW + 'px';
    if(el.offsetHeight > maxH) el.style.height = maxH + 'px';
    const maxL = Math.max(0, window.innerWidth - 60), maxT = Math.max(0, window.innerHeight - panelH - 40);
    if(parseInt(el.style.left) > maxL) el.style.left = maxL + 'px';
    if(parseInt(el.style.top) > maxT) el.style.top = maxT + 'px';
  });
}
window.addEventListener('resize', reflowWindows);

/* ---- Projects window behavior ---- */
function mountProjects(win){
  const grid=win.querySelector('#repoGrid'); let view='icons', filter='all';
  const rows=l=>'<table class="fm-table"><thead><tr><th>Name</th><th>Language</th><th>Stars</th><th>Forks</th><th>Type</th></tr></thead><tbody>'+l.map(x=>'<tr class="fm-row" data-repo="'+x.name+'"><td>'+ICONS.folder+x.name+'</td><td><span class="lang-dot" style="background:'+x.color+'"></span>'+x.lang+'</td><td>'+x.stars+'</td><td>'+x.forks+'</td><td>Folder</td></tr>').join('')+'</tbody></table>';
  function render(){
    const list=filter==='all'?REPOS:REPOS.filter(x=>filter==='JavaScript'?(x.lang==='JavaScript'||x.lang==='TypeScript'):x.lang===filter);
    grid.className=view==='icons'?'fm-grid':'fm-listwrap';
    grid.innerHTML=view==='icons'?list.map(repoCardHTML).join(''):rows(list);
    grid.querySelectorAll('[data-repo]').forEach(el=>el.addEventListener(view==='icons'?'click':'dblclick',()=>showRepoModal(win,el.dataset.repo)));
    grid.querySelectorAll('.fm-row').forEach(el=>el.addEventListener('click',()=>{ grid.querySelectorAll('.fm-row').forEach(y=>y.classList.remove('sel')); el.classList.add('sel'); }));
    win.querySelector('#fmStatus').textContent=list.length+(list.length===1?' folder':' folders')+' · the-onewho-knocks';
    win.querySelectorAll('.fm-vbtn').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
  }
  win.querySelectorAll('.fm-item[data-filter]').forEach(item=>item.addEventListener('click',()=>{ win.querySelectorAll('.fm-item').forEach(i=>i.classList.remove('active')); item.classList.add('active'); filter=item.dataset.filter; render(); }));
  win.querySelectorAll('.fm-vbtn').forEach(b=>b.addEventListener('click',()=>{ view=b.dataset.v; render(); }));
  win.querySelector('.fm-zoom').addEventListener('input',e=>grid.style.setProperty('--cw',(110+e.target.value*1.3)+'px'));
  const gh=win.querySelector('.fm-item[data-action="gh"]'); if(gh) gh.addEventListener('click',()=>window.open('https://github.com/the-onewho-knocks','_blank','noopener'));
  render();
}
function showRepoModal(win, name){
  const r = REPOS.find(x=>x.name===name);
  if(!r) return;
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `<div class="modal">
    <h3>${r.name}</h3>
    <p>${r.desc}</p>
    ${diagramHTML(r.name)}
    <div class="mrow"><span>Language</span><b>${r.lang}</b></div>
    <div class="mrow"><span>Stars</span><b>${r.stars}</b></div>
    <div class="mrow"><span>Forks</span><b>${r.forks}</b></div>
    <div class="modal-actions">
      <button class="btn btn-accent" data-open>Open on GitHub</button>
      <button class="btn btn-ghost" data-close>Close</button>
    </div>
  </div>`;
  win.querySelector('.wbody').appendChild(overlay);
  overlay.addEventListener('click', e=>{ if(e.target===overlay) overlay.remove(); });
  overlay.querySelector('[data-close]').addEventListener('click', ()=>overlay.remove());
  overlay.querySelector('[data-open]').addEventListener('click', ()=>window.open(r.url,'_blank','noopener'));
}

/* =========================================================
   LAUNCHER MENU
   ========================================================= */
const launcherBtn = document.getElementById('launcher-btn');
const launcherMenu = document.getElementById('launcher-menu');
const lmSearch = document.getElementById('lm-search-input');
function openLauncher(){ launcherMenu.classList.add('open'); launcherBtn.classList.add('open'); lmSearch.value=''; filterLauncher(''); setTimeout(()=>lmSearch.focus(),20); }
function closeLauncher(){ launcherMenu.classList.remove('open'); launcherBtn.classList.remove('open'); }
document.querySelectorAll('.lm-nav').forEach(btn=>{
  btn.addEventListener('click', ()=>{ document.querySelectorAll('.lm-nav').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); const fav=btn.dataset.tab==='fav'; document.querySelectorAll('.lm-app').forEach(a=>{ a.style.display=(!fav||['about','projects','terminal','resume'].includes(a.dataset.id))?'flex':'none'; }); });
});
document.querySelector('.lm-power').addEventListener('click', ()=>{
  closeLauncher();
  const hintEl = document.getElementById('hint');
  hintEl.textContent = "Restarting Fedora… replaying the boot intro";
  hintEl.classList.add('show');
  setTimeout(()=>location.reload(), 1300);
});
launcherBtn.addEventListener('click', e=>{
  e.stopPropagation();
  launcherMenu.classList.contains('open') ? closeLauncher() : openLauncher();
});
document.addEventListener('click', e=>{
  if(launcherMenu.classList.contains('open') && !launcherMenu.contains(e.target) && e.target!==launcherBtn){
    closeLauncher();
  }
});
function filterLauncher(q){
  q = q.trim().toLowerCase();
  document.querySelectorAll('.lm-app').forEach(a=>{
    a.style.display = a.dataset.name.includes(q) ? 'flex' : 'none';
  });
}
lmSearch.addEventListener('input', ()=>filterLauncher(lmSearch.value));

/* =========================================================
   CLOCK
   ========================================================= */
function tickClock(){
  const now = new Date();
  const time = now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', second:'2-digit'});
  const date = now.toLocaleDateString([], {weekday:'short', day:'2-digit', month:'short', year:'numeric'});
  document.getElementById('clock').innerHTML = `${time}<span class="date">${date}</span>`;
}
tickClock();
setInterval(tickClock, 1000);

/* Tray popovers */
function wireTray(){
  const netBtn=document.getElementById('netBtn'), volBtn=document.getElementById('volBtn');
  const netPop=document.getElementById('netPop'), volPop=document.getElementById('volPop');
  function closePops(){ netPop.classList.remove('open'); volPop.classList.remove('open'); netBtn.classList.remove('open'); volBtn.classList.remove('open'); }
  netBtn.addEventListener('click', e=>{ e.stopPropagation(); const willOpen=!netPop.classList.contains('open'); closePops(); if(willOpen){ netPop.classList.add('open'); netBtn.classList.add('open'); } });
  volBtn.addEventListener('click', e=>{ e.stopPropagation(); const willOpen=!volPop.classList.contains('open'); closePops(); if(willOpen){ volPop.classList.add('open'); volBtn.classList.add('open'); } });
  document.addEventListener('click', closePops);
  [netPop, volPop].forEach(p=>p.addEventListener('click', e=>e.stopPropagation()));
  const slider=document.getElementById('volSlider'), volVal=document.getElementById('volVal');
  slider.addEventListener('input', ()=>volVal.textContent=slider.value);
  const netMeta=document.getElementById('netMeta');
  function netTick(){ netMeta.textContent = `↓ ${(Math.random()*40+5).toFixed(1)} Mbps · ↑ ${(Math.random()*8+1).toFixed(1)} Mbps`; }
  netTick(); setInterval(netTick, 2000);
  document.querySelectorAll('.pager i').forEach(dot=>{
    dot.addEventListener('click', ()=>{
      document.querySelectorAll('.pager i').forEach(d=>d.classList.remove('on'));
      dot.classList.add('on');
    });
  });
}
wireTray();

/* Subtle wallpaper parallax */
document.addEventListener('pointermove', e=>{
  if(e.pointerType==='touch') return;
  const x = (e.clientX/window.innerWidth - 0.5) * 10;
  const y = (e.clientY/window.innerHeight - 0.5) * 6;
  desktop.style.backgroundPosition = `calc(50% + ${x}px) calc(78% + ${y}px)`;
});

/* =========================================================
   INIT
   ========================================================= */
buildIcons();
buildLauncherGrid();

const PARTS=id=>{ if(!window.tsParticles) return; tsParticles.load(id,{fullScreen:{enable:false},detectRetina:true,fpsLimit:60,particles:{number:{value:42},color:{value:["#3daee9","#8b7cf6"]},links:{enable:true,color:"#8b7cf6",opacity:.22,distance:130},move:{enable:true,speed:.5},opacity:{value:.5},size:{value:{min:1,max:2.4}}},interactivity:{detectsOn:"window",events:{onHover:{enable:true,mode:"repulse"}},modes:{repulse:{distance:90}}}}); };

let desktopStarted=false;
function startDesktop(){
  if(desktopStarted) return; desktopStarted=true;
  const intro=document.getElementById('intro'); if(intro) intro.remove();
  PARTS('dparticles');
  if(window.gsap) gsap.from('#panel',{y:48,duration:.7,ease:'power3.out'});
  setTimeout(()=>openApp('terminal'),700);
  setTimeout(()=>notify('Welcome to Fedora','Session started for hardik. Right-click the desktop, or click the clock for the calendar.','Fedora KDE Plasma'),2600);
  const hint=document.getElementById('hint');
  setTimeout(()=>hint.classList.add('show'),1800);
  setTimeout(()=>hint.classList.remove('show'),5600);
}

function notify(title,body,app){
  const box=document.getElementById('notifs'), n=document.createElement('div'); n.className='notif';
  n.innerHTML='<div class="n-ic">'+ICONS.user+'</div><div class="n-tx"><div class="n-app">'+(app||'Fedora')+'</div><b>'+title+'</b><p>'+body+'</p></div><button class="n-x" aria-label="Dismiss">\u2715</button>';
  box.appendChild(n);
  const kill=()=>{n.classList.add('out');setTimeout(()=>n.remove(),260);};
  n.querySelector('.n-x').addEventListener('click',kill); setTimeout(kill,6500);
}
(function realism(){
  const osd=document.getElementById('osd'); let ot;
  document.getElementById('volSlider').addEventListener('input',e=>{
    osd.querySelector('i').style.width=e.target.value+'%'; osd.querySelector('span').textContent=e.target.value+'%';
    osd.classList.add('show'); clearTimeout(ot); ot=setTimeout(()=>osd.classList.remove('show'),1400);
  });
  const ctx=document.getElementById('ctx');
  const items=[{t:'Open Konsole',a:()=>toggleApp('terminal',true)},{t:'Open Projects',a:()=>toggleApp('projects',true)},{sep:1},
    {t:'Add Widgets\u2026',a:()=>notify('Add Widgets','Widgets are locked on this desktop.','Plasma')},
    {t:'Configure Desktop and Wallpaper…',a:()=>toggleApp('settings',true)},{sep:1},
    {t:'Restart Fedora (replay intro)',a:()=>location.reload()},{t:'About Hardik',a:()=>toggleApp('about',true)}];
  ctx.innerHTML=items.map((it,i)=>it.sep?'<div class="ctx-sep"></div>':'<div class="ctx-i" data-i="'+i+'">'+it.t+'</div>').join('');
  ctx.addEventListener('click',e=>{const el=e.target.closest('.ctx-i'); if(el) items[+el.dataset.i].a(); ctx.classList.remove('open');});
  desktop.addEventListener('contextmenu',e=>{
    if(e.target.closest('.win')) return; e.preventDefault();
    ctx.classList.add('open');
    ctx.style.left=Math.min(e.clientX,innerWidth-ctx.offsetWidth-8)+'px'; ctx.style.top=Math.min(e.clientY,innerHeight-ctx.offsetHeight-70)+'px';
  });
  document.addEventListener('click',()=>ctx.classList.remove('open'));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') ctx.classList.remove('open'); });
  const pop=document.getElementById('calPop'), clock=document.getElementById('clock'); let view=new Date();
  function render(){
    const now=new Date(), y=view.getFullYear(), m=view.getMonth(), first=new Date(y,m,1).getDay(), days=new Date(y,m+1,0).getDate();
    let c=['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>'<b>'+d+'</b>').join('');
    for(let i=0;i<first;i++) c+='<i></i>';
    for(let d=1;d<=days;d++) c+='<span class="'+((d===now.getDate()&&m===now.getMonth()&&y===now.getFullYear())?'today':'')+'">'+d+'</span>';
    pop.innerHTML='<div class="cal-big">'+now.toLocaleDateString([],{weekday:'long'})+'<small>'+now.toLocaleDateString([],{day:'numeric',month:'long',year:'numeric'})+'</small></div><div class="cal-nav"><button data-n="-1">\u2039</button><span>'+view.toLocaleDateString([],{month:'long',year:'numeric'})+'</span><button data-n="1">\u203A</button></div><div class="cal-grid">'+c+'</div>';
    pop.querySelectorAll('button').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();view=new Date(view.getFullYear(),view.getMonth()+(+b.dataset.n),1);render();}));
  }
  clock.style.cursor='pointer';
  clock.addEventListener('click',e=>{e.stopPropagation(); document.querySelectorAll('.tray-pop').forEach(x=>{if(x!==pop)x.classList.remove('open');}); if(pop.classList.toggle('open')){view=new Date();render();}});
  pop.addEventListener('click',e=>e.stopPropagation());
  document.addEventListener('click',()=>pop.classList.remove('open'));
})();

document.addEventListener('keydown',e=>{
  if(e.ctrlKey&&e.altKey&&e.key.toLowerCase()==='t'){ e.preventDefault(); toggleApp('terminal',true); }
  if(e.altKey&&e.code==='Space'){ e.preventDefault(); openKRunner(); }
});

const SUPRA_BG=getComputedStyle(desktop).backgroundImage;
const WALLS=[{id:'supra',n:'Neon Supra'},{id:'fedora',n:'Fedora Blue',bg:'radial-gradient(900px 600px at 80% 10%,rgba(90,160,255,.35),transparent 60%),linear-gradient(160deg,#0b1a33,#16396a 55%,#2a6fb0)'},{id:'midnight',n:'Midnight',bg:'radial-gradient(900px 600px at 20% 0%,rgba(139,124,246,.35),transparent 60%),linear-gradient(160deg,#07070f,#15102e 60%,#2a1b55)'},{id:'ember',n:'Ember',bg:'linear-gradient(160deg,#1a0b14,#4a1530 55%,#c2410c)'}];
let wallCur='supra';
function settingsWindowHTML(){
  return '<div class="fm"><div class="fm-side"><h4>Appearance</h4><div class="fm-item active">Wallpaper</div><div class="fm-item">Colors</div><div class="fm-item">Window Decorations</div><h4>System</h4><div class="fm-item">About this System</div></div><div class="fm-col"><div class="fm-bar"><b>Wallpaper</b></div><div class="fm-main"><div class="wp-grid">'+WALLS.map(w=>'<div class="wp-i'+(w.id===wallCur?' sel':'')+'" data-w="'+w.id+'"><div class="wp-th" data-bg="'+(w.bg||'')+'"></div><span>'+w.n+'</span></div>').join('')+'</div></div></div></div>';
}
function mountSettings(win){
  win.querySelectorAll('.wp-th').forEach(t=>{ t.style.background=t.dataset.bg||SUPRA_BG; t.style.backgroundSize='cover'; t.style.backgroundPosition='center'; });
  win.querySelectorAll('.wp-i').forEach(i=>i.addEventListener('click',()=>{
    const w=WALLS.find(x=>x.id===i.dataset.w); wallCur=w.id;
    desktop.style.background=w.bg||'';
    win.querySelectorAll('.wp-i').forEach(x=>x.classList.toggle('sel',x===i));
    notify('Wallpaper changed',w.n,'System Settings');
  }));
}
function party(){
  notify('Party mode','Konami code accepted \uD83C\uDF89','Easter egg');
  desktop.style.transition='filter .6s'; let k=0;
  const iv=setInterval(()=>{ k++; desktop.style.filter=k>6?'':'hue-rotate('+(k*60)+'deg) saturate(1.5)'; if(k>6) clearInterval(iv); },500);
}
(function extras(){
  const seq=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']; let kp=[];
  document.addEventListener('keydown',e=>{ kp.push(e.key); kp=kp.slice(-10); if(kp.join()===seq.join()){ kp=[]; party(); } });
  const wt=document.getElementById('wTime'), wd=document.getElementById('wDate');
  function tickW(){ const n=new Date(); wt.textContent=n.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}); wd.textContent=n.toLocaleDateString([], {weekday:'long',day:'numeric',month:'long'}); }
  tickW(); setInterval(tickW,1000);
  const kr=document.getElementById('krunner'), inp=document.getElementById('krIn'), res=document.getElementById('krRes'); let list=[], sel=0;
  const extra=[{t:'GitHub profile',s:'Open github.com/the-onewho-knocks',run:()=>window.open('https://github.com/the-onewho-knocks','_blank','noopener'),icon:ICONS.gh},{t:'Restart',s:'Replay boot intro',run:()=>location.reload(),icon:ICONS.close}];
  const all=()=>APPS.map(a=>({t:a.title,s:'Application',run:()=>toggleApp(a.id,true),icon:a.icon})).concat(extra);
  function draw(){ const q=inp.value.trim().toLowerCase(); list=all().filter(x=>!q||x.t.toLowerCase().includes(q)); sel=0;
    res.innerHTML=list.map((x,i)=>'<div class="kr-i'+(i===0?' on':'')+'" data-i="'+i+'">'+x.icon+'<div><b>'+x.t+'</b><small>'+x.s+'</small></div></div>').join('')||'<div class="kr-none">No matches</div>'; }
  const mark=()=>res.querySelectorAll('.kr-i').forEach((el,i)=>el.classList.toggle('on',i===sel));
  const close=()=>kr.classList.remove('open');
  window.openKRunner=()=>{ kr.classList.add('open'); inp.value=''; draw(); inp.focus(); };
  inp.addEventListener('input',draw);
  inp.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); else if(e.key==='ArrowDown'){ e.preventDefault(); sel=Math.min(list.length-1,sel+1); mark(); } else if(e.key==='ArrowUp'){ e.preventDefault(); sel=Math.max(0,sel-1); mark(); } else if(e.key==='Enter'&&list[sel]){ list[sel].run(); close(); } });
  res.addEventListener('click',e=>{ const el=e.target.closest('.kr-i'); if(el){ list[+el.dataset.i].run(); close(); } });
  kr.addEventListener('click',e=>{ if(e.target===kr) close(); });
})();

function runIntro(){
  const intro=document.getElementById('intro');
  if(!window.gsap||matchMedia('(prefers-reduced-motion: reduce)').matches){ startDesktop(); return; }
  const scene=document.getElementById('scene'), screen=document.getElementById('monScreen');
  const fit=innerWidth/innerHeight>=1 ? Math.max(innerWidth/740,innerHeight/592) : Math.min(innerWidth/740,innerHeight/592);
  gsap.set(scene,{scale:fit,opacity:0});
  const r=screen.getBoundingClientRect();
  const f=Math.max(innerWidth/r.width,innerHeight/r.height)*1.03;
  const px=r.left+r.width/2-innerWidth/2, py=r.top+r.height/2-innerHeight/2;
  const lines=['[  OK  ] Reached target Basic System.','[  OK  ] Mounted /home (btrfs).','[  OK  ] Started Network Manager.','[  OK  ] Started Firewall (firewalld).','[  OK  ] Started Bluetooth service.','[  OK  ] Started Power Profiles Daemon.','[  OK  ] Started Simple Desktop Display Manager.','[  OK  ] Reached target Graphical Interface.','','Fedora Linux 44 (KDE Plasma Desktop Edition)','Starting session for hardik\u2026'];
  document.getElementById('osLog').innerHTML=lines.map(l=>'<p>'+l.replace('OK','<b>OK</b>')+'</p>').join('');
  const tl=gsap.timeline();
  tl.to(scene,{opacity:1,duration:1.2})
    .to(screen,{boxShadow:'0 0 60px rgba(150,120,255,.65)',duration:.6},1.4)
    .to('.osSplash',{opacity:1,duration:.6},1.4)
    .to('.fill',{clipPath:'inset(0% 0% 0% 0%)',duration:3.2,ease:'none'},2)
    .to('#bootFill',{width:'100%',duration:3.2,ease:'none'},2)
    .to(scene,{scale:fit*f,x:-f*px,y:-f*py,duration:2.8,ease:'power3.inOut'},2.4)
    .to('.osSplash',{opacity:0,duration:.35},5.4)
    .to('#osLog',{opacity:1,duration:.1},5.6)
    .to('#osLog p',{opacity:1,duration:.01,stagger:.13},5.7)
    .to(intro,{opacity:0,duration:.8},7.7)
    .call(startDesktop);
  document.getElementById('skipIntro').addEventListener('click',()=>{ tl.kill(); gsap.to(intro,{opacity:0,duration:.4,onComplete:startDesktop}); });
}
runIntro();
