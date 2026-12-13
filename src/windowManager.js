import { APPS } from './apps.js';
import { makeDraggable, makeResizable, fitRect, placeWindow, windowRect, snapRect, snapWin, genieFrames } from './gestures.js';
import { ICONS, iconInstance } from './icons.js';

/* =========================================================
   WINDOW MANAGER
   ========================================================= */
export const desktop = document.getElementById('desktop');
export const taskbar = document.getElementById('taskbar');
export let zTop = 20;
export const openWins = {}; // id -> {el, minimized}

function runGenie(w, opening, finish = () => {}) {
  const {el} = w;
  const running = w.motion;
  const progress = running ? running.effect.getComputedTiming().progress : null;
  running?.cancel();
  const duration = Number(desktop.dataset.animationDuration ?? 460);
  if (!duration || matchMedia('(prefers-reduced-motion: reduce)').matches || !el.offsetWidth) {
    w.motion = null;
    finish();
    return;
  }
  const anchor = document.querySelector(`#dock [data-app="${el.dataset.id}"]`) ??
    document.querySelector('#dock [data-app="launcher"]');
  const target = anchor.getBoundingClientRect();
  // offsetLeft and offsetTop keep the base rectangle independent of an interrupted animation.
  const rect = {left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight};
  const motion = el.animate(genieFrames(rect, target), {
    duration,
    direction: opening ? 'reverse' : 'normal',
    fill: 'both'
  });
  if (progress !== null) {
    const elapsed = opening ? 1 - progress : progress;
    motion.currentTime = elapsed * motion.effect.getTiming().duration;
  }
  w.motion = motion;
  motion.onfinish = () => {
    finish();
    motion.cancel();
    if (w.motion === motion) w.motion = null;
  };
}

export function toggleApp(id, forceOpen) {
  const existing = openWins[id];
  if (!existing) return openApp(id);
  if (existing.minimized) return restoreWin(id);
  if (!forceOpen && existing.el.classList.contains('focused')) return minimizeWin(id);
  focusWin(id);
}

export function openApp(id){
  if (openWins[id]) return toggleApp(id, true);
  const app = APPS.find(a=>a.id===id);
  if(!app) return;
  const win = document.createElement('section');
  win.className = 'win';
  win.dataset.id = id;
  win.setAttribute('aria-label', app.title);
  const available = snapRect('max');
  const cascade = Object.keys(openWins).length % 6 * 22;
  const w = Math.min(app.w, available.w - 12);
  const h = Math.min(app.h, available.h - 12);
  placeWindow(win, fitRect({
    l: (available.w - w) / 2 + cascade,
    t: available.t + (available.h - h) * .34 + cascade,
    w, h
  }));
  win.innerHTML = `
    <div class="titlebar">
      <span class="ticon">${iconInstance(app.icon)}</span>
      <span class="ttitle">${app.winTitle||app.title}</span>
      <div class="wbtns">
        <button class="wbtn wmin" aria-label="Minimize">${ICONS.min}</button>
        <button class="wbtn wmax" aria-label="Maximize">${ICONS.max}</button>
        <button class="wbtn close wclose" aria-label="Close">${ICONS.close}</button>
      </div>
    </div>
    <div class="wbody">${app.html(app)}</div>
    ${['n', 'e', 's', 'w', 'ne', 'se', 'sw', 'nw'].map(edge =>
      `<div class="resizer" data-edge="${edge}" aria-hidden="true"></div>`).join('')}
  `;
  desktop.appendChild(win);
  openWins[id] = {el:win, minimized:false};

  makeDraggable(win);
  makeResizable(win);
  win.addEventListener('pointerdown', ()=>focusWin(id));
  win.querySelector('.wclose').addEventListener('click', e=>{e.stopPropagation(); closeWin(id);});
  win.querySelector('.wmin').addEventListener('click', e=>{e.stopPropagation(); minimizeWin(id);});
  win.querySelector('.wmax').addEventListener('click', e=>{e.stopPropagation(); toggleMaximize(id);});
  win.querySelector('.titlebar').addEventListener('dblclick', e=>{ if (!e.target.closest('button')) toggleMaximize(id); });

  openWins[id].cleanup = app.onMount?.(win);
  addTaskbarEntry(app, id);
  focusWin(id);
  runGenie(openWins[id], true);
}

export function addTaskbarEntry(app, id){
  if(!taskbar) return;
  const btn = document.createElement('div');
  btn.className = 'task-btn active';
  btn.dataset.id = id;
  btn.innerHTML = `${iconInstance(app.icon)}<span>${app.title}</span>`;
  btn.addEventListener('click', ()=>{
    const w = openWins[id];
    if(!w) return;
    if(w.minimized){ restoreWin(id); focusWin(id); }
    else if(w.el.classList.contains('focused')){ minimizeWin(id); }
    else { focusWin(id); }
  });
  taskbar.appendChild(btn);
}

export function focusWin(id){
  const w = openWins[id];
  if (!w || w.minimized) return;
  Object.values(openWins).forEach(v=>v.el.classList.remove('focused'));
  document.querySelectorAll('.task-btn').forEach(b=>b.classList.remove('active'));
  w.el.style.zIndex = ++zTop;
  w.el.classList.add('focused');
  const tb = taskbar?.querySelector(`.task-btn[data-id="${id}"]`);
  if(tb) tb.classList.add('active');
  document.dispatchEvent(new CustomEvent('windowChange'));
}

function focusRemaining() {
  const next = Object.entries(openWins)
    .filter(([, win]) => !win.minimized)
    .sort(([, a], [, b]) => Number(b.el.style.zIndex) - Number(a.el.style.zIndex))[0];
  if (next) focusWin(next[0]);
  else document.dispatchEvent(new CustomEvent('windowChange'));
}

export function minimizeWin(id) {
  const w = openWins[id];
  if (!w || w.minimized) return;
  w.minimized = true;
  w.el.inert = true;
  w.el.classList.remove('focused');
  taskbar?.querySelector(`.task-btn[data-id="${id}"]`)?.classList.remove('active');
  runGenie(w, false, () => { w.el.style.display = 'none'; });
  focusRemaining();
}

export function restoreWin(id) {
  const w = openWins[id];
  if (!w) return;
  if (w.minimized) {
    w.minimized = false;
    w.el.style.display = '';
    w.el.inert = false;
    runGenie(w, true);
  }
  focusWin(id);
}

export function closeWin(id) {
  const w = openWins[id];
  if (!w) return;
  delete openWins[id];
  w.el.inert = true;
  w.cleanup?.();
  runGenie(w, false, () => w.el.remove());
  taskbar?.querySelector(`.task-btn[data-id="${id}"]`)?.remove();
  focusRemaining();
}

export function toggleMaximize(id) {
  const w = openWins[id];
  if (!w || w.minimized) return;
  const el = w.el;
  if (el.classList.contains('maximized')) {
    el.classList.remove('maximized');
    delete el.dataset.snap;
    placeWindow(el, fitRect(JSON.parse(el.dataset.prev)), true);
  } else {
    snapWin(el, 'max');
  }
  focusWin(id);
}

export function reflowWindows() {
  for (const {el} of Object.values(openWins)) {
    placeWindow(el, el.dataset.snap ? snapRect(el.dataset.snap) : fitRect(windowRect(el)));
  }
}
window.addEventListener('resize', reflowWindows);
