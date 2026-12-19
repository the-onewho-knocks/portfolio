import { notify } from './notifications.js';
import { desktop } from './windowManager.js';

export function party(){
  notify('Party mode','Konami code accepted \uD83C\uDF89','Easter egg');
  desktop.style.transition='filter .6s'; let k=0;
  const iv=setInterval(()=>{ k++; desktop.style.filter=k>6?'':'hue-rotate('+(k*60)+'deg) saturate(1.5)'; if(k>6) clearInterval(iv); },500);
}
