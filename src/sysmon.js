/* System Monitor — Netdata-style dashboard (gauges, live stacked-area + line charts) */
import { sysStats } from './widgets.js';

const N = 60;                       // seconds of history shown
const COL = {system:'#4a4acb', user:'#bdbd0a', softirq:'#b9560a', iowait:'#a82fc4', s10:'#62b900', s60:'#ff3b1d', s300:'#3a63d9'};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (a, b) => a + Math.random() * (b - a);
const p2 = n => String(n).padStart(2, '0');
const hms = d => p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds());
const dstr = d => d.toLocaleDateString('en-US', {weekday:'short', month:'short', day:'numeric', year:'numeric'});

/* ---------- data model ---------- */
function push(a, v){ a.push(v); if (a.length > N) a.shift(); }
function step(m, target, time){
  if (target == null){
    if (Math.random() < .015) m.base += rnd(25, 45);            // load spike
    m.base = clamp(m.base + (30 - m.base) * .05 + rnd(-6, 6), 4, 92);
    target = m.base;
  }
  const total = clamp(target + rnd(-3, 3), 2, 96);
  if (Math.random() < .04) m.burst = rnd(5, 11);
  m.burst *= .65;
  const io = clamp(m.burst * Math.random(), 0, 14), rest = Math.max(0, total - io);
  const sys = rest * rnd(.42, .5), usr = rest * rnd(.3, .36), sirq = Math.max(0, rest - sys - usr);
  const p = total / 8;
  m.e10 += (p - m.e10) * .1; m.e60 += (p - m.e60) * .0165; m.e300 += (p - m.e300) * .0033;
  push(m.ts, time); push(m.system, sys); push(m.user, usr); push(m.softirq, sirq); push(m.iowait, io);
  push(m.s10, m.e10); push(m.s60, m.e60); push(m.s300, m.e300);
  m.dr = Math.random() < .12 ? rnd(60, 900) : rnd(0, 28);
  m.dw = Math.random() < .1 ? rnd(.5, 6) : rnd(0, .12);
  m.ni = rnd(.05, .4) + (Math.random() < .1 ? rnd(1, 5) : 0);
  m.no = rnd(.05, .3) + (Math.random() < .08 ? rnd(.5, 2) : 0);
  m.niMax = Math.max(m.niMax * .995, m.ni);
}
function newModel(){
  const m = {ts:[], system:[], user:[], softirq:[], iowait:[], s10:[], s60:[], s300:[], e10:0, e60:0, e300:0, burst:0, base:sysStats.cpu || 35, dr:0, dw:0, ni:.1, no:.1, niMax:.5};
  const now = Date.now(), warm = 120;
  for (let i = 0; i < N + warm; i++) step(m, null, now - (N + warm - 1 - i) * 1000);
  return m;
}

/* ---------- markup ---------- */
const ring = (id, title, unit, color, cls) =>
  '<div class="nd-g ' + cls + '"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="nd-tk" cx="50" cy="50" r="48.5"/><circle class="nd-trk" cx="50" cy="50" r="42"/>' +
  '<circle class="nd-arc" id="' + id + 'Arc" cx="50" cy="50" r="42" stroke="' + color + '" transform="rotate(-90 50 50)"/></svg>' +
  '<div class="nd-gi"><div class="nd-gt">' + title + '</div><div class="nd-gv" id="' + id + 'V">0</div><div class="nd-gu">' + unit + '</div></div></div>';

const cpuGauge = '<div class="nd-g cpu"><svg viewBox="0 0 400 262" aria-hidden="true">' +
  '<text x="200" y="20" class="nd-ct0">CPU</text><path id="ndSector" fill="#3366cc" d=""/>' +
  '<g id="ndNeedle"><path d="M-13 0 L-3 -188 L3 -188 L13 0 Z" fill="#3b4047"/><circle r="16" fill="#3b4047"/></g>' +
  '<text id="ndCpuV" x="200" y="118" class="nd-cv0">0.0</text>' +
  '<text x="22" y="232" class="nd-cl">0.0</text><text x="378" y="232" text-anchor="end" class="nd-cl">100.0</text><text x="12" y="256" class="nd-cu">%</text></svg></div>';

const spark = id => '<svg class="nd-sp" id="' + id + '" viewBox="0 0 120 20" preserveAspectRatio="none" aria-hidden="true"><polygon points=""/><polyline points=""/></svg>';
const chartBlock = (id, title) =>
  '<div class="nd-ctitle">' + title + '</div><div class="nd-cw"><canvas class="nd-cv" id="' + id + 'C"></canvas><div class="nd-leg" id="' + id + 'L"></div></div>';

export function sysmonWindowHTML(){
  return '<div class="nd" id="nd"><div class="nd-gauges">' +
    ring('ndSwap', 'Used Swap', '%', '#62b900', 'sm') + ring('ndDr', 'Disk Read', 'KiB/s', '#ff4a24', 'md') + ring('ndDw', 'Disk Write', 'MiB/s', '#ff4a24', 'md') +
    cpuGauge + ring('ndNi', 'Net Inbound', 'megabits/s', '#62b900', 'md') + ring('ndNo', 'Net Outbound', 'megabits/s', '#ff4a24', 'md') + ring('ndRam', 'Used RAM', '%', '#62b900', 'sm') +
    '</div><h2 class="nd-h">cpu</h2>' +
    '<p class="nd-p">Total CPU utilization (all cores). 100% here means there is no CPU idle time at all. You can get per core usage at the <b class="nd-hl">CPUs</b> section and per application usage at the <b class="nd-hl">Applications Monitoring</b> section.</p>' +
    '<p class="nd-p nd-tight">Keep an eye on <b>iowait</b> ' + spark('ndSpIo') + ' (<span id="ndIoV" class="nd-num">0.00</span>%). If it is constantly high, your disks are a bottleneck and they slow your system down.</p>' +
    '<p class="nd-p nd-tight">An important metric worth monitoring, is <b>softirq</b> ' + spark('ndSpSq') + ' (<span id="ndSqV" class="nd-num">0.0</span>%). A constantly high percentage of softirq may indicate network driver issues.</p>' +
    chartBlock('nd1', 'Total CPU utilization (system.cpu)') +
    '<p class="nd-p"><b class="nd-hl">Pressure Stall Information</b> identifies and quantifies the disruptions caused by resource contentions. The "some" line indicates the share of time in which at least <b>some</b> tasks are stalled on CPU. The ratios (in %) are tracked as recent trends over 10-, 60-, and 300-second windows.</p>' +
    chartBlock('nd2', 'CPU Pressure (system.cpu_pressure)') + '</div>';
}

/* ---------- charts (canvas, crisp at any size) ---------- */
const SPEC1 = {type:'area', ymax:100, rev:true, series:[{k:'iowait', name:'iowait', color:COL.iowait}, {k:'system', name:'system', color:COL.system}, {k:'user', name:'user', color:COL.user}, {k:'softirq', name:'softirq', color:COL.softirq}]};
const SPEC2 = {type:'line', rev:false, series:[{k:'s10', name:'some 10', color:COL.s10}, {k:'s60', name:'some 60', color:COL.s60}, {k:'s300', name:'some 300', color:COL.s300}]};
const PAD = {L:52, R:10, T:10, B:26};

function makeChart(cv, leg, spec){
  const ch = {cv, leg, spec, hover:-1};
  const order = spec.rev ? spec.series.slice().reverse() : spec.series;
  leg.innerHTML = '<div class="nd-ld"></div><div class="nd-lt"></div><div class="nd-lh">percentage</div>' +
    order.map(s => '<div class="nd-lr" style="color:' + s.color + '"><i style="background:' + s.color + '"></i><span>' + s.name + '</span><b data-k="' + s.k + '">0.0</b></div>').join('') +
    '<div class="nd-ctl"><span>\u25C0\u25C0</span><span class="nd-play" title="Pause / resume">\u25B6</span><span>\u25B6\u25B6</span><span>+</span><span>\u2212</span></div>';
  const at = e => { const r = cv.getBoundingClientRect(), w = (cv.clientWidth || r.width) - PAD.L - PAD.R; return clamp(Math.round((e.clientX - r.left - PAD.L) / w * (N - 1)), 0, N - 1); };
  cv.addEventListener('pointermove', e => { ch.hover = at(e); if (ch.m) draw(ch, ch.m); });
  cv.addEventListener('pointerleave', () => { ch.hover = -1; if (ch.m) draw(ch, ch.m); });
  return ch;
}
const niceMax = v => Math.max(5, Math.ceil(v / 5) * 5);

function draw(ch, m){
  ch.m = m;
  const cv = ch.cv, ctx = cv.getContext && cv.getContext('2d'); if (!ctx) return;
  const W = cv.clientWidth || 720, H = cv.clientHeight || 250, dpr = window.devicePixelRatio || 1;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)){ cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  const {L, R, T, B} = PAD, pw = W - L - R, ph = H - T - B, n = m.ts.length, sp = ch.spec;
  const X = i => L + pw * i / (N - 1);
  let ymax = sp.ymax;
  if (!ymax){ let mx = 0; sp.series.forEach(s => m[s.k].forEach(v => { mx = Math.max(mx, v); })); ymax = niceMax(mx * 1.15); }
  const Y = v => T + ph * (1 - v / ymax);
  ctx.font = '11px "Noto Sans", sans-serif'; ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.fillStyle = '#8e969c'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (let i = 0; i <= 5; i++){
    const v = ymax * i / 5, y = Math.round(Y(v)) + .5;
    ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(W - R, y); ctx.stroke(); ctx.fillText(v.toFixed(1), L - 8, y);
  }
  ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  const every = pw < 560 ? 10 : 5;
  m.ts.forEach((t, i) => {
    const d = new Date(t); if (d.getSeconds() % every) return;
    const x = Math.round(X(i)) + .5;
    ctx.beginPath(); ctx.moveTo(x, T); ctx.lineTo(x, T + ph); ctx.stroke();
    if (x > L + 26 && x < W - R - 26) ctx.fillText(hms(d), x, T + ph + 8);
  });
  ctx.save(); ctx.translate(12, T + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText('percentage', 0, 0); ctx.restore();

  if (sp.type === 'area'){
    const cum = new Array(n).fill(0);
    sp.series.forEach(s => {
      const lo = cum.slice(), a = m[s.k];
      for (let i = 0; i < n; i++) cum[i] += a[i];
      ctx.beginPath(); ctx.moveTo(X(0), Y(cum[0]));
      for (let i = 1; i < n; i++) ctx.lineTo(X(i), Y(cum[i]));
      for (let i = n - 1; i >= 0; i--) ctx.lineTo(X(i), Y(lo[i]));
      ctx.closePath(); ctx.fillStyle = s.color; ctx.globalAlpha = .92; ctx.fill(); ctx.globalAlpha = 1;
    });
  } else {
    sp.series.forEach(s => {
      const a = m[s.k]; ctx.beginPath(); ctx.moveTo(X(0), Y(a[0]));
      for (let i = 1; i < n; i++){ const mx = (X(i - 1) + X(i)) / 2, my = (Y(a[i - 1]) + Y(a[i])) / 2; ctx.quadraticCurveTo(X(i - 1), Y(a[i - 1]), mx, my); }
      ctx.lineTo(X(n - 1), Y(a[n - 1])); ctx.strokeStyle = s.color; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1;
    });
  }
  const hi = ch.hover >= 0 ? Math.min(ch.hover, n - 1) : -1, idx = hi >= 0 ? hi : n - 1;
  if (hi >= 0){
    const x = Math.round(X(hi)) + .5; ctx.strokeStyle = 'rgba(255,255,255,.35)';
    ctx.beginPath(); ctx.moveTo(x, T); ctx.lineTo(x, T + ph); ctx.stroke();
    let c = 0;
    sp.series.forEach(s => {
      const v = m[s.k][hi]; c = sp.type === 'area' ? c + v : v;
      ctx.beginPath(); ctx.arc(X(hi), Y(c), 4, 0, Math.PI * 2); ctx.fillStyle = s.color; ctx.fill();
    });
  }
  const d = new Date(m.ts[idx]);
  ch.leg.querySelector('.nd-ld').textContent = dstr(d); ch.leg.querySelector('.nd-lt').textContent = hms(d);
  ch.leg.querySelectorAll('[data-k]').forEach(b => { b.textContent = m[b.dataset.k][idx].toFixed(1); });
}

/* ---------- gauges ---------- */
const CIRC = 2 * Math.PI * 42;
const setArc = (el, f) => { el.style.strokeDasharray = Math.max(.4, clamp(f, 0, 1) * CIRC) + ' ' + CIRC; };
const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
const cpuAngle = v => 155 - 130 * clamp(v, 0, 100) / 100;
function sectorPath(v){
  const cx = 200, cy = 225, Ro = 185, Ri = 85, a0 = 155, a1 = cpuAngle(Math.max(v, .6));
  const big = (a0 - a1) > 180 ? 1 : 0, [x0, y0] = polar(cx, cy, Ro, a0), [x1, y1] = polar(cx, cy, Ro, a1), [x2, y2] = polar(cx, cy, Ri, a1), [x3, y3] = polar(cx, cy, Ri, a0);
  return 'M' + x0 + ' ' + y0 + 'A' + Ro + ' ' + Ro + ' 0 ' + big + ' 1 ' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'A' + Ri + ' ' + Ri + ' 0 ' + big + ' 0 ' + x3 + ' ' + y3 + 'Z';
}
function sparkPts(arr, ymax){
  const pts = arr.map((v, i) => (i * 120 / (arr.length - 1)).toFixed(1) + ',' + (19 - clamp(v / ymax, 0, 1) * 17).toFixed(1));
  return pts.join(' ');
}

export function mountSysmon(win){
  const $ = s => win.querySelector(s), m = newModel();
  const charts = [makeChart($('#nd1C'), $('#nd1L'), SPEC1), makeChart($('#nd2C'), $('#nd2L'), SPEC2)];
  let paused = false, target = 0, cur = 0;
  win.querySelectorAll('.nd-play').forEach(b => b.addEventListener('click', () => { paused = !paused; win.querySelectorAll('.nd-play').forEach(x => x.classList.toggle('on', paused)); }));

  const total = () => m.system.at(-1) + m.user.at(-1) + m.softirq.at(-1) + m.iowait.at(-1);
  function render(){
    target = total();
    const mem = sysStats.mem || 50;
    $('#ndSwapV').textContent = '0'; setArc($('#ndSwapArc'), 0);
    $('#ndDrV').textContent = m.dr.toFixed(0); setArc($('#ndDrArc'), m.dr / 1000);
    $('#ndDwV').textContent = m.dw.toFixed(2); setArc($('#ndDwArc'), m.dw / 10);
    $('#ndNiV').textContent = m.ni.toFixed(2); setArc($('#ndNiArc'), .15 + .85 * m.ni / m.niMax);
    $('#ndNoV').textContent = m.no.toFixed(2); setArc($('#ndNoArc'), m.no / 8);
    $('#ndRamV').textContent = mem.toFixed(1); setArc($('#ndRamArc'), mem / 100);
    $('#ndIoV').textContent = m.iowait.at(-1).toFixed(2); $('#ndSqV').textContent = m.softirq.at(-1).toFixed(1);
    const io = $('#ndSpIo'), sq = $('#ndSpSq');
    io.querySelector('polyline').setAttribute('points', sparkPts(m.iowait, 12));
    sq.querySelector('polyline').setAttribute('points', sparkPts(m.softirq, 30));
    sq.querySelector('polygon').setAttribute('points', '0,19 ' + sparkPts(m.softirq, 30) + ' 120,19');
    charts.forEach(c => draw(c, m));
  }
  /* smooth needle + sector (rAF) */
  const sector = $('#ndSector'), needle = $('#ndNeedle'), val = $('#ndCpuV');
  (function frame(){
    if (!win.isConnected && cur > 0) return;
    cur += (target - cur) * .12;
    sector.setAttribute('d', sectorPath(cur));
    needle.setAttribute('transform', 'translate(200 225) rotate(' + (90 - cpuAngle(cur)) + ')');
    val.textContent = cur.toFixed(1);
    requestAnimationFrame(frame);
  })();
  const timer = setInterval(() => {
    if (!win.isConnected){ clearInterval(timer); return; }
    if (paused) return;
    step(m, clamp(sysStats.cpu, 3, 92), Date.now()); render();
  }, 1000);
  if (window.ResizeObserver) new ResizeObserver(() => charts.forEach(c => draw(c, m))).observe($('#nd'));
  render(); cur = target;
}
