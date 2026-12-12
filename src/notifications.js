import { ICONS } from './icons.js';

export function notify(title,body,app){
  const box=document.getElementById('notifs'), n=document.createElement('div'); n.className='notif';
  n.innerHTML='<div class="n-ic">'+ICONS.user+'</div><div class="n-tx"><div class="n-app">'+(app||'Fedora')+'</div><b>'+title+'</b><p>'+body+'</p></div><button class="n-x" aria-label="Dismiss">\u2715</button>';
  box.appendChild(n);
  const kill=()=>{n.classList.add('out');setTimeout(()=>n.remove(),260);};
  n.querySelector('.n-x').addEventListener('click',kill); setTimeout(kill,6500);
}
