// features/hero.js : hero wala feature/data
import {$} from '../core/dom.js';

let heroIndex=0,heroTimer;
const heroSlides=[
  {kicker:'Kababish Signature',title:'Spicy <span>crunch</span><br>range',desc:'Big flavour. Extra crunch. Made fresh over fire & spice for you.',img:'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=88',alt:'Crispy fried chicken'},
  {kicker:'Burger cravings',title:'Bite into <span>happiness</span>',desc:'Fresh layers, crunchy chicken and creamy signature sauce.',img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=88',alt:'Fresh burger'},
  {kicker:'Sharing tastes better',title:'Make it a <span>feast</span>',desc:'Bring everyone together with pizzas, BBQ & family platters.',img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=88',alt:'Fresh pizza'}
];
function setHero(index){
  heroIndex=(index+heroSlides.length)%heroSlides.length;
  const s=heroSlides[heroIndex],img=$('heroFood');
  img.classList.add('changing');
  setTimeout(()=>{$('heroKicker').textContent=s.kicker;$('heroTitle').innerHTML=s.title;$('heroDescription').textContent=s.desc;img.src=s.img;img.alt=s.alt;img.classList.remove('changing')},150);
  [...$('heroDots').children].forEach((d,i)=>d.classList.toggle('active',i===heroIndex));
}
function startHero(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;clearInterval(heroTimer);heroTimer=setInterval(()=>setHero(heroIndex+1),5200)}
$('heroPrev').addEventListener('click',()=>{setHero(heroIndex-1);startHero()});
$('heroNext').addEventListener('click',()=>{setHero(heroIndex+1);startHero()});
$('heroBanner').addEventListener('mouseenter',()=>clearInterval(heroTimer));
$('heroBanner').addEventListener('mouseleave',startHero);
startHero();

export {setHero,startHero,heroIndex,heroSlides};
