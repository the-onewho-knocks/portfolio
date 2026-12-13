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

export function clockWindowHTML() {
  return `<div class="plasma-app clock-app">
    <nav class="plasma-nav" aria-label="Clock views">
      ${[['time','Time'], ['timers','Timers'], ['stopwatch','Stopwatch'], ['alarms','Alarms']].map(([id, label]) =>
        `<button class="plasma-nav-button" data-clock="${id}" aria-pressed="${id === 'time'}">${label}</button>`).join('')}
    </nav>
    <div class="plasma-main">
      <h2 class="app-heading">Time</h2>
      <section data-clock-view="time" class="clock-time-view">
        <div class="analog-clock" aria-hidden="true">
          ${Array.from({length:60}, (_, index) => `<i class="${index % 5 === 0 ? 'major' : ''}" style="--angle:${index * 6}deg"></i>`).join('')}
          <span class="clock-twelve">12</span><i class="clock-hand hour"></i><i class="clock-hand minute"></i><i class="clock-hand second"></i>
        </div>
        <div><time class="clock-readout"></time><div>India Standard Time</div></div>
        <div class="clock-zones">
          <span data-zone="America/Los_Angeles">San Francisco <time></time></span>
          <span data-zone="Europe/London">London <time></time></span>
          <span data-zone="Asia/Tokyo">Tokyo <time></time></span>
        </div>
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
    </div>
  </div>`;
}

export function mountClock(win) {
  const views = [...win.querySelectorAll('[data-clock-view]')];
  const [time, timers, stopwatch, alarms] = views;
  const zones = [...time.querySelectorAll('[data-zone]')];
  const clockButtons = [...win.querySelectorAll('[data-clock]')];
  const timerForm = timers.querySelector('form');
  const alarmForm = alarms.querySelector('form');
  const watchButton = stopwatch.querySelector('[data-stopwatch]');
  const readTime = (now, timeZone, showSeconds = false) => now.toLocaleTimeString('en-GB', {
    timeZone, hour:'2-digit', minute:'2-digit', ...(showSeconds ? {second:'2-digit'} : {})
  });
  const formatElapsed = seconds => [Math.floor(seconds / 60), seconds % 60]
    .map(number => String(number).padStart(2, '0')).join(':');
  let timerEnd = 0;
  let alarmEnd = 0;
  let watchStart = 0;
  let watchElapsed = 0;

  function tick() {
    const now = new Date();
    const [hour, minute, second] = readTime(now, 'Asia/Kolkata', true).split(':').map(Number);
    time.querySelector('.clock-readout').textContent = readTime(now, 'Asia/Kolkata');
    time.querySelector('.hour').style.rotate = `${hour * 30 + minute / 2}deg`;
    time.querySelector('.minute').style.rotate = `${minute * 6 + second / 10}deg`;
    time.querySelector('.second').style.rotate = `${second * 6}deg`;
    zones.forEach(zone => { zone.querySelector('time').textContent = readTime(now, zone.dataset.zone); });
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
    win.querySelector('.app-heading').textContent = button.textContent;
  }));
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
