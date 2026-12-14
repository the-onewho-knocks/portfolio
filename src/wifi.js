const networks = [
  ['Airtel_gaje_6250', 'Strong'],
  ['Airtel_swami', 'Strong'],
  ['Airtel_swami_5G', 'Strong'],
  ['Airtel_7620847393', 'Good'],
  ['Airtel_7620847393_5GHz', 'Good'],
  ["Airtel_Kashvi’s world", 'Fair']
];

const icons = {
  wifi: '<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-4 4h.01"/>',
  lock: '<rect x="7" y="11" width="10" height="8" rx="1"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>',
  airplane: '<path d="M12 2v20m0-12L3 15m9-5 9 5m-9 3-4 3m4-3 4 3"/>',
  hotspot: '<circle cx="12" cy="11" r="2"/><path d="M12 13v8m-4-6a6 6 0 1 1 8 0m-10 3a9 9 0 1 1 12 0"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  details: '<path d="M3 3h6v6H3zm12 0h6v6h-6zM3 15h6v6H3zm12 0h3v3h3m-6 3h.01m6-6h.01m0 6h.01M6 6h.01m12 0h.01M6 18h.01"/>',
  settings: '<path d="M3 6h18M3 18h18"/><circle cx="14" cy="6" r="2" fill="currentColor"/><circle cx="8" cy="18" r="2" fill="currentColor"/>',
  plug: '<path d="m8 13 5-5 4 4-5 5a3 3 0 0 1-4-4zm5-5 3-3m1 7 3-3M8 16l-5 5"/>',
  chevron: '<path d="m4 8 8 8 8-8"/>'
};

const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
  stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;

export function mountWifiPanel(panel, trigger, openSettings) {
  panel.innerHTML = `
    <div class="wifi-toolbar">
      <button type="button" class="wifi-switch" data-wifi="wifi" role="switch" aria-label="Wi-Fi" aria-checked="true" title="Wi-Fi">
        <span class="wifi-track"></span>${icon('wifi')}
      </button>
      <button type="button" class="wifi-switch" data-wifi="airplane" role="switch" aria-label="Airplane mode" aria-checked="false" title="Airplane mode">
        <span class="wifi-track"></span>${icon('airplane')}
      </button>
      <button type="button" class="wifi-tool wifi-hotspot" data-wifi="hotspot" aria-label="Hotspot" aria-pressed="false" title="Hotspot">
        ${icon('hotspot')}<span>Hotspot</span>
      </button>
      <label class="wifi-search">
        ${icon('search')}<input type="search" aria-label="Search Wi-Fi networks" placeholder="Search…">
      </label>
      <button type="button" class="wifi-tool" data-wifi="details" aria-label="Connection details" title="Connection details">${icon('details')}</button>
      <button type="button" class="wifi-tool" data-wifi="settings" aria-label="Open System Settings" title="System Settings">${icon('settings')}</button>
    </div>
    <div class="wifi-list"></div>
    <div class="wifi-preview">Network preview<span class="visually-hidden" role="status"></span></div>`;

  const list = panel.querySelector('.wifi-list');
  const search = panel.querySelector('input');
  const status = panel.querySelector('[role="status"]');
  const wifiButton = panel.querySelector('[data-wifi="wifi"]');
  const airplaneButton = panel.querySelector('[data-wifi="airplane"]');
  const hotspotButton = panel.querySelector('[data-wifi="hotspot"]');
  const detailsButton = panel.querySelector('[data-wifi="details"]');
  let enabled = true;
  let airplane = false;
  let hotspot = false;
  let connected = 0;
  let expanded = -1;

  function row(index) {
    const [name, signal] = networks[index];
    const current = index === connected;
    const action = current ? 'Disconnect' : 'Connect';
    return `<div class="wifi-row">
      <div class="wifi-network-icon" data-strength="${signal}">${icon('wifi')}${icon('lock')}</div>
      <div class="wifi-name"><span>${name}</span>${current ? '<small>↓ 0 B/s, ↑ 0 B/s</small>' : ''}</div>
      <button type="button" class="wifi-action" data-wifi="connection" data-index="${index}"
        aria-label="${action} ${name}">${icon('plug')}${action}</button>
      <button type="button" class="wifi-tool wifi-expand" data-wifi="expand" data-index="${index}"
        aria-expanded="${index === expanded}" aria-controls="wifi-network-${index}" aria-label="Details for ${name}">${icon('chevron')}</button>
      <div class="wifi-row-details" id="wifi-network-${index}" ${index === expanded ? '' : 'hidden'}>
        <span>Signal: ${signal}</span><span>Secured network</span><span>${current ? 'Connected' : 'Available'}</span>
      </div>
    </div>`;
  }

  function render() {
    const active = enabled && !airplane;
    wifiButton.setAttribute('aria-checked', String(active));
    wifiButton.disabled = airplane;
    airplaneButton.setAttribute('aria-checked', String(airplane));
    hotspotButton.setAttribute('aria-pressed', String(hotspot));
    hotspotButton.disabled = !active;
    search.disabled = !active;
    detailsButton.disabled = !active || connected < 0;

    if (!active) {
      list.innerHTML = `<p class="wifi-empty">${airplane ? 'Airplane mode is on.' : 'Wi-Fi is off.'}</p>`;
      return;
    }
    const query = search.value.trim().toLowerCase();
    const matched = networks.map((_, index) => index).filter(index => networks[index][0].toLowerCase().includes(query));
    const available = matched.filter(index => index !== connected);
    const groups = [];
    if (matched.includes(connected)) groups.push(`<h3>Connected</h3>${row(connected)}`);
    if (available.length) groups.push(`<h3>Available</h3>${available.map(row).join('')}`);
    list.innerHTML = groups.join('') || '<p class="wifi-empty">No matching networks.</p>';
  }

  function setOpen(open) {
    panel.classList.toggle('open', open);
    trigger.setAttribute('aria-expanded', String(open));
  }

  search.addEventListener('input', render);
  panel.addEventListener('click', event => {
    event.stopPropagation();
    const button = event.target.closest('button[data-wifi]');
    if (!button) return;
    const {wifi:action, index} = button.dataset;
    if (action === 'settings') {
      setOpen(false);
      trigger.focus();
      openSettings();
      return;
    }

    const network = Number(index);
    switch (action) {
      case 'wifi':
        enabled = !enabled;
        if (!enabled) hotspot = false;
        status.textContent = enabled ? 'Wi-Fi enabled in the preview.' : 'Wi-Fi disabled in the preview.';
        break;
      case 'airplane':
        airplane = !airplane;
        if (airplane) hotspot = false;
        status.textContent = airplane ? 'Airplane mode enabled in the preview.' : 'Airplane mode disabled in the preview.';
        break;
      case 'hotspot':
        hotspot = !hotspot;
        status.textContent = hotspot ? 'Preview hotspot on.' : 'Preview hotspot off.';
        break;
      case 'connection': {
        const disconnecting = connected === network;
        connected = disconnecting ? -1 : network;
        status.textContent = `${disconnecting ? 'Disconnected from' : 'Connected to'} ${networks[network][0]} in the preview.`;
        break;
      }
      case 'expand':
        expanded = expanded === network ? -1 : network;
        break;
      case 'details':
        search.value = '';
        expanded = expanded === connected ? -1 : connected;
        break;
    }
    render();
    if (index !== undefined) list.querySelector(`button[data-wifi="${action}"][data-index="${index}"]`)?.focus({preventScroll:true});
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel.classList.contains('open')) {
      setOpen(false);
      trigger.focus();
    }
  });
  render();
  return setOpen;
}
