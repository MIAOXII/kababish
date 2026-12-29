// features/theme.js : theme wala feature/data
import {showToast} from '../ui/toast.js';

function applyTheme(theme){
  const next=theme==='dark'?'dark':'red';
  document.documentElement.setAttribute('data-theme',next);
  const metaTheme=document.querySelector('meta[name="theme-color"]');
  if(metaTheme)metaTheme.setAttribute('content',next==='dark'?'#15171c':'#ed0015');
  document.querySelectorAll('[data-theme-svg] use').forEach(el=>{el.setAttribute('href',next==='dark'?'#ic-sun':'#ic-moon')});
  try{localStorage.setItem('kababish_theme',next)}catch(e){}
}
document.querySelectorAll('[data-theme-toggle]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const current=document.documentElement.getAttribute('data-theme')==='dark'?'dark':'red';
    const next=current==='dark'?'red':'dark';
    applyTheme(next);
    showToast(next==='dark'?'Dark theme active':'Red theme active');
  });
});
try{applyTheme(localStorage.getItem('kababish_theme')==='dark'?'dark':'red')}catch(e){applyTheme('red')}

export {applyTheme};
