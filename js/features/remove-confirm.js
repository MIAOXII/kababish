// features/remove-confirm.js : remove-confirm wala feature/data
import {$} from '../core/dom.js';
import {syncCardActions} from './product-card.js';
import {showToast} from '../ui/toast.js';
import {updateCart} from './cart.js';
import {cart} from '../core/state.js';

let pendingRemoveKey=null;
function askRemoveItem(key){const line=cart[key];if(!line)return;pendingRemoveKey=key;$('confirmRemoveText').textContent=`Do you want to remove "${line.name}" from your cart?`;$('confirmRemoveModal').hidden=false}
function closeRemoveModal(){pendingRemoveKey=null;$('confirmRemoveModal').hidden=true}
$('cancelRemoveBtn').addEventListener('click',closeRemoveModal);
$('confirmRemoveModal').addEventListener('click',e=>{if(e.target===$('confirmRemoveModal'))closeRemoveModal()});
$('confirmRemoveBtn').addEventListener('click',()=>{if(pendingRemoveKey!==null){const line=cart[pendingRemoveKey];const pid=line&&line.productId;delete cart[pendingRemoveKey];updateCart();if(pid)syncCardActions(pid);showToast(`${line?line.name:'Item'} removed from cart`)}closeRemoveModal()});


export {askRemoveItem,closeRemoveModal,pendingRemoveKey};
