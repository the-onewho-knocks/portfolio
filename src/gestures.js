
/* ---- Drag, snap & resize (pointer events cover mouse + touch) ---- */
const PANEL = 64;
let ghost = null;

function getGhost(){
  if(!ghost){ ghost = document.createElement('div'); ghost.id = 'snapGhost'; document.body.appendChild(ghost); }
  return ghost;
}
/* which snap zone is the pointer in? (disabled on phones, where windows are full-width) */
function zone(e){
  if(innerWidth <= 700) return null;
  const W = innerWidth, H = innerHeight - PANEL;
  if(e.clientY <= 6) return {k:'max', r:{l:0, t:0, w:W, h:H}};
  if(e.clientX <= 6) return {k:'left', r:{l:0, t:0, w:W/2, h:H}};
  if(e.clientX >= W-7) return {k:'right', r:{l:W/2, t:0, w:W/2, h:H}};
  return null;
}
function showGhost(z){
  const g = getGhost();
  if(!z){ g.classList.remove('show'); return; }
  Object.assign(g.style, {left:z.r.l+'px', top:z.r.t+'px', width:z.r.w+'px', height:z.r.h+'px'});
  g.classList.add('show');
}
/* smoothly animate a window to a rect (GSAP, falls back to instant) */
export function animateRect(el, r, d=.28, done){
  el.style.left = el.offsetLeft+'px'; el.style.top = el.offsetTop+'px';
  el.style.width = el.offsetWidth+'px'; el.style.height = el.offsetHeight+'px';
  if(window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    gsap.to(el, {left:r.l, top:r.t, width:r.w, height:r.h, duration:d, ease:'power3.out', overwrite:true, onComplete:done});
  } else {
    Object.assign(el.style, {left:r.l+'px', top:r.t+'px', width:r.w+'px', height:r.h+'px'}); if(done) done();
  }
}
const storePrev = win => { win.dataset.prev = JSON.stringify({l:win.style.left, t:win.style.top, w:win.style.width, h:win.style.height}); };

export function snapWin(win, z){
  if(!win.dataset.snap && !win.classList.contains('maximized')) storePrev(win);
  win.dataset.snap = z.k;
  if(z.k === 'max') win.classList.add('maximized');
  animateRect(win, z.r, .28, () => { if(z.k === 'max') win.style.width = '100vw'; });
}
/* pull a snapped / maximized window back to its old size, keeping the grab point under the cursor */
function unsnap(win, e){
  const s = win.dataset.prev ? JSON.parse(win.dataset.prev) : null;
  const w = (s && parseFloat(s.w)) || 520, h = (s && parseFloat(s.h)) || 400;
  const rel = (e.clientX - win.offsetLeft) / Math.max(1, win.offsetWidth);
  if(window.gsap) gsap.killTweensOf(win);
  win.classList.remove('maximized'); delete win.dataset.snap;
  win.style.width = w+'px'; win.style.height = h+'px';
  win.style.left = Math.max(0, Math.min(innerWidth-w, e.clientX - w*rel))+'px';
  win.style.top = Math.max(0, e.clientY-16)+'px';
}

export function makeDraggable(win){
  const bar = win.querySelector('.titlebar');
  let sx=0, sy=0, ox=0, oy=0, dragging=false, snapped=false;
  bar.addEventListener('pointerdown', e=>{
    if(e.target.closest('.wbtns')) return;
    dragging = true;
    snapped = win.classList.contains('maximized') || !!win.dataset.snap;
    bar.setPointerCapture(e.pointerId);
    sx=e.clientX; sy=e.clientY; ox=parseInt(win.style.left)||0; oy=parseInt(win.style.top)||0;
  });
  bar.addEventListener('pointermove', e=>{
    if(!dragging) return;
    if(snapped){
      if(Math.hypot(e.clientX-sx, e.clientY-sy) < 6) return;
      unsnap(win, e); snapped = false;
      sx=e.clientX; sy=e.clientY; ox=parseInt(win.style.left)||0; oy=parseInt(win.style.top)||0;
    }
    const nx = ox + (e.clientX-sx);
    const ny = Math.max(0, Math.min(oy + (e.clientY-sy), innerHeight-PANEL-30));
    win.style.left = nx+'px'; win.style.top = ny+'px';
    showGhost(zone(e));
  });
  ['pointerup','pointercancel'].forEach(ev=>bar.addEventListener(ev, e=>{
    if(dragging && ev === 'pointerup' && !snapped && Math.hypot(e.clientX-sx, e.clientY-sy) > 8){
      const z = zone(e); if(z) snapWin(win, z);
    }
    showGhost(null); dragging = false;
  }));
}
export function makeResizable(win){
  const r = win.querySelector('.resizer');
  let sx=0, sy=0, ow=0, oh=0, resizing=false;
  r.addEventListener('pointerdown', e=>{
    resizing = true; delete win.dataset.snap;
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
