import { startDesktop } from './desktop.js';
import { notify } from './notifications.js';
import { desktop } from './windowManager.js';
import { lock } from './lock.js';

export function party(){
  notify('Party mode','Konami code accepted \uD83C\uDF89','Easter egg');
  desktop.style.transition='filter .6s'; let k=0;
  const iv=setInterval(()=>{ k++; desktop.style.filter=k>6?'':'hue-rotate('+(k*60)+'deg) saturate(1.5)'; if(k>6) clearInterval(iv); },500);
}
/* monitor zoom + boot -> lock screen -> desktop */
function finishIntro(){ lock().then(startDesktop); }

export function runIntro(){
  const intro=document.getElementById('intro');
  if(!window.gsap||matchMedia('(prefers-reduced-motion: reduce)').matches){ finishIntro(); return; }
  const scene=document.getElementById('scene'), screen=document.getElementById('monScreen');
  const fit=innerWidth/innerHeight>=1 ? Math.max(innerWidth/740,innerHeight/592) : Math.min(innerWidth/740,innerHeight/592);
  gsap.set(scene,{scale:fit,opacity:0});
  const r=screen.getBoundingClientRect();
  const f=Math.max(innerWidth/r.width,innerHeight/r.height)*1.03;
  const px=r.left+r.width/2-innerWidth/2, py=r.top+r.height/2-innerHeight/2;
  const lines=['[  OK  ] Reached target Basic System.','[  OK  ] Mounted /home (btrfs).','[  OK  ] Started Network Manager.','[  OK  ] Started Firewall (firewalld).','[  OK  ] Started Bluetooth service.','[  OK  ] Started Power Profiles Daemon.','[  OK  ] Started Simple Desktop Display Manager.','[  OK  ] Reached target Graphical Interface.','','Fedora Linux 44 (KDE Plasma Desktop Edition)','Starting session for hardik\u2026'];
  document.getElementById('osLog').innerHTML=lines.map(l=>'<p>'+l.replace('OK','<b>OK</b>')+'</p>').join('');
  const tl=gsap.timeline();
  tl.to(scene,{opacity:1,duration:1.2})
    .to(screen,{boxShadow:'0 0 60px rgba(150,120,255,.65)',duration:.6},1.4)
    .to('.osSplash',{opacity:1,duration:.6},1.4)
    .to('.fill',{clipPath:'inset(0% 0% 0% 0%)',duration:3.2,ease:'none'},2)
    .to('#bootFill',{width:'100%',duration:3.2,ease:'none'},2)
    .to(scene,{scale:fit*f,x:-f*px,y:-f*py,duration:2.8,ease:'power3.inOut'},2.4)
    .to('.osSplash',{opacity:0,duration:.35},5.4)
    .to('#osLog',{opacity:1,duration:.1},5.6)
    .to('#osLog p',{opacity:1,duration:.01,stagger:.13},5.7)
    .to(intro,{opacity:0,duration:.8},7.7)
    .call(finishIntro);
  document.getElementById('skipIntro').addEventListener('click',()=>{ tl.kill(); gsap.to(intro,{opacity:0,duration:.4,onComplete:finishIntro}); });
}
