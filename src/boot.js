// Start the intro independently of the desktop module graph.
const introTimeScale = 1.6;
(async function boot() {
  const intro = document.getElementById('intro');
  const status = document.getElementById('bootStatus');
  const skip = document.getElementById('skipIntro');
  const slow = setTimeout(() => { status.querySelector('button').hidden = false; }, 15000);
  status.querySelector('button').onclick = () => location.reload();

  const animation = new Promise(resolve => {
    skip.addEventListener('click', resolve, {once:true});
    const timeout = setTimeout(resolve, 8000 * introTimeScale);
    try {
      animateIntro(intro, () => {
        clearTimeout(timeout);
        resolve();
      });
    } catch (error) {
      console.warn('Skipping intro', error);
      resolve();
    }
  }).then(() => {
    intro.remove();
    status.hidden = false;
  });

  try {
    const desktop = import('./main.js?v=boot2').catch(error => ({error}));
    const unlock = Promise.all([animation, import('./lock.js')]).then(([, module]) => {
      status.hidden = true;
      return module.lock();
    }).then(() => { status.hidden = false; });
    const [{startDesktop, error}] = await Promise.all([desktop, unlock]);
    if (error) throw error;
    startDesktop();
    status.remove();
  } catch (error) {
    console.error('Desktop startup failed', error);
    await animation;
    status.hidden = false;
    status.querySelector('span').textContent = 'Desktop failed to load.';
    status.querySelector('button').hidden = false;
  } finally {
    clearTimeout(slow);
  }
})();

function animateIntro(intro, finish) {
  const scene = document.getElementById('scene');
  const screen = document.getElementById('monScreen');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish();
    return;
  }

  const fit = Math.max(innerWidth / scene.offsetWidth, innerHeight / scene.offsetHeight);
  // Center the monitor as far as the available crop allows.
  const dx = (scene.offsetWidth - screen.offsetWidth) / 2 - screen.offsetLeft;
  const dy = (scene.offsetHeight - screen.offsetHeight) / 2 - screen.offsetTop;
  const crop = (offset, size, viewport) => {
    const limit = Math.max(0, (size * fit - viewport) / 2);
    return Math.max(-limit, Math.min(limit, offset * fit));
  };
  const x = crop(dx, scene.offsetWidth, innerWidth);
  const y = crop(dy, scene.offsetHeight, innerHeight);
  const zoom = Math.max(innerWidth / screen.offsetWidth, innerHeight / screen.offsetHeight) * 1.08;
  const play = (el, keyframes, delay, duration, easing = 'linear') =>
    el.animate(keyframes, {delay: delay * introTimeScale, duration: duration * introTimeScale, easing, fill:'both'});

  play(scene, [{opacity:0}, {opacity:1}], 0, 1050, 'ease-out');
  play(scene, [{transform:`translate(${x}px,${y}px) scale(${fit})`},
    {transform:`translate(${dx * zoom}px,${dy * zoom}px) scale(${zoom})`}],
    2200, 2650, 'cubic-bezier(.65,0,.21,1)');
  play(screen, [{opacity:0}, {opacity:1}], 650, 500, 'ease-out');
  play(document.querySelector('.osSplash'), [
    {opacity:0}, {opacity:1, offset:.17}, {opacity:1, offset:.92}, {opacity:0}
  ], 1100, 3900);
  play(document.querySelector('.osLogo .fill'), [{clipPath:'inset(100% 0 0)'}, {clipPath:'inset(0)'}], 1730, 3120);
  play(document.getElementById('bootFill'), [{width:'0%'}, {width:'100%'}], 1730, 3120);
  const log = document.getElementById('osLog');
  const logScale = zoom * screen.offsetWidth / log.parentElement.offsetWidth;
  log.style.width = Math.min(580, innerWidth * .9) / logScale + 'px';
  log.style.fontSize = Math.min(18, Math.max(12, innerWidth / 68)) / logScale + 'px';
  const messages = ['Reached target Basic System.', 'Mounted /home (btrfs).', 'Started Network Manager.',
    'Started Simple Desktop Display Manager.', 'Reached target Graphical Interface.', 'Starting Fedora KDE Plasma session…'];
  log.innerHTML = messages.map(message => `<p>[  <b>OK</b>  ] ${message}</p>`).join('');
  play(log, [{opacity:0}, {opacity:1}], 4980, 150);
  [...log.children].forEach((line, index) => play(line, [{opacity:0}, {opacity:1}], 5050 + index * 135, 40));
  play(intro, [{opacity:1}, {opacity:0}], 6550, 600, 'ease-in-out').onfinish = finish;
}
