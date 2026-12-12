/* Lock screen: blurred wallpaper + clock. Click or press a key to unlock. */
const el = document.getElementById('lock');
const $ = s => el.querySelector(s);
const IDLE_MS = 5 * 60 * 1000;
let locked = false, idleT = 0, resolver = null, armedAt = 0;

function tick(){
  const n = new Date();
  $('#lkTime').textContent = n.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', hour12:false});
  $('#lkDate').textContent = n.toLocaleDateString([], {weekday:'long', day:'numeric', month:'long'});
}
setInterval(tick, 1000); tick();

function paintBg(){ /* wallpaper = the desktop wallpaper */
  const cs = getComputedStyle(document.getElementById('desktop')), bg = $('.lk-bg');
  bg.style.backgroundImage = cs.backgroundImage; bg.style.backgroundSize = 'cover'; bg.style.backgroundPosition = 'center';
}

export function lock(){
  if (locked) return Promise.resolve();
  locked = true; clearTimeout(idleT); paintBg(); armedAt = Date.now() + 500;
  el.classList.remove('unlocking'); el.classList.add('show');
  return new Promise(r => resolver = r);
}
function unlock(){
  if (!locked || Date.now() < armedAt || el.classList.contains('unlocking')) return;
  el.classList.add('unlocking');
  setTimeout(() => { el.classList.remove('show', 'unlocking'); locked = false; resetIdle(); if (resolver) resolver(); resolver = null; }, 750);
}
function resetIdle(){ clearTimeout(idleT); if (!locked) idleT = setTimeout(lock, IDLE_MS); }
['pointermove','pointerdown','keydown','wheel'].forEach(e => addEventListener(e, resetIdle, {passive:true}));

document.addEventListener('keydown', e => {
  if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'l'){ e.preventDefault(); lock(); return; }
  if (locked && !['Shift','Control','Alt','Meta','Tab'].includes(e.key)) unlock();
});
el.addEventListener('pointerdown', e => { if (!e.target.closest('.lk-bar')) unlock(); });

/* cosmetic power buttons */
function blackout(msg, then){
  const b = document.createElement('div'); b.className = 'lk-black'; b.innerHTML = '<span>' + msg + '</span>';
  document.body.appendChild(b);
  const off = () => { b.remove(); removeEventListener('keydown', off); if (then) then(); };
  setTimeout(() => { b.addEventListener('pointerdown', off); addEventListener('keydown', off); }, 600);
}
el.querySelectorAll('.lk-pw').forEach(btn => btn.addEventListener('click', () => {
  const a = btn.dataset.act;
  if (a === 'restart') location.reload();
  else if (a === 'sleep') blackout('Sleeping \u2014 click or press a key to wake');
  else blackout('System powered off \u2014 click or press a key to power on', () => location.reload());
}));
