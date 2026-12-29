// features/item-actions.js : item-actions wala feature/data
import {syncCardActions} from './product-card.js';
import {askRemoveItem} from './remove-confirm.js';
import {updateCart} from './cart.js';
import {cart} from '../core/state.js';

function decrementProduct(id){const lines=Object.values(cart).filter(l=>l.productId===id&&l.qty>0);if(!lines.length)return;const target=lines[lines.length-1];if(target.qty<=1)askRemoveItem(target.key);else{target.qty--;updateCart();syncCardActions(id)}}

export {decrementProduct};
