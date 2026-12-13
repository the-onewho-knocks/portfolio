import { startDesktop } from './desktop.js';
import { notify } from './notifications.js';
import { desktop } from './windowManager.js';
import { lock } from './lock.js';

export function party(){
  notify('Party mode','Konami code accepted \uD83C\uDF89','Easter egg');
  desktop.style.transition='filter .6s'; let k=0;
  const iv=setInterval(()=>{ k++; desktop.style.filter=k>6?'':'hue-rotate('+(k*60)+'deg) saturate(1.5)'; if(k>6) clearInterval(iv); },500);
}
/* Keep the illustrated monitor zoom available even when external scripts cannot load. */
export function runIntro() {
  const intro = document.getElementById('intro');
  const scene = document.getElementById('scene');
  const screen = document.getElementById('monScreen');
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    intro.remove();
    lock().then(startDesktop);
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish();
    return;
  }

  const fit = Math.min(innerWidth / 740, innerHeight / 592);
  scene.style.transform = `scale(${fit})`;
  const r = screen.getBoundingClientRect();
  const zoom = Math.max(innerWidth / r.width, innerHeight / r.height) * 1.03;
  const x = (innerWidth / 2 - r.left - r.width / 2) * zoom;
  const y = (innerHeight / 2 - r.top - r.height / 2) * zoom;
  const play = (el, keyframes, delay, duration, easing = 'linear') =>
    el.animate(keyframes, {delay, duration, easing, fill:'both'});

  play(scene, [{opacity:0}, {opacity:1}], 0, 1050, 'ease-out');
  play(scene, [{transform:`scale(${fit})`}, {transform:`translate(${x}px,${y}px) scale(${fit * zoom})`}],
    2200, 2650, 'cubic-bezier(.65,0,.21,1)');
  play(screen, [{boxShadow:'0 0 0 #977aff00'}, {boxShadow:'0 0 60px #977affa6'}], 1100, 850);
  play(document.querySelector('.osSplash'), [
    {opacity:0}, {opacity:1, offset:.17}, {opacity:1, offset:.92}, {opacity:0}
  ], 1100, 3900);
  play(document.querySelector('.osLogo .fill'), [{clipPath:'inset(100% 0 0)'}, {clipPath:'inset(0)'}], 1730, 3120);
  play(document.getElementById('bootFill'), [{width:'0%'}, {width:'100%'}], 1730, 3120);
  const log = document.getElementById('osLog');
  const messages = ['Reached target Basic System.', 'Mounted /home (btrfs).', 'Started Network Manager.',
    'Started Simple Desktop Display Manager.', 'Reached target Graphical Interface.', 'Starting Fedora KDE Plasma session…'];
  log.innerHTML = messages.map(message => `<p>[  <b>OK</b>  ] ${message}</p>`).join('');
  play(log, [{opacity:0}, {opacity:1}], 4980, 150);
  [...log.children].forEach((line, index) => play(line, [{opacity:0}, {opacity:1}], 5050 + index * 135, 40));
  play(intro, [{opacity:1}, {opacity:0}], 6550, 600, 'ease-in-out').onfinish = finish;
  document.getElementById('skipIntro').addEventListener('click', finish, {once:true});
}
