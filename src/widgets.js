/* Desktop widgets (Phase 2.4): clock, system stats, weather */
const EL = {}, S = {on:{}, pos:{}};
const SLOTS = {clock:32, stats:158, weather:300}, W = 264;

/* shared fake telemetry — the System Monitor app reads the same numbers */
export const sysStats = {cpu:34, mem:52};
const walk = (v, lo, hi, s) => Math.round(Math.max(lo, Math.min(hi, v + (Math.random() - .5) * s)));
setInterval(() => { sysStats.cpu = walk(sysStats.cpu, 12, 82, 22); sysStats.mem = walk(sysStats.mem, 40, 72, 5); }, 1500);

const ring = (id, label) => `<div class="w-ring"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" class="trk"/><circle cx="32" cy="32" r="26" class="arc" id="${id}"/></svg><b id="${id}V">0%</b><span>${label}</span></div>`;
const sun = '<svg viewBox="0 0 64 64" class="w-wicon"><circle cx="24" cy="24" r="10" fill="#fbbf24"/><g stroke="#fbbf24" stroke-width="3" stroke-linecap="round"><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11 11l4 4M33 33l4 4M37 11l-4 4M11 37l4-4"/></g><path d="M22 52h26a9 9 0 0 0 1-17.9A12 12 0 0 0 26 38a7 7 0 0 0-4 14z" fill="#e8eef5"/></svg>';

export const WIDGETS = [
  {id:'stats', title:'System Stats', html:'<div class="w-h">System Stats</div><div class="w-rings">' + ring('wgCpu','CPU') + ring('wgMem','Memory') + '</div>'},
];

export const isOn = id => !!S.on[id];
function save(){ try { localStorage.setItem('wg', JSON.stringify(S)); } catch (e) {} }
function load(){ try { const j = JSON.parse(localStorage.getItem('wg')); if (j && j.on) { delete j.on.clock; delete j.on.weather; S.on = j.on; S.pos = j.pos || {}; return true; } } catch (e) {} return false; }

function clamp(el){
  const x = Math.max(0, Math.min(innerWidth - el.offsetWidth, parseFloat(el.style.left) || 0));
  const y = Math.max(0, Math.min(innerHeight - 64 - el.offsetHeight, parseFloat(el.style.top) || 0));
  el.style.left = x + 'px'; el.style.top = y + 'px'; return {x, y};
}
function drag(el, id){
  let sx, sy, ox, oy, on = false;
  el.addEventListener('pointerdown', e => {
    if (e.target.closest('.w-x')) return;
    on = true; sx = e.clientX; sy = e.clientY; ox = parseFloat(el.style.left) || 0; oy = parseFloat(el.style.top) || 0;
    el.classList.add('dragging'); if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove', e => { if (!on) return; el.style.left = ox + e.clientX - sx + 'px'; el.style.top = oy + e.clientY - sy + 'px'; clamp(el); });
  ['pointerup', 'pointercancel'].forEach(t => el.addEventListener(t, () => { if (!on) return; on = false; el.classList.remove('dragging'); S.pos[id] = clamp(el); save(); }));
}
function build(def){
  const el = document.createElement('div');
  el.className = 'widget w-' + def.id; el.dataset.w = def.id;
  el.innerHTML = '<button class="w-x" aria-label="Remove ' + def.title + '">\u2715</button>' + def.html;
  el.querySelector('.w-x').addEventListener('click', () => toggleWidget(def.id));
  document.getElementById('desktop').appendChild(el); drag(el, def.id); EL[def.id] = el; return el;
}
export function toggleWidget(id){
  S.on[id] = !S.on[id];
  const def = WIDGETS.find(w => w.id === id), el = EL[id] || build(def);
  if (S.on[id]){
    const p = S.pos[id] || {x:innerWidth - W - 32, y:SLOTS[id]};
    el.style.left = p.x + 'px'; el.style.top = p.y + 'px'; el.classList.add('show'); clamp(el);
  } else el.classList.remove('show');
  save(); update();
}
function update(){
  const n = new Date(), $ = id => document.getElementById(id);
  if (EL.clock && S.on.clock){
    $('wgHM').textContent = n.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', hour12:false});
    $('wgS').textContent = String(n.getSeconds()).padStart(2, '0');
    $('wgD').textContent = n.toLocaleDateString([], {weekday:'long', day:'numeric', month:'long', year:'numeric'});
  }
  if (EL.stats && S.on.stats) [['wgCpu', sysStats.cpu], ['wgMem', sysStats.mem]].forEach(([id, v]) => {
    $(id).style.strokeDasharray = (v * 1.634) + ' 163.4'; $(id + 'V').textContent = v + '%';
  });
}
export function initWidgets(){
  if (!load()) WIDGETS.forEach(w => { S.on[w.id] = innerWidth > 900; });
  const want = {...S.on}; WIDGETS.forEach(w => { S.on[w.id] = false; if (want[w.id]) toggleWidget(w.id); });
  setInterval(update, 1000); update();
  addEventListener('resize', () => Object.values(EL).forEach(clamp));
}
