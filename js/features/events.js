// features/events.js : events wala feature/data
import {syncCardActions} from './product-card.js';
import {decrementProduct} from './item-actions.js';
import {openDetailModal,openDetailModalForCartLine} from './item-modal.js';
import {askRemoveItem} from './remove-confirm.js';
import {updateCart} from './cart.js';
import {cart} from '../core/state.js';

document.addEventListener('click',e=>{
  const quickAdd=e.target.closest('[data-quick-add]');if(quickAdd){e.stopPropagation();openDetailModal(Number(quickAdd.dataset.quickAdd));return}
  const prodMinus=e.target.closest('[data-product-minus]');if(prodMinus){e.stopPropagation();decrementProduct(Number(prodMinus.dataset.productMinus));return}
  const plus=e.target.closest('[data-plus-key]');if(plus){const k=plus.dataset.plusKey;if(cart[k]){openDetailModalForCartLine(k)}return}
  const minus=e.target.closest('[data-minus-key]');if(minus){const k=minus.dataset.minusKey;if(!cart[k])return;if(cart[k].qty<=1)askRemoveItem(k);else{cart[k].qty--;updateCart();syncCardActions(cart[k].productId)}return}
  const openDetail=e.target.closest('[data-open-detail]');if(openDetail)openDetailModal(Number(openDetail.dataset.openDetail));
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const card=e.target.closest('.product[data-open-detail]');if(card){e.preventDefault();openDetailModal(Number(card.dataset.openDetail))}}});
