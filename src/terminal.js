import { sysStats } from './widgets.js';
import { party } from './animations.js';
import { toggleApp } from './windowManager.js';

export function termWindowHTML(app){
  return `<div style="display:flex;flex-direction:column;height:100%">
    ${app?.id === 'terminal' ? '' : `<div class="kmenu"><span>File</span><span>Edit</span><span>View</span><span>Bookmarks</span><span>Plugins</span><span>Settings</span><span>Help</span></div>
    <div class="ktabs"><div class="ktab">Shell <i>✕</i></div><div class="ktab-plus">+</div></div>`}
    <div class="term" id="termBody" style="flex:1;height:auto">
      <div id="termLog"></div>
      <div class="term-in"><span class="prompt">hardik@fedora</span>:<span class="path">~</span>$ <input id="termInput" aria-label="Terminal command" autocomplete="off" spellcheck="false"></div>
    </div></div>`;
}
export function mountTerminal(win){
  const log = win.querySelector('#termLog');
  const input = win.querySelector('#termInput');
  const body = win.querySelector('#termBody');
  const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const print = html => { const d=document.createElement('div'); d.className='term-line'; d.innerHTML=html; log.appendChild(d); body.scrollTop=body.scrollHeight; };
  const echo = cmd => print(`<span class="prompt">hardik@fedora</span>:<span class="path">~</span>$ ${cmd}`);
  if (win.dataset.id !== 'terminal') print(fastfetchHTML());
  if (win.dataset.id !== 'terminal') print(`<b style="color:var(--accent)">Hardik Borse</b> — backend &amp; AI systems engineer. Go · Python · distributed systems · open source.<br>Type <b style="color:var(--accent)">help</b> to explore (Tab completes, ↑ shows history).`);
  const CMDS = {
    help:()=>`Commands: about · projects · skills · opensource · resume · contact · github · sysmon · fastfetch · cat · echo · date · uname · pwd · whoami · reboot · clear`,
    about:()=>`Hardik Borse — backend &amp; AI systems engineer based in Pune, building distributed systems in Go and Python.`,
    projects:()=>{ toggleApp('projects', true); return `Opening Projects…`; },
    skills:()=>{ toggleApp('skills', true); return `Opening Skills…`; },
    resume:()=>{ toggleApp('portfolio-resume', true); return `Opening Resume…`; },
    sysmon:()=>{ toggleApp('sysmon', true); return `Opening System Monitor…`; },
    fastfetch:()=>fastfetchHTML(true),
    neofetch:()=>fastfetchHTML(true),
    github:()=>{ window.open('https://github.com/the-onewho-knocks','_blank','noopener'); return `Launching https://github.com/the-onewho-knocks`; },
    whoami:()=>`hardik`,
    clear:()=>{ log.innerHTML=''; return null; },
    sudo:()=>`Nice try. This shell runs on trust, not root. 😼`,
    ls:()=>`about.md  projects/  skills.json  resume.pdf  contact.txt`,
    contact:()=>{ toggleApp('contact',true); return 'Opening Contact…'; },
    opensource:()=>{ toggleApp('opensource',true); return 'Opening Open Source…'; },
    date:()=>new Date().toString(),
    pwd:()=>'/home/hardik',
    uname:()=>'Linux fedora 7.2.5-200.fc44.x86_64 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux',
    echo:a=>esc(a),
    cat:a=>a==='about.md'?'Hardik Borse — backend &amp; AI systems engineer in Pune. Go, Python, distributed systems.':(a?'cat: '+esc(a)+': No such file or directory':'usage: cat &lt;file&gt;'),
    party:()=>{ party(); return 'Letting the colors loose…'; },
    reboot:()=>{ setTimeout(()=>location.reload(),900); return `Restarting Fedora\u2026 (replaying the boot intro)`; },
  };
  const hist=[]; let hi=0;
  input.addEventListener('keydown', e=>{
    if(e.key==='ArrowUp'){ e.preventDefault(); if(hi>0){hi--; input.value=hist[hi];} return; }
    if(e.key==='ArrowDown'){ e.preventDefault(); if(hi<hist.length-1){hi++; input.value=hist[hi];} else {hi=hist.length; input.value='';} return; }
    if(e.key==='Tab'){ e.preventDefault(); const v=input.value.trim().toLowerCase(); if(!v) return; const m=Object.keys(CMDS).filter(k=>k.startsWith(v)); if(m.length===1) input.value=m[0]; else if(m.length>1) print(m.join('  ')); return; }
    if(e.key!=='Enter') return;
    const raw=input.value; input.value=''; echo(esc(raw));
    const parts=raw.trim().split(/\s+/), cmd=(parts[0]||'').toLowerCase(), arg=parts.slice(1).join(' ');
    if(!cmd) return; hist.push(raw); hi=hist.length;
    const fn=CMDS[cmd]; const out=fn?fn(arg):'bash: '+esc(cmd)+': command not found — try help';
    if(out) print(out);
  });
  body.addEventListener('mousedown', event => { if (event.target === body) input.focus(); });
  setTimeout(()=>input.focus(), 50);
}

export const APP_START = Date.now();
export function formatUptime(){
  const mins = Math.floor((Date.now()-APP_START)/60000);
  const h = Math.floor(mins/60), m = mins%60;
  return h>0 ? `${h} hour${h>1?'s':''}, ${m} min${m!==1?'s':''}` : `${m} min${m!==1?'s':''}`;
}
const FF_ART = [[13, ".',;::::;,'."], [9, ".';:cccccccccccc:;,."], [6, ".;cccccccccccccccccccccc;."], [4, ".:cccccccccccccccccccccccccc:."], [2, ".;cccccccccc;.:dddl:.;cccccccccc;."], [1, ".:ccccccccccccc;OWMKOOXMWd;ccccccc:."], [0, ".:ccccccccccccc;KMMc;cc;xMMc;ccccccc:."], [0, ",cccccccccccccc;MMM.;cc;;WW:;cccccccc,"], [0, ":cccccccccccccc;MMM.;cccccccccccccccc:"], [0, ":ccccccc;oxOOOo;MMM000k.;cccccccccccc:"], [0, "cccccc;0MMKxdd:;MMMkddc.;cccccccccccc;"], [0, "ccccc;XMO';cccc;MMM.;cccccccccccccccc'"], [0, "ccccc;MMo;ccccc;MMW.;ccccccccccccccc;"], [0, "ccccc;0MNc.ccc.xMMd;cccccccccccccccc;"], [0, "cccccc;dNMWXXXWM0:;ccccccccccccccc:,"], [0, "cccccccc;.:odl:.;cccccccccccccc:,."], [0, "cccccccccccccccccccccccccccc:'."], [0, ":ccccccccccccccccccccccc:;,.."], [2, "':cccccccccccccccc::;,."]];
const ffArt = () => FF_ART.map(([n, s]) => ' '.repeat(n) + s.replace(/[A-Za-bd-z0-9]+/g, m => `<b class="aw">${m}</b>`)).join('\n');
const ffPalette = (cols) => `<div class="colorbar">${cols.map(c => `<span style="background:${c}"></span>`).join('')}</div>`;

export function fastfetchHTML(noPromptEcho){
  const header = noPromptEcho ? '' : `<span class="prompt">hardik@fedora</span>:<span class="path">~</span>$ fastfetch\n`;
  const rows = [
    ['OS', 'Fedora Linux 44 (KDE Plasma Desktop Edition) x86_64'],
    ['Kernel', 'Linux 7.2.5-200.fc44.x86_64'],
    ['Uptime', formatUptime()],
    ['Packages', '2348 (rpm)'],
    ['Shell', 'bash 5.3.9'],
    ['Desktop Environment', 'KDE Plasma 6.7.5'],
    ['Window Manager', 'KWin (Wayland)'],
    ['Terminal', 'kitty 0.47.1'],
    ['CPU', 'AMD Ryzen 7 170 (16) @ 4.83 GHz'],
    ['GPU 1', 'NVIDIA GeForce RTX 3050 Mobile'],
    ['GPU 2', 'AMD Radeon 680M'],
    ['Memory', `${(14.93 * (sysStats.mem || 31) / 100).toFixed(2)} GiB / 14.93 GiB`],
    ['Disk', '24.13 GiB / 118.14 GiB · btrfs']
  ];
  return `<div>${header}<div class="neowrap">
    <div class="neoart" aria-hidden="true">${ffArt()}</div>
    <div class="neoinfo fastfetch-info">
      <strong>hardik@fedora</strong>
      <div class="ff-separator">-------------</div>
      ${rows.map(([label, value]) => `<div><b>${label}</b>: ${value}</div>`).join('')}
      <div class="ff-colors" aria-hidden="true">
        ${ffPalette(['#241f31','#c01c28','#2ec27e','#f5c211','#1c71d8','#a347ba','#0bc5d6','#c0bfbc'])}
        ${ffPalette(['#5e5c64','#ed333b','#57e389','#f8e45c','#62a0ea','#c061cb','#4fd2fd','#f6f5f4'])}
      </div>
    </div>
  </div></div>`;
}
