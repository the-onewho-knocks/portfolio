import { WIDGETS, isOn, toggleWidget } from './widgets.js';
import { APPS } from './apps.js';
import { BREEZE } from './icons.js';
import { notify } from './notifications.js';
import { desktop, iconsWrap, openApp, toggleApp, openWins } from './windowManager.js';
import { toggleDashboard } from './launcher.js';

/* =========================================================
   TOP STATUS BAR (Matches Screenshot 1 & 3)
   ========================================================= */

let timerSeconds = 0;
let timerRunning = false;
let timerInterval = null;

export function wireTopBar(){
  const topAudioBtn = document.getElementById('topAudioBtn');
  const topNetBtn = document.getElementById('topNetBtn');
  const topSearchBtn = document.getElementById('topSearchBtn');
  const topTimerBtn = document.getElementById('topTimerBtn');
  const topTimerText = document.getElementById('topTimer');
  const topNotifBtn = document.getElementById('topNotifBtn');
  const topThemeBtn = document.getElementById('topThemeBtn');
  const topFsBtn = document.getElementById('topFsBtn');
  const topPowerBtn = document.getElementById('topPowerBtn');
  const volPop = document.getElementById('volPop');
  const netPop = document.getElementById('netPop');

  // Audio Popover
  topAudioBtn?.addEventListener('click', e=>{
    e.stopPropagation();
    netPop?.classList.remove('open');
    volPop?.classList.toggle('open');
  });

  // Network Popover
  topNetBtn?.addEventListener('click', e=>{
    e.stopPropagation();
    volPop?.classList.remove('open');
    netPop?.classList.toggle('open');
  });

  // Search Button -> Open Application Dashboard
  topSearchBtn?.addEventListener('click', e=>{
    e.stopPropagation();
    toggleDashboard();
  });

  // Stopwatch / Timer: click to start/stop, double click to reset
  topTimerBtn?.addEventListener('click', ()=>{
    if(timerRunning){
      clearInterval(timerInterval);
      timerRunning = false;
    } else {
      timerRunning = true;
      timerInterval = setInterval(()=>{
        timerSeconds++;
        const hh = String(Math.floor(timerSeconds/3600)).padStart(2,'0');
        const mm = String(Math.floor((timerSeconds%3600)/60)).padStart(2,'0');
        const ss = String(timerSeconds%60).padStart(2,'0');
        topTimerText.textContent = `${hh}:${mm}:${ss}`;
      }, 1000);
    }
  });

  topTimerBtn?.addEventListener('dblclick', ()=>{
    clearInterval(timerInterval);
    timerRunning = false;
    timerSeconds = 0;
    topTimerText.textContent = "00:00:00";
    notify("Timer Reset", "Stopwatch reset to 00:00:00", "Timer");
  });

  // Notification Bell
  topNotifBtn?.addEventListener('click', ()=>{
    notify("System Status", "All background services healthy · Kernel 7.2.5 · Wayland active", "Fedora KDE");
  });

  // Theme Toggle
  let darkTheme = true;
  topThemeBtn?.addEventListener('click', ()=>{
    darkTheme = !darkTheme;
    desktop.style.filter = darkTheme ? 'none' : 'brightness(1.15) contrast(0.95)';
    notify(darkTheme ? "Twilight Mode" : "Vibrant Day Mode", "Desktop appearance updated", "Theme");
  });

  // Fullscreen Toggle
  topFsBtn?.addEventListener('click', ()=>{
    if(!document.fullscreenElement){
      document.documentElement.requestFullscreen().catch(()=>{});
    } else {
      document.exitFullscreen().catch(()=>{});
    }
  });

  // Power Button
  topPowerBtn?.addEventListener('click', ()=>{
    toggleDashboard();
  });

  // Close popups on outer click
  document.addEventListener('click', ()=>{
    volPop?.classList.remove('open');
    netPop?.classList.remove('open');
  });
}

/* =========================================================
   TOP STATUS BAR CLOCK
   ========================================================= */

export function tickClock(){
  const now = new Date();
  // Top Bar Clock: "09:35:38 PM"
  const timeSec = now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true});
  const topClock = document.getElementById('topClock');
  if(topClock) topClock.textContent = timeSec;
}

tickClock();
setInterval(tickClock, 1000);

/* =========================================================
   FLOATING DOCK (Matches Screenshot 1, 2, 3)
   ========================================================= */

const DOCK_APPS = [
  { id: "launcher", title: "Applications",    icon: BREEZE.launcher, isLauncher: true },
  { id: "discover", title: "Discover",        icon: BREEZE.discover },
  { id: "settings", title: "System Settings", icon: BREEZE.settings },
  { id: "clock",    title: "Clock",           icon: BREEZE.clock },
  { id: "pgadmin",  title: "pgAdmin 4",       icon: BREEZE.pgadmin },
  { id: "dolphin",  title: "Dolphin",         icon: BREEZE.dolphin },
  { id: "falkon",   title: "Falkon",          icon: BREEZE.falkon },
  { id: "terminal", title: "kitty",           icon: BREEZE.kitty },
  { id: "firefox",  title: "Firefox",         icon: BREEZE.firefox },
  { id: "vscode",   title: "Visual Studio Code", icon: BREEZE.vscode }
];

export function buildDock(){
  const dock = document.getElementById('dock');
  if(!dock) return;

  dock.innerHTML = DOCK_APPS.map(item=>{
    return `<button class="dock-item" data-app="${item.id}" title="${item.title}" aria-label="${item.title}">
      <span class="dock-icon">${item.icon}</span>
      <span class="dock-dot"></span>
    </button>`;
  }).join("");

  dock.querySelectorAll('.dock-item').forEach(item=>{
    item.addEventListener('click', ()=>{
      const appId = item.dataset.app;
      if(appId === 'launcher'){
        toggleDashboard();
      } else {
        toggleApp(appId);
      }
    });
  });
}

export function updateDockIndicators(){
  const dock = document.getElementById('dock');
  if(!dock) return;

  dock.querySelectorAll('.dock-item').forEach(item=>{
    const appId = item.dataset.app;
    if(appId === 'launcher') return;
    const w = openWins[appId];
    if(w){
      item.classList.add('has-win');
      item.classList.toggle('active', w.el.classList.contains('focused') && !w.minimized);
    } else {
      item.classList.remove('has-win', 'active');
    }
  });
}

document.addEventListener('windowChange', updateDockIndicators);

/* Desktop Icon support */
export function buildIcons(){
  // Leave desktop clean like screenshot 1, but icons container is ready if user turns them on in Settings
  buildDock();
}

/* Subtle wallpaper parallax */
document.addEventListener('pointermove', e=>{
  if(e.pointerType==='touch') return;
  const x = (e.clientX/window.innerWidth - 0.5) * 8;
  const y = (e.clientY/window.innerHeight - 0.5) * 5;
  desktop.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
});

export const PARTS = id => {
  if(!window.tsParticles) return;
  tsParticles.load(id, {
    fullScreen: { enable: false },
    detectRetina: true,
    fpsLimit: 60,
    particles: {
      number: { value: 36 },
      color: { value: ["#c4b5fd", "#818cf8", "#38bdf8"] },
      links: { enable: true, color: "#818cf8", opacity: 0.16, distance: 130 },
      move: { enable: true, speed: 0.4 },
      opacity: { value: 0.45 },
      size: { value: { min: 1, max: 2.2 } }
    },
    interactivity: {
      detectsOn: "window",
      events: { onHover: { enable: true, mode: "repulse" } },
      modes: { repulse: { distance: 80 } }
    }
  });
};

export let desktopStarted = false;
export function startDesktop(){
  if(desktopStarted) return;
  desktopStarted = true;
  const intro = document.getElementById('intro');
  if(intro) intro.remove();
  PARTS('dparticles');

  wireTopBar();
  buildDock();

  // Open Dolphin maximized or default window matching screenshot 3!
  setTimeout(()=>{
    openApp('dolphin');
    updateDockIndicators();
  }, 600);

  setTimeout(()=>notify('Welcome to Fedora 41', 'Session active for hardik. Plasma 6.2 (Wayland).', 'Fedora KDE'), 2200);

  const hint = document.getElementById('hint');
  if(hint){
    hint.textContent = "Super key: Application Dashboard • Click dock items to launch • Top bar controls active";
    setTimeout(()=>hint.classList.add('show'), 1500);
    setTimeout(()=>hint.classList.remove('show'), 6000);
  }
}

// Global hotkeys
document.addEventListener('keydown', e=>{
  if(e.ctrlKey && e.altKey && e.key.toLowerCase()==='t'){
    e.preventDefault();
    toggleApp('terminal', true);
  }
  if(e.altKey && e.code==='Space'){
    e.preventDefault();
    toggleDashboard();
  }
});
