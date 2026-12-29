// features/share.js : share wala feature/data
import {products} from '../data/products.js';
import {openDetailModal,activeDetailProduct} from './item-modal.js';
import {showToast} from '../ui/toast.js';
import {escapeHtml} from '../core/utils.js';

// Har item ka apna link: ?item=ID
function itemLink(id){return location.origin+location.pathname+'?item='+id}
function openShare(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  const url=itemLink(id),text=`${p.name} - Rs. ${p.price} | Kababish`;
  const u=encodeURIComponent(url),t=encodeURIComponent(text);
  const box=document.createElement('div');box.className='share-sheet';
  box.innerHTML=`<div class="share-box"><b>${escapeHtml(p.name)}</b>
  <a target="_blank" rel="noopener" href="https://wa.me/?text=${t}%20${u}">WhatsApp</a>
  <a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${u}">Facebook</a>
  <a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${t}&url=${u}">X</a>
  <a target="_blank" rel="noopener" href="https://t.me/share/url?url=${u}&text=${t}">Telegram</a>
  <button data-copy>Copy link</button>${navigator.share?'<button data-native>More apps</button>':''}<button data-close>Close</button></div>`;
  box.addEventListener('click',async e=>{
    if(e.target.closest('[data-copy]')){try{await navigator.clipboard.writeText(url);showToast('Link copied')}catch(err){prompt('Copy link',url)}}
    if(e.target.closest('[data-native]'))navigator.share({title:p.name,text,url}).catch(()=>{});
    if(e.target===box||e.target.closest('[data-close]'))box.remove();
  });
  document.body.append(box);
}
function initShare(){
  document.addEventListener('click',e=>{const b=e.target.closest('[data-share],#detailShare');if(!b)return;e.stopPropagation();openShare(b.dataset.share?Number(b.dataset.share):activeDetailProduct.id)},true);
  document.addEventListener('keydown',e=>{if(e.target.closest('.share-btn'))e.stopPropagation()},true);
  const id=Number(new URLSearchParams(location.search).get('item'));
  if(id)openDetailModal(id); // shared link seedha item kholta hai
}

export {itemLink,openShare,initShare};
