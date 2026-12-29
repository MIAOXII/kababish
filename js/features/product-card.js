// features/product-card.js : product-card wala feature/data
import {$} from '../core/dom.js';
import {products} from '../data/products.js';
import {cart} from '../core/state.js';

function productQtyInCart(id){return Object.values(cart).filter(line=>line.productId===id).reduce((sum,line)=>sum+line.qty,0)}
function actionHtml(id){
  const q=productQtyInCart(id);
  if(!q)return `<button class="add-circle" type="button" data-quick-add="${id}" aria-label="Add to cart">+</button>`;
  return `<div class="qty-pill"><button type="button" data-product-minus="${id}" aria-label="Decrease quantity">−</button><span class="qty-val">${q}</span><button type="button" data-quick-add="${id}" aria-label="Customize and add">+</button></div>`;
}
function productCard(p){
  return `<article class="product" data-open-detail="${p.id}" tabindex="0" role="button" aria-label="Open ${p.name} options"><div class="product-image"><img src="${p.img}" alt="${p.name}" loading="lazy"><span class="tag">${p.tag}</span><button type="button" class="share-btn" data-share="${p.id}" aria-label="Share ${p.name}">↗</button></div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">Rs. ${p.price.toLocaleString('en-PK')}</span><div class="card-action" data-action-wrap="${p.id}">${actionHtml(p.id)}</div></div></div></article>`;
}
function syncCardActions(id){document.querySelectorAll(`[data-action-wrap="${id}"]`).forEach(wrap=>{wrap.innerHTML=actionHtml(id)})}
function syncAllCardBadges(){products.forEach(p=>syncCardActions(p.id))}
function triggerCartPop(){[$('cartBar'),$('headerCount')].forEach(el=>{if(!el)return;el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')})}

export {productQtyInCart,actionHtml,productCard,syncCardActions,syncAllCardBadges,triggerCartPop};
