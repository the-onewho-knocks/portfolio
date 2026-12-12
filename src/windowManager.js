import { APPS } from './apps.js';
import { makeDraggable, makeResizable, animateRect } from './gestures.js';
import { ICONS } from './icons.js';

/* =========================================================
   WINDOW MANAGER
   ========================================================= */
export const desktop = document.getElementById('desktop');
export const iconsWrap = document.getElementById('icons');
export const taskbar = document.getElementById('taskbar');
export let zTop = 20;
export const openWins = {}; // id -> {el, minimized}

export function toggleApp(id, forceOpen){
  const existing = openWins[id];
  if(existing && !forceOpen){
    if(existing.minimized){ restoreWin(id); } else { focusWin(id); }
    return;
  }
  if(existing){ restoreWin(id); focusWin(id); return; }
  openApp(id);
}

export function openApp(id){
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
  document.dispatchEvent(new CustomEvent('windowChange'));
}

export function addTaskbarEntry(app, id){
  if(!taskbar) return;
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

export function focusWin(id){
  Object.entries(openWins).forEach(([k,v])=>v.el.classList.remove('focused'));
  document.querySelectorAll('.task-btn').forEach(b=>b.classList.remove('active'));
  const w = openWins[id];
  if(!w) return;
  w.el.style.zIndex = ++zTop;
  w.el.classList.add('focused');
  const tb = taskbar?.querySelector(`.task-btn[data-id="${id}"]`);
  if(tb) tb.classList.add('active');
  document.dispatchEvent(new CustomEvent('windowChange'));
}

export function minimizeWin(id){
  const w = openWins[id];
  if(!w) return;
  w.el.style.display = 'none';
  w.minimized = true;
  w.el.classList.remove('focused');
  const tb = taskbar?.querySelector(`.task-btn[data-id="${id}"]`);
  if(tb) tb.classList.remove('active');
  document.dispatchEvent(new CustomEvent('windowChange'));
}
export function restoreWin(id){
  const w = openWins[id];
  if(!w) return;
  w.el.style.display = 'flex';
  w.minimized = false;
  document.dispatchEvent(new CustomEvent('windowChange'));
}
export function closeWin(id){
  const w = openWins[id];
  if(!w) return;
  w.el.classList.add('closing');
  setTimeout(()=>w.el.remove(), 150);
  delete openWins[id];
  const tb = taskbar?.querySelector(`.task-btn[data-id="${id}"]`);
  if(tb) tb.remove();
  document.dispatchEvent(new CustomEvent('windowChange'));
}
export function toggleMaximize(id){
  const w = openWins[id];
  if(!w) return;
  const el = w.el;
  if(el.classList.contains('maximized')){
    el.classList.remove('maximized'); delete el.dataset.snap;
    const s = el.dataset.prev ? JSON.parse(el.dataset.prev) : null;
    if(s) animateRect(el, {l:parseFloat(s.l)||0, t:parseFloat(s.t)||0, w:parseFloat(s.w)||520, h:parseFloat(s.h)||400});
  } else {
    if(!el.dataset.snap) el.dataset.prev = JSON.stringify({l:el.style.left, t:el.style.top, w:el.style.width, h:el.style.height});
    el.dataset.snap = 'max'; el.classList.add('maximized');
    animateRect(el, {l:0, t:0, w:innerWidth, h:innerHeight-64}, .28, () => { el.style.width = '100vw'; });
  }
  focusWin(id);
}

export function reflowWindows(){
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

