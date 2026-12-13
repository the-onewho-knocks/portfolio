/* Window geometry is shared by resize, drag, snap and viewport changes. */
const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
export const windowRect = win => ({
  l: parseFloat(win.style.left), t: parseFloat(win.style.top),
  w: parseFloat(win.style.width), h: parseFloat(win.style.height)
});

function workArea() {
  const top = document.getElementById('topbar').offsetHeight;
  const dock = document.getElementById('dock');
  const bottom = dock.offsetTop;
  return { l: 0, t: top, w: innerWidth, h: Math.max(1, bottom - top) };
}

export function fitRect(rect) {
  const area = workArea();
  const w = clamp(rect.w, Math.min(280, area.w), area.w);
  const h = clamp(rect.h, Math.min(180, area.h), area.h);
  return { l: clamp(rect.l, 0, area.w - w), t: clamp(rect.t, area.t, area.t + area.h - h), w, h };
}

export function snapRect(kind) {
  const area = workArea();
  if (kind === 'max') return area;
  return { ...area, l: kind === 'right' ? area.w / 2 : 0, w: area.w / 2 };
}

const styleRect = ({l, t, w, h}) => ({
  left: l + 'px', top: t + 'px', width: w + 'px', height: h + 'px'
});
export function placeWindow(win, rect, animate = false) {
  const from = styleRect(windowRect(win));
  const to = styleRect(rect);
  win.getAnimations().filter(animation => animation.id === 'geometry').forEach(animation => animation.cancel());
  Object.assign(win.style, to);
  if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    win.animate([from, to], {duration: 230, easing: 'cubic-bezier(.2,.75,.2,1)'}).id = 'geometry';
  }
}

let ghost;
function showSnap(kind) {
  if (!kind) {
    ghost?.classList.remove('show');
    return;
  }
  if (!ghost) {
    ghost = document.createElement('div');
    ghost.id = 'snapGhost';
    document.body.appendChild(ghost);
  }
  Object.assign(ghost.style, styleRect(snapRect(kind)));
  ghost.classList.add('show');
}

export function snapWin(win, kind) {
  if (!win.dataset.snap) win.dataset.prev = JSON.stringify(windowRect(win));
  win.dataset.snap = kind;
  win.classList.toggle('maximized', kind === 'max');
  placeWindow(win, snapRect(kind), true);
}

function snapZone(event) {
  if (innerWidth <= 720) return '';
  if (event.clientY <= workArea().t + 4) return 'max';
  if (event.clientX <= 6) return 'left';
  if (event.clientX >= innerWidth - 7) return 'right';
  return '';
}

export function makeDraggable(win) {
  const bar = win.querySelector('.titlebar');
  let drag;
  bar.addEventListener('pointerdown', event => {
    if (event.button !== 0 || drag || event.target.closest('button')) return;
    drag = {id: event.pointerId, x: event.clientX, y: event.clientY, rect: windowRect(win), moved: false};
    bar.setPointerCapture(event.pointerId);
  });
  bar.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    if (win.dataset.snap) {
      const previous = JSON.parse(win.dataset.prev);
      const rel = (drag.x - drag.rect.l) / drag.rect.w;
      delete win.dataset.snap;
      win.classList.remove('maximized');
      drag.rect = fitRect({...previous, l: drag.x - previous.w * rel, t: drag.y - 16});
    }
    placeWindow(win, fitRect({...drag.rect, l: drag.rect.l + dx, t: drag.rect.t + dy}));
    showSnap(snapZone(event));
  });
  for (const type of ['pointerup', 'lostpointercapture']) {
    bar.addEventListener(type, event => {
      if (drag?.id !== event.pointerId) return;
      const kind = type === 'pointerup' && drag.moved && snapZone(event);
      if (kind) snapWin(win, kind);
      drag = null;
      showSnap('');
    });
  }
}

export function makeResizable(win) {
  let resize;
  for (const handle of win.querySelectorAll('.resizer')) {
    const edge = handle.dataset.edge;
    handle.addEventListener('pointerdown', event => {
      if (event.button !== 0 || resize) return;
      handle.setPointerCapture(event.pointerId);
      resize = {id: event.pointerId, x: event.clientX, y: event.clientY, rect: windowRect(win)};
      delete win.dataset.snap;
    });
    handle.addEventListener('pointermove', event => {
      if (resize?.id !== event.pointerId) return;
      let {l, t, w, h} = resize.rect;
      const dx = event.clientX - resize.x;
      const dy = event.clientY - resize.y;
      const area = workArea();
      const minW = Math.min(280, area.w);
      const minH = Math.min(180, area.h);
      if (edge.includes('w')) {
        const right = l + w;
        l = clamp(l + dx, 0, right - minW);
        w = right - l;
      }
      if (edge.includes('e')) w = clamp(w + dx, minW, area.w - l);
      if (edge.includes('n')) {
        const bottom = t + h;
        t = clamp(t + dy, area.t, bottom - minH);
        h = bottom - t;
      }
      if (edge.includes('s')) h = clamp(h + dy, minH, area.t + area.h - t);
      placeWindow(win, {l, t, w, h});
    });
    handle.addEventListener('lostpointercapture', event => {
      if (resize?.id === event.pointerId) resize = null;
    });
  }
}

/* Each frame pulls the bottom into the dock first, then draws the top through the same point. */
export function genieFrames(window, target) {
  const steps = 18;
  const bands = 12;
  const smooth = x => x * x * (3 - 2 * x);
  const targetX = target.left + target.width / 2;
  const targetY = target.top + target.height / 2;
  return Array.from({length: steps + 1}, (_, frame) => {
    const p = frame / steps;
    const vertical = smooth(p);
    const height = 1 - .97 * vertical;
    const offsetY = (targetY - window.top - window.height * .015) * vertical;
    const center = window.left + window.width / 2;
    const offsetX = (targetX - center) * vertical;
    const left = [];
    const right = [];
    for (let row = 0; row <= bands; row++) {
      const y = row / bands;
      const pull = smooth(Math.min(1, p ** (1.8 - y * 1.25)));
      const width = (1 - pull) * 50 + pull * 1.5;
      const shift = ((targetX - center) * pull - offsetX) / window.width * 100;
      left.push(`${50 + shift - width}% ${y * 100}%`);
      right.unshift(`${50 + shift + width}% ${y * 100}%`);
    }
    return {
      transform: `translate(${offsetX}px, ${offsetY}px) scaleY(${height})`,
      clipPath: `polygon(${[...left, ...right].join(',')})`,
      opacity: Math.min(1, (1 - p) * 5)
    };
  });
}
