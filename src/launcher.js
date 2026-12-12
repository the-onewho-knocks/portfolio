import { party } from './animations.js';
import { APPS } from './apps.js';
import { BREEZE, ICONS } from './icons.js';
import { toggleApp } from './windowManager.js';
import { notify } from './notifications.js';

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
  { id: "contact",  title: "Kontact",         icon: BREEZE.kontact },
  { id: "settings", title: "System Settings", icon: BREEZE.settings },
  { id: "dolphin",  title: "Dolphin",         icon: BREEZE.dolphin },
  { id: "about",    title: "KWrite",          icon: BREEZE.kwrite },
  { id: "terminal", title: "Konsole",         icon: BREEZE.terminal },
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
  "skills":   ["all", "edu", "dev"],
  "opensource":["all", "dev"],
  "sysmon":   ["all", "system", "utilities"],
  "kcalc":    ["all", "utilities", "edu"],
  "contact":  ["all", "internet", "office"]
};

let currentCat = "recent";

export function buildDashboard(){
  if(!dashFavsGrid || !dashAppsGrid) return;

  // Build Favorites
  dashFavsGrid.innerHTML = FAVORITES_DEF.map(fav=>{
    return `<div class="dash-tile fav-tile" data-id="${fav.id}" tabindex="0">
      <div class="dash-tile-ic">${fav.icon}</div>
      <span class="dash-tile-name">${fav.title}</span>
    </div>`;
  }).join("");

  dashFavsGrid.querySelectorAll('.dash-tile').forEach(tile=>{
    tile.addEventListener('click', ()=>{
      toggleApp(tile.dataset.id, true);
      closeDashboard();
    });
  });

  // Build Applications Grid
  renderAppsGrid();

  // Wire Category Clicks
  dashCatList.querySelectorAll('.dash-cat-item').forEach(item=>{
    item.addEventListener('click', ()=>{
      dashCatList.querySelectorAll('.dash-cat-item').forEach(x=>x.classList.remove('active'));
      item.classList.add('active');
      currentCat = item.dataset.cat;
      filterDashboard(dashInput.value);
    });
  });

  // Wire Power Buttons
  document.getElementById('dashLogout')?.addEventListener('click', ()=>{
    closeDashboard();
    document.getElementById('lock')?.classList.remove('unlocked');
    notify('Session Locked', 'Click or press any key to unlock', 'Fedora');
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
    return `<div class="dash-tile app-tile" data-id="${app.id}" data-name="${app.title.toLowerCase()}" tabindex="0">
      <div class="dash-tile-ic">${app.icon}</div>
      <span class="dash-tile-name">${app.title}</span>
    </div>`;
  }).join("");

  dashAppsGrid.querySelectorAll('.dash-tile').forEach(tile=>{
    tile.addEventListener('click', ()=>{
      toggleApp(tile.dataset.id, true);
      closeDashboard();
    });
  });
}

export function openDashboard(){
  dashOverlay.classList.add('open');
  dashInput.value = '';
  filterDashboard('');
  setTimeout(()=>dashInput.focus(), 50);
}

export function closeDashboard(){
  dashOverlay.classList.remove('open');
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

dashOverlay?.addEventListener('click', e=>{
  if(e.target === dashOverlay) closeDashboard();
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
