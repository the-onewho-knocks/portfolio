import { APPS } from './apps.js';
import { iconInstance } from './icons.js';
import { WIDGETS, isOn, toggleWidget } from './widgets.js';
import { notify } from './notifications.js';
import { desktop, toggleApp, openWins } from './windowManager.js';
import { toggleDashboard } from './launcher.js';
import { mountWifiPanel } from './wifi.js';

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
  const setWifiOpen = mountWifiPanel(netPop, topNetBtn, () => toggleApp('settings', true));

  // Audio Popover
  topAudioBtn?.addEventListener('click', e=>{
    e.stopPropagation();
    setWifiOpen(false);
    volPop?.classList.toggle('open');
  });

  // Network Popover
  topNetBtn?.addEventListener('click', e=>{
    e.stopPropagation();
    volPop?.classList.remove('open');
    setWifiOpen(!netPop.classList.contains('open'));
  });

  // Search Button -> Open Application Dashboard
  topSearchBtn?.addEventListener('click', e=>{
    e.stopPropagation();
    setWifiOpen(false);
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
    setWifiOpen(false);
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
  document.getElementById('desktopDay').textContent = now.toLocaleDateString('en-GB', {weekday:'long'});
  document.getElementById('desktopDate').textContent = now.toLocaleDateString('en-GB', {day:'numeric', month:'short', year:'numeric'});
  document.getElementById('desktopTime').textContent = now.toLocaleTimeString('en-US', {hour:'2-digit', minute:'2-digit'});
}

tickClock();
setInterval(tickClock, 1000);

/* Bottom application taskbar */
const DOCK_APPS = [
  ['launcher', 'Applications', 'svg'],
  ['discover', 'Discover', 'png'],
  ['settings', 'System Settings', 'svg'],
  ['clock', 'Clock', 'svg'],
  ['pgadmin', 'pgAdmin 4', 'png'],
  ['falkon', 'Falkon', 'png'],
  ['dolphin', 'Dolphin', 'svg'],
  ['terminal', 'kitty', 'svg'],
  ['vscode', 'Visual Studio Code', 'png'],
  ['firefox', 'Firefox', 'png'],
  ['chatgpt', 'ChatGPT', 'png']
];

export function buildIcons() {
  const dock = document.getElementById('dock');
  dock.innerHTML = DOCK_APPS.map(([id, title, extension]) => {
    const icon = `<img class="dock-icon" src="assets/taskbar/${id}.${extension}" alt="">`;
    const label = `class="dock-item" data-app="${id}" aria-label="${title}" title="${title}"`;
    if (id === 'chatgpt') {
      return `<a ${label} href="https://chatgpt.com/" target="_blank" rel="noopener">${icon}</a>`;
    }
    return `<button type="button" ${label}>${icon}</button>`;
  }).join('');

  dock.querySelectorAll('button[data-app]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.app;
      if (id === 'launcher') toggleDashboard();
      else toggleApp(id);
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
  wireTopBar();

  const shortcuts = document.getElementById('icons');
  for (const id of ['projects', 'portfolio-resume', 'profile']) {
    const app = APPS.find(item => item.id === id);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'dicon';
    button.innerHTML = `${iconInstance(app.icon)}<span>${app.title}</span>`;
    button.addEventListener('click', () => toggleApp(id, true));
    shortcuts.append(button);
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
