/* Overview effect (Phase 2.2): real windows shrink into a live grid */
import { openWins, focusWin, closeWin } from './windowManager.js';
import { APPS } from './apps.js';
import { iconInstance } from './icons.js';

let on = false, layer = null, cool = false, labels = [];

function ensure(){
  if (layer) return;
  layer = document.createElement('div'); layer.id = 'overview';
  layer.innerHTML = '<div class="ov-empty">No open windows</div><div class="ov-hint">Click a window to focus it · Esc to exit</div>';
  layer.addEventListener('click', e => { if (e.target === layer || e.target.classList.contains('ov-empty')) exitOverview(); });
  document.body.appendChild(layer);
}

function tween(el, v, d, done){
  if (window.gsap){ gsap.to(el, {...v, duration:d, ease:'power3.out', overwrite:true, onComplete:done}); return; }
  el.style.transition = `transform ${d}s cubic-bezier(.2,.8,.3,1)`;
  el.style.transform = `translate(${v.x}px,${v.y}px) scale(${v.scale})`;
  setTimeout(() => done && done(), d * 1000);
}

export function enterOverview(){
  ensure(); if (on) return; on = true;
  const list = Object.entries(openWins).filter(([, w]) => !w.minimized);
  document.body.classList.add('ov-on'); layer.classList.add('show');
  layer.classList.toggle('empty', !list.length);
  const W = innerWidth, H = innerHeight, pad = 32, top = 56, bottom = 64, lab = 28;
  const n = list.length; if (!n) return;
  const cols = Math.ceil(Math.sqrt(n * W / H)), rows = Math.ceil(n / cols);
  const cw = (W - pad * 2) / cols, ch = (H - top - bottom) / rows;
  list.forEach(([id, w], i) => {
    const r = w.el.getBoundingClientRect(), c = i % cols, rw = Math.floor(i / cols);
    const s = Math.min((cw - 28) / r.width, (ch - 28 - lab) / r.height, 1) || 1;
    const left = pad + c * cw + (cw - r.width * s) / 2, tp = top + rw * ch + (ch - lab - r.height * s) / 2;
    tween(w.el, {x:left - r.left, y:tp - r.top, scale:s}, .45);
    const app = APPS.find(a => a.id === id) || {title:id, icon:''};
    const el = document.createElement('div'); el.className = 'ov-lab';
    el.style.cssText = `left:${left}px;top:${tp + r.height * s + 6}px;width:${Math.max(r.width * s, 90)}px`;
    el.innerHTML = `${iconInstance(app.icon)}<span>${app.title}</span><button class="ov-x" aria-label="Close ${app.title}">\u2715</button>`;
    el.querySelector('.ov-x').addEventListener('click', e => { e.stopPropagation(); closeWin(id); el.remove(); if (!layer.querySelector('.ov-lab')) layer.classList.add('empty'); });
    layer.appendChild(el); labels.push(el);
  });
}

export function exitOverview(focusId){
  if (!on) return; on = false;
  Object.values(openWins).forEach(w => tween(w.el, {x:0, y:0, scale:1}, .35, () => { w.el.style.transform = ''; w.el.style.transition = ''; if (window.gsap) gsap.set(w.el, {clearProps:'transform'}); }));
  labels.forEach(l => l.remove()); labels = [];
  layer.classList.remove('show');
  if (focusId) focusWin(focusId);
  setTimeout(() => { if (!on) document.body.classList.remove('ov-on'); }, 380);
}

export const toggleOverview = () => on ? exitOverview() : enterOverview();

function winTarget(e){
  const win = e.target.closest && e.target.closest('.win'); if (!win) return null;
  const ent = Object.entries(openWins).find(([, w]) => w.el === win); return ent ? ent[0] : null;
}
['pointerdown', 'click'].forEach(t => document.addEventListener(t, e => {
  if (!on) return; const id = winTarget(e); if (!id) return;
  e.stopPropagation(); e.preventDefault(); if (t === 'click') exitOverview(id);
}, true));

document.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if ((e.metaKey || e.altKey) && k === 'w'){ e.preventDefault(); toggleOverview(); }
  else if (on && k === 'escape') exitOverview();
});
/* hot corner: top-left */
document.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' || cool || e.clientX > 3 || e.clientY > 3) return;
  if (!Object.values(openWins).some(win => !win.minimized) || document.querySelector('#app-dashboard.open, #lock.show, #intro')) return;
  cool = true; setTimeout(() => cool = false, 900); toggleOverview();
});
