// features/search.js : search wala feature/data
import {$} from '../core/dom.js';
import {products} from '../data/products.js';
import {renderProducts} from './menu.js';
import {state} from '../core/state.js';

const searchInput=$('searchInput'),suggestionBox=$('searchSuggestions');
function renderSuggestions(){
  const q=searchInput.value.trim().toLowerCase();$('searchClear').hidden=!q;
  if(!q){suggestionBox.hidden=true;$('searchFeedback').textContent='';return}
  const matches=products.filter(p=>(`${p.name} ${p.cat}`).toLowerCase().includes(q)).slice(0,5);
  suggestionBox.innerHTML=matches.map(p=>`<button class="suggestion-item" type="button" data-suggest="${p.id}"><span class="suggestion-left"><svg class="ico ico-sm"><use href="#ic-search"></use></svg><span>${p.name}</span></span><span class="suggestion-cat">${p.cat}</span></button>`).join('');
  suggestionBox.hidden=!matches.length;$('searchFeedback').textContent=matches.length?`${matches.length} quick suggestions — choose one or keep typing.`:'No quick matches.';
}
searchInput.addEventListener('input',()=>{renderProducts();renderSuggestions()});
suggestionBox.addEventListener('click',e=>{const b=e.target.closest('[data-suggest]');if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.suggest));searchInput.value=p.name;state.activeCategory='All';document.querySelectorAll('.category').forEach(x=>x.classList.toggle('active',x.dataset.category==='All'));suggestionBox.hidden=true;renderProducts();$('menuSections').scrollIntoView({behavior:'smooth',block:'start'})});
$('searchClear').addEventListener('click',()=>{searchInput.value='';renderProducts();renderSuggestions();searchInput.focus()});
document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))suggestionBox.hidden=true});
$('searchForm').addEventListener('submit',e=>{e.preventDefault();suggestionBox.hidden=true;state.activeCategory='All';document.querySelectorAll('.category').forEach(x=>x.classList.toggle('active',x.dataset.category==='All'));renderProducts();$('menuSections').scrollIntoView({behavior:'smooth',block:'start'})});
$('heroOrder').addEventListener('click',()=>$('categories').scrollIntoView({behavior:'smooth',block:'center'}));
$('logoHomeBtn').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

export {renderSuggestions,searchInput,suggestionBox};
