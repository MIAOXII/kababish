// features/navigation.js : navigation wala feature/data
import {$} from '../core/dom.js';
import {showLocationScreen} from './location.js';
import {selectCategory} from './menu.js';
import {searchInput} from './search.js';
import {showToast} from '../ui/toast.js';
import {openCart} from './cart-drawer.js';
import {openComplaint} from './complaint.js';
import {cart,state} from '../core/state.js';

$('callButton').addEventListener('click',()=>showToast('Kababish helpline: 021-111-522-224 (demo)'));
function openMenu(){$('menuLocation').textContent=state.selectedLocation||$('selectedPlace').textContent;$('menuOrderType').textContent=state.orderType==='delivery'?'Delivery order':'Pickup order';$('menuOverlay').hidden=false}
function closeMenu(){$('menuOverlay').hidden=true}
$('menuButton').addEventListener('click',openMenu);$('closeMenu').addEventListener('click',closeMenu);$('menuOverlay').addEventListener('click',e=>{if(e.target===$('menuOverlay'))closeMenu()});
$('menuChangeLocation').addEventListener('click',()=>{closeMenu();showLocationScreen()});

function handleAction(action){
  if(action==='cart')openCart();
  else if(action==='search'){$('searchArea').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>$('searchInput').focus(),350)}
  else if(action==='home')window.scrollTo({top:0,behavior:'smooth'});
  else if(action==='menu')$('menuSections').scrollIntoView({behavior:'smooth'});
  else if(action==='offers')$('heroBanner').scrollIntoView({behavior:'smooth'});
  else if(action==='complaint')openComplaint();
  else if(action==='contact')showToast('Kababish helpline: 021-111-522-224 (demo)');
}
$('menuOverlay').addEventListener('click',e=>{const b=e.target.closest('[data-menu-action]');if(b){closeMenu();handleAction(b.dataset.menuAction)}});
$('menuCategoryLinks').addEventListener('click',e=>{const b=e.target.closest('[data-menu-category]');if(b){selectCategory(b.dataset.menuCategory);closeMenu();$('menuSections').scrollIntoView({behavior:'smooth'})}});
document.querySelectorAll('[data-footer-action]').forEach(btn=>btn.addEventListener('click',()=>handleAction(btn.dataset.footerAction)));
document.querySelectorAll('[data-footer-cat]').forEach(btn=>btn.addEventListener('click',()=>{selectCategory(btn.dataset.footerCat);$('menuSections').scrollIntoView({behavior:'smooth'})}));
$('bottomSearch').addEventListener('click',()=>handleAction('search'));

export {openMenu,closeMenu,handleAction};
