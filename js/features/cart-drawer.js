// features/cart-drawer.js : cart-drawer wala feature/data
import {$} from '../core/dom.js';

function openCart(){$('cartPanel').hidden=false}
function closeCart(){$('cartPanel').hidden=true}
$('cartBar').addEventListener('click',openCart);$('headerCart').addEventListener('click',openCart);$('closeCart').addEventListener('click',closeCart);$('cartPanel').addEventListener('click',e=>{if(e.target===$('cartPanel'))closeCart()});

export {openCart,closeCart};
