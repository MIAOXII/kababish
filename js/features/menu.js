// features/menu.js : menu wala feature/data
import {$} from '../core/dom.js';
import {products} from '../data/products.js';
import {productCard} from './product-card.js';
import {searchInput} from './search.js';
import {escapeHtml} from '../core/utils.js';
import {state} from '../core/state.js';

const dividerMeta={
  BBQ:['art-bbq','BBQ & KARAHI','Smoky charcoal-grilled perfection'],
  Biryani:['art-biryani','BIRYANI RANGE','Aromatic spices layered fresh'],
  Chicken:['art-bucket','CRISPY CHICKEN','Golden, crunchy & freshly fried'],
  Burgers:['art-burger','BURGER & DEALS','Burgers loaded with better deals'],
  Wraps:['art-wrap','WRAPS & ROLLS','Freshly wrapped flavour on the go'],
  'Corn Dogs':['art-corndog','CORN DOG RANGE','Sweet, spicy & seriously crispy'],
  Chinese:['art-bowl','CHINESE RANGE','Wok-tossed flavour in every bite'],
  'Hot Pot':['art-bowl','HOT POT RANGE','Warm bowls made for sharing'],
  Pizza:['art-pizza','PIZZA PARTY','Fresh slices, loaded toppings'],
  Pasta:['art-bowl','PASTA LOVERS','Creamy, saucy comfort food'],
  Sides:['art-fries','SIDES & SNACKS','The perfect add-on to every meal'],
  'Ice Cream':['art-icecream','ICE CREAM BAR','A cool treat for every mood'],
  Desserts:['art-dessert','SWEET TREATS','Save a little room for dessert'],
  Drinks:['art-drink','DRINKS & SHAKES','Sip something refreshing']
};

function renderProducts(){
  const q=$('searchInput').value.trim().toLowerCase();
  const filtered=products.filter(p=>(state.activeCategory==='All'||p.cat===state.activeCategory)&&(`${p.name} ${p.desc} ${p.cat}`).toLowerCase().includes(q));
  const cats=state.activeCategory==='All'?[...new Set(filtered.map(p=>p.cat))]:[state.activeCategory];
  if(q){
    $('menuSections').innerHTML=filtered.length
      ?`<section class="menu-section"><div class="section-title"><span class="flame"><svg class="ico ico-lg"><use href="#ic-search"></use></svg></span><div><h2>Search <span>Results</span></h2><p>${filtered.length} item${filtered.length===1?'':'s'} matching “${escapeHtml($('searchInput').value.trim())}”</p></div></div><div class="product-grid">${filtered.map(productCard).join('')}</div></section>`
      :'<div class="menu-search-empty">No items found. Try “biryani”, “malai boti”, “burger”, “corn dog” or “ice cream”.</div>';
    return;
  }
  $('menuSections').innerHTML=cats.map(cat=>{
    const [artId,heading,sub]=dividerMeta[cat]||['art-burger',cat.toUpperCase(),'Made fresh for you'];
    const items=filtered.filter(p=>p.cat===cat);
    return `<section class="menu-section" id="section-${cat.replace(/[^a-z0-9]/gi,'-')}"><div class="editorial-divider"><svg class="editorial-art" aria-hidden="true"><use href="#${artId}"></use></svg><div><h2>${heading}</h2><p>${sub}</p></div><svg class="editorial-art" aria-hidden="true"><use href="#${artId}"></use></svg></div><div class="product-grid">${items.map(productCard).join('')}</div></section>`;
  }).join('')||'<div class="menu-search-empty">No items available in this category right now.</div>';
}

function selectCategory(cat){state.activeCategory=cat;$('searchInput').value='';document.querySelectorAll('.category').forEach(x=>x.classList.toggle('active',x.dataset.category===cat));renderProducts();$('searchSuggestions').hidden=true}
$('categories').addEventListener('click',e=>{const b=e.target.closest('.category');if(b)selectCategory(b.dataset.category)});

export {renderProducts,selectCategory,dividerMeta};
