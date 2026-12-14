import { REPOS } from '../data.js';
import { iconInstance } from './icons.js';
import { notify } from './notifications.js';

export function browserWindowHTML(app) {
  const firefox = app.id === 'firefox';
  const bookmarks = [
    ['GitHub profile', 'https://github.com/the-onewho-knocks'],
    ['ResearchMate', REPOS[0].url],
    ['KDE Applications', 'https://apps.kde.org/'],
    ['Fedora', 'https://fedoraproject.org/']
  ];
  return `<div class="portfolio-browser ${firefox ? 'browser-firefox' : 'browser-falkon'}">
    <div class="browser-tab">${iconInstance(app.icon)} <span>Start page</span></div>
    <form class="browser-address">
      <label class="visually-hidden" for="address-${app.id}">Search or enter an address</label>
      <input id="address-${app.id}" type="text" placeholder="Search or enter an address" autocomplete="off" required>
      <button class="app-button" type="submit">Go ↗</button>
    </form>
    <div class="browser-start">
      <div class="browser-brand">${iconInstance(app.icon)}<h2>${app.title}</h2></div>
      <div class="browser-links">${bookmarks.map(([name, url]) =>
        `<a href="${url}" target="_blank" rel="noopener">${name} <span aria-hidden="true">↗</span></a>`).join('')}</div>
    </div>
  </div>`;
}

export function mountBrowser(win) {
  win.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    const value = event.currentTarget.querySelector('input').value.trim();
    if (!value) return;
    const address = /^(https?:\/\/|[\w-]+(\.[\w-]+)+([/?#]|$))/i.test(value);
    const url = address && URL.canParse(/^https?:\/\//i.test(value) ? value : `https://${value}`)
      ? (/^https?:\/\//i.test(value) ? value : `https://${value}`)
      : `https://www.google.com/search?q=${encodeURIComponent(value)}`;
    window.open(url, '_blank', 'noopener');
  });
}

const clockViews = [
  ['time', 'Time', '<circle cx="12" cy="12" r="9"/><path d="M12 6v6h5"/>'],
  ['timers', 'Timers', '<circle cx="12" cy="12" r="7"/><path d="M3 6l4-4m10 0 4 4M10 9l5 3-5 3z"/>'],
  ['stopwatch', 'Stopwatch', '<circle cx="12" cy="13" r="8"/><path d="M10 2h4m-2 3V2m6 5 2-2m-8 4v4l3 2"/>'],
  ['alarms', 'Alarms', '<path d="M18 8a6 6 0 0 0-12 0c0 5 0 6-2 8h16c-2-2-2-3-2-8m-8 11a2 2 0 0 0 4 0"/>'],
  ['settings', 'Settings', '<path d="M3 6h18M3 17h18"/><circle cx="13" cy="6" r="2" fill="currentColor"/><circle cx="7" cy="17" r="2" fill="currentColor"/>']
];

const clockLocations = [
  ['America/Los_Angeles', 'San Francisco'],
  ['Europe/London', 'London'],
  ['Asia/Tokyo', 'Tokyo']
];

export function clockWindowHTML() {
  return `<div class="plasma-app clock-app">
    <nav class="plasma-nav" aria-label="Clock views">
      ${clockViews.map(([id, label, icon]) => `<button type="button" class="plasma-nav-button" data-clock="${id}" aria-pressed="${id === 'time'}">
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>
        <span>${label}</span>
      </button>`).join('')}
    </nav>
    <div class="clock-main">
      <header class="clock-toolbar">
        <h2>Time</h2>
        <button type="button" class="clock-add" aria-label="Add location" aria-expanded="false"><span aria-hidden="true">＋</span> Add</button>
      </header>
      <section data-clock-view="time" class="clock-time-view">
        <img class="clock-globe" src="assets/clock/globe.svg" alt="">
        <div class="clock-header-row">
          <div class="analog-clock" aria-hidden="true">
            ${Array.from({length:60}, (_, index) => `<i class="clock-tick ${index % 15 === 0 ? 'quarter' : index % 5 === 0 ? 'major' : ''}" style="--angle:${index * 6}deg"></i>`).join('')}
            <span class="clock-twelve">12</span>
            <span class="clock-face-label">Community<br>Design</span>
            <i class="clock-hand hour"></i><i class="clock-hand minute"></i><i class="clock-hand second"></i><i class="clock-pivot"></i>
          </div>
          <div class="clock-digital"><time class="clock-readout"></time><div>India Standard Time</div></div>
        </div>
        <form class="clock-location-picker" hidden>
          <label>Location <select>${clockLocations.map(([zone, label]) => `<option value="${zone}">${label}</option>`).join('')}</select></label>
          <button class="app-button" type="submit">Add location</button>
        </form>
        <ul class="clock-zones" aria-label="Added locations"></ul>
      </section>
      <section data-clock-view="timers" class="clock-tool" hidden>
        <output class="clock-readout">00:00</output>
        <form><label>Minutes <input type="number" min="1" max="1440" value="5" required></label>
          <button class="app-button" type="submit">Start</button><button class="app-button" type="reset">Reset</button></form>
      </section>
      <section data-clock-view="stopwatch" class="clock-tool" hidden>
        <output class="clock-readout">00:00</output>
        <button class="app-button" data-stopwatch>Start</button> <button class="app-button" data-reset-watch>Reset</button>
      </section>
      <section data-clock-view="alarms" class="clock-tool" hidden>
        <form><label>Alarm (local time) <input type="time" required></label>
          <button class="app-button" type="submit">Set alarm</button><button class="app-button" type="reset">Cancel</button></form>
        <p role="status"></p>
      </section>
      <section data-clock-view="settings" class="clock-tool clock-settings" hidden>
        <label><input type="checkbox" data-clock-24hour checked> Use 24-hour time</label>
        <label><input type="checkbox" data-clock-seconds> Show seconds on the digital clock</label>
      </section>
    </div>
  </div>`;
}

export function mountClock(win) {
  const views = [...win.querySelectorAll('[data-clock-view]')];
  const [time, timers, stopwatch, alarms] = views;
  const zones = time.querySelector('.clock-zones');
  const add = win.querySelector('.clock-add');
  const picker = win.querySelector('.clock-location-picker');
  const locationSelect = picker.querySelector('select');
  const hour24 = win.querySelector('[data-clock-24hour]');
  const showSeconds = win.querySelector('[data-clock-seconds]');
  const clockButtons = [...win.querySelectorAll('[data-clock]')];
  const timerForm = timers.querySelector('form');
  const alarmForm = alarms.querySelector('form');
  const watchButton = stopwatch.querySelector('[data-stopwatch]');
  const readTime = (now, timeZone, seconds = false, twentyFour = hour24.checked) => now.toLocaleTimeString(twentyFour ? 'en-GB' : 'en-US', {
    timeZone, hour:'2-digit', minute:'2-digit', hourCycle:twentyFour ? 'h23' : 'h12',
    ...(seconds ? {second:'2-digit'} : {})
  });
  const formatElapsed = seconds => [Math.floor(seconds / 60), seconds % 60]
    .map(number => String(number).padStart(2, '0')).join(':');
  let timerEnd = 0;
  let alarmEnd = 0;
  let watchStart = 0;
  let watchElapsed = 0;

  function tick() {
    const now = new Date();
    const [hour, minute, second] = readTime(now, 'Asia/Kolkata', true, true).split(':').map(Number);
    time.querySelector('.clock-readout').textContent = readTime(now, 'Asia/Kolkata', showSeconds.checked);
    time.querySelector('.hour').style.rotate = `${hour * 30 + minute / 2}deg`;
    time.querySelector('.minute').style.rotate = `${minute * 6 + second / 10}deg`;
    time.querySelector('.second').style.rotate = `${second * 6}deg`;
    zones.querySelectorAll('time').forEach(zone => { zone.textContent = readTime(now, zone.dataset.zone, showSeconds.checked); });
    timers.querySelector('output').textContent = formatElapsed(Math.max(0, Math.ceil((timerEnd - now) / 1000)));
    stopwatch.querySelector('output').textContent = formatElapsed(Math.floor((watchElapsed + (watchStart ? now - watchStart : 0)) / 1000));
    if (timerEnd && now >= timerEnd) {
      timerEnd = 0;
      notify('Timer finished', 'Your countdown has ended.', 'Clock');
    }
    if (alarmEnd && now >= alarmEnd) {
      alarmEnd = 0;
      alarms.querySelector('[role="status"]').textContent = 'Alarm finished';
      notify('Alarm', 'Your scheduled alarm has gone off.', 'Clock');
    }
  }
  clockButtons.forEach(button => button.addEventListener('click', () => {
    clockButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    views.forEach(view => { view.hidden = view.dataset.clockView !== button.dataset.clock; });
    const title = button.querySelector('span').textContent;
    win.querySelector('.clock-toolbar h2').textContent = title;
    win.querySelector('.ttitle').textContent = `${title} — Clock`;
    add.hidden = button.dataset.clock !== 'time';
  }));
  function showPicker(visible) {
    picker.hidden = !visible;
    add.setAttribute('aria-expanded', String(visible));
    if (visible) locationSelect.focus();
  }
  add.addEventListener('click', () => showPicker(picker.hidden));
  picker.addEventListener('submit', event => {
    event.preventDefault();
    const option = locationSelect.selectedOptions[0];
    if (zones.querySelector(`[data-zone="${option.value}"]`)) return;
    showPicker(false);
    add.focus();
    const row = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = option.textContent;
    const display = document.createElement('time');
    display.dataset.zone = option.value;
    const remove = document.createElement('button');
    remove.className = 'app-button';
    remove.type = 'button';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove ${option.textContent}`);
    remove.addEventListener('click', () => {
      option.disabled = false;
      add.disabled = false;
      row.remove();
      add.focus();
    });
    row.append(label, display, remove);
    zones.append(row);
    option.disabled = true;
    const next = [...locationSelect.options].find(item => !item.disabled);
    add.disabled = !next;
    if (next) locationSelect.value = next.value;
    tick();
  });
  hour24.addEventListener('change', tick);
  showSeconds.addEventListener('change', tick);
  timerForm.addEventListener('submit', event => {
    event.preventDefault();
    timerEnd = Date.now() + timerForm.querySelector('input').valueAsNumber * 60_000;
    tick();
  });
  timerForm.addEventListener('reset', () => { timerEnd = 0; tick(); });
  watchButton.addEventListener('click', () => {
    if (watchStart) {
      watchElapsed += Date.now() - watchStart;
      watchStart = 0;
    } else {
      watchStart = Date.now();
    }
    watchButton.textContent = watchStart ? 'Pause' : 'Start';
    tick();
  });
  stopwatch.querySelector('[data-reset-watch]').addEventListener('click', () => {
    watchElapsed = 0;
    if (watchStart) watchStart = Date.now();
    tick();
  });
  alarmForm.addEventListener('submit', event => {
    event.preventDefault();
    const value = alarmForm.querySelector('input').value;
    const [hours, minutes] = value.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    if (date <= Date.now()) date.setDate(date.getDate() + 1);
    alarmEnd = date.getTime();
    alarms.querySelector('[role="status"]').textContent = `Alarm set for ${value}`;
  });
  alarmForm.addEventListener('reset', () => {
    alarmEnd = 0;
    alarms.querySelector('[role="status"]').textContent = '';
  });
  tick();
  const interval = setInterval(tick, 1000);
  return () => clearInterval(interval);
}

export function captureWindowHTML(app) {
  const camera = app.id === 'kamoso';
  return `<section class="capture-app">
    <div class="capture-stage">
      <video muted autoplay playsinline hidden></video>
      <p role="status">${camera ? 'Start the camera to see a local preview.' : 'Choose a screen or window to record.'}</p>
    </div>
    <div class="capture-controls">
      <button class="app-button" data-capture>${camera ? 'Start camera' : 'Start recording'}</button>
      <button class="app-button" data-capture-stop disabled>Stop</button>
      <a class="app-button" data-download hidden download="screen-recording.webm">Download recording</a>
    </div>
  </section>`;
}

export function mountCapture(win) {
  const camera = win.dataset.id === 'kamoso';
  const video = win.querySelector('video');
  const status = win.querySelector('[role="status"]');
  const start = win.querySelector('[data-capture]');
  const stop = win.querySelector('[data-capture-stop]');
  const download = win.querySelector('[data-download]');
  let stream, recorder, downloadUrl;
  let closed = false;
  const stopCapture = () => {
    if (recorder?.state === 'recording') recorder.stop();
    stream?.getTracks().forEach(track => track.stop());
    video.srcObject = null;
    video.hidden = true;
    start.disabled = false;
    stop.disabled = true;
  };
  start.addEventListener('click', async () => {
    start.disabled = true;
    try {
      stream = await (camera ? navigator.mediaDevices.getUserMedia({video:true})
        : navigator.mediaDevices.getDisplayMedia({video:true}));
      if (closed) return stopCapture();
      stream.getVideoTracks()[0].addEventListener('ended', stopCapture, {once:true});
      video.srcObject = stream;
      video.hidden = false;
      stop.disabled = false;
      status.textContent = camera ? 'Camera is on' : 'Recording';
      if (!camera) {
        const chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.addEventListener('dataavailable', event => chunks.push(event.data));
        recorder.addEventListener('stop', () => {
          if (closed) return;
          URL.revokeObjectURL(downloadUrl);
          downloadUrl = URL.createObjectURL(new Blob(chunks, {type:recorder.mimeType}));
          download.download = `screen-recording.${recorder.mimeType.includes('mp4') ? 'mp4' : 'webm'}`;
          download.href = downloadUrl;
          download.hidden = false;
          status.textContent = 'Recording ready to download';
        });
        recorder.start();
      }
    } catch {
      stopCapture();
      status.textContent = camera ? 'Camera unavailable or permission denied.' : 'Screen recording was unavailable or canceled.';
    }
  });
  stop.addEventListener('click', () => {
    stopCapture();
    if (camera) status.textContent = 'Camera is off';
  });
  return () => {
    closed = true;
    stopCapture();
    URL.revokeObjectURL(downloadUrl);
  };
}

export function lmStudioWindowHTML() {
  return `<section class="pad studio-preview">
    <h2 class="wh">Local model workspace</h2>
    <p class="lede">ResearchMate uses local model endpoints for research and document synthesis. Explore the project to see how inference fits into its pipeline.</p>
    <a class="app-button" href="${REPOS[0].url}" target="_blank" rel="noopener">View ResearchMate ↗</a>
    <a class="app-button" href="https://lmstudio.ai/" target="_blank" rel="noopener">Open LM Studio website ↗</a>
  </section>`;
}
