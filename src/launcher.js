import { APPS } from './apps.js';
import { BREEZE, iconInstance } from './icons.js';
import { toggleApp } from './windowManager.js';
import { lock } from './lock.js';
import { exitOverview } from './overview.js';

/* =========================================================
   APPLICATION DASHBOARD (Matches Screenshot 2)
   ========================================================= */

export const dashOverlay = document.getElementById('app-dashboard');
export const dashInput = document.getElementById('dashSearchInput');
export const dashFavsGrid = document.getElementById('dashFavsGrid');
export const dashAppsGrid = document.getElementById('dashAppsGrid');
export const dashCatList = document.getElementById('dashCatList');

const FAVORITES_DEF = [
  { id: "firefox",  title: "Firefox",         icon: BREEZE.firefox },
  { id: "kontact",  title: "Kontact",         icon: BREEZE.kontact },
  { id: "settings", title: "System Settings", icon: BREEZE.settings },
  { id: "dolphin",  title: "Dolphin",         icon: BREEZE.dolphin },
  { id: "kwrite",    title: "KWrite",          icon: BREEZE.kwrite },
  { id: "konsole", title: "Konsole",         icon: BREEZE.terminal },
  { id: "discover", title: "Discover",        icon: BREEZE.discover }
];

const APP_CATEGORIES = {
  "firefox":  ["all", "recent", "internet"],
  "falkon":   ["all", "recent", "internet"],
  "terminal": ["all", "recent", "system", "dev", "utilities"],
  "konsole":  ["all", "recent", "system", "dev", "utilities"],
  "vscode":   ["all", "recent", "dev"],
  "pgadmin":  ["all", "recent", "dev", "office"],
  "dolphin":  ["all", "recent", "system", "utilities"],
  "projects": ["all", "recent", "system", "dev"],
  "discover": ["all", "recent", "system"],
  "settings": ["all", "recent", "system"],
  "clock":    ["all", "recent", "utilities"],
  "about":    ["all", "office", "utilities"],
  "resume":   ["all", "office"],
  "portfolio-resume": ["all", "office"],
  "profile": ["all", "office"],
  "skills":   ["all", "edu", "dev"],
  "opensource":["all", "dev"],
  "sysmon":   ["all", "system", "utilities"],
  "kcalc":    ["all", "utilities", "edu"],
  "contact":  ["all", "internet", "office"],
  "kontact": ["office"], "kwrite": ["utilities", "office"], "lmstudio": ["dev"],
  "kooha": ["multimedia"], "kamoso": ["multimedia"]
};

const CATEGORIES = [['all', 'All Applications'], ['dev', 'Development'], ['internet', 'Internet'],
  ['multimedia', 'Multimedia'], ['office', 'Office'], ['system', 'System'], ['utilities', 'Utilities']];
let currentCat = "all";
let launcherTrigger;

export function buildDashboard(){
  if(!dashFavsGrid || !dashAppsGrid) return;

  // Build Favorites
  dashFavsGrid.innerHTML = FAVORITES_DEF.map(fav=>{
    return `<button type="button" class="dash-app-btn fav-tile" data-id="${fav.id}">
      <div class="dash-app-icon">${iconInstance(fav.icon)}</div>
      <span class="dash-app-name">${fav.title}</span>
    </button>`;
  }).join("");

  dashFavsGrid.querySelectorAll('.dash-app-btn').forEach(tile=>{
    tile.addEventListener('click', ()=>{
      closeDashboard();
      toggleApp(tile.dataset.id, true);
    });
  });

  // Build Applications Grid
  renderAppsGrid();

  // Wire Category Clicks
  dashCatList.innerHTML = CATEGORIES.map(([id, name]) =>
    `<button type="button" class="dash-cat-btn" data-cat="${id}" aria-pressed="${id === currentCat}">${name}</button>`).join('');
  dashCatList.querySelectorAll('.dash-cat-btn').forEach(item=>{
    item.addEventListener('click', ()=>{
      dashCatList.querySelectorAll('.dash-cat-btn').forEach(x=>x.setAttribute('aria-pressed', String(x === item)));
      currentCat = item.dataset.cat;
      filterDashboard(dashInput.value);
    });
  });

  // Wire Power Buttons
  document.getElementById('dashLogout')?.addEventListener('click', ()=>{
    closeDashboard();
    lock();
  });

  document.getElementById('dashRestart')?.addEventListener('click', ()=>{
    closeDashboard();
    const hintEl = document.getElementById('hint');
    hintEl.textContent = "Restarting Fedora… replaying boot sequence";
    hintEl.classList.add('show');
    setTimeout(()=>location.reload(), 1200);
  });

  document.getElementById('dashShutdown')?.addEventListener('click', ()=>{
    closeDashboard();
    document.body.style.transition = 'opacity 0.8s ease';
    document.body.style.opacity = '0';
    setTimeout(()=>{
      document.body.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;background:#05070a;color:#94a3b8;font-family:sans-serif;">
        <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>
        <h2 style="color:#fff;margin-top:20px;">System Powered Off</h2>
        <p>Hardik Borse — Fedora KDE Workstation</p>
        <button onclick="location.reload()" style="margin-top:20px;padding:10px 24px;border:none;border-radius:6px;background:#3daee9;color:#fff;font-weight:600;cursor:pointer;">Power On</button>
      </div>`;
      document.body.style.opacity = '1';
    }, 800);
  });
}

function renderAppsGrid(){
  dashAppsGrid.innerHTML = APPS.map(app=>{
    return `<button type="button" class="dash-app-btn app-tile" data-id="${app.id}" data-name="${app.title.toLowerCase()}">
      <div class="dash-app-icon">${iconInstance(app.icon)}</div>
      <span class="dash-app-name">${app.title}</span>
    </button>`;
  }).join("");

  dashAppsGrid.querySelectorAll('.dash-app-btn').forEach(tile=>{
    tile.addEventListener('click', ()=>{
      closeDashboard();
      toggleApp(tile.dataset.id, true);
    });
  });
}

export function openDashboard(){
  if (document.querySelector('#intro, #lock.show')) return;
  exitOverview();
  launcherTrigger = document.activeElement;
  dashOverlay.inert = false;
  dashOverlay.classList.add('open');
  dashInput.value = '';
  filterDashboard('');
  dashInput.focus();
}

export function closeDashboard(){
  dashOverlay.classList.remove('open');
  dashOverlay.inert = true;
  launcherTrigger?.focus();
}

export function toggleDashboard(){
  dashOverlay.classList.contains('open') ? closeDashboard() : openDashboard();
}

export function filterDashboard(q){
  q = (q||'').trim().toLowerCase();

  dashAppsGrid.querySelectorAll('.app-tile').forEach(tile=>{
    const id = tile.dataset.id;
    const name = tile.dataset.name;
    const cats = APP_CATEGORIES[id] || ["all"];

    const matchesSearch = !q || name.includes(q) || id.includes(q);
    const matchesCat = q ? true : (currentCat === 'all' || cats.includes(currentCat));

    tile.style.display = (matchesSearch && matchesCat) ? 'flex' : 'none';
  });
}

dashInput?.addEventListener('input', ()=>filterDashboard(dashInput.value));
dashInput?.addEventListener('keydown', event => {
  if (event.key !== 'Enter') return;
  event.preventDefault();
  [...dashAppsGrid.children].find(tile => tile.style.display !== 'none')?.click();
});

dashOverlay?.addEventListener('click', e=>{
  if (!e.target.closest('button, input, a, label, select, textarea')) closeDashboard();
});

document.addEventListener('keydown', e=>{
  if(e.key === 'Escape' && dashOverlay?.classList.contains('open')){
    closeDashboard();
  }
  // Meta key or Super key
  if(e.key === 'Meta' || e.key === 'OS'){
    toggleDashboard();
  }
});

/* Legacy Launcher Grid support if needed */
export function buildLauncherGrid(){
  buildDashboard();
}
