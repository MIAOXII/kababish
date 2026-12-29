// features/cart.js : cart wala feature/data
import {$} from '../core/dom.js';
import {escapeHtml} from '../core/utils.js';
import {cart,state} from '../core/state.js';

function cartTotals(){
  const lines=Object.values(cart).filter(line=>line.qty>0);
  const count=lines.reduce((s,line)=>s+line.qty,0);
  const subtotal=lines.reduce((s,line)=>s+line.unitPrice*line.qty,0);
  const tax=Math.round(subtotal*0.05);
  const fee=state.orderType==='delivery'&&count?150:0;
  return{lines,count,subtotal,tax,fee,total:subtotal+tax+fee};
}

function updateCart(){
  const {lines,count,subtotal,tax,fee,total}=cartTotals();
  $('headerCount').textContent=count;$('cartNumber').textContent=count;$('cartTotal').textContent=total.toLocaleString('en-PK');$('cartBar').hidden=count===0;
  $('cartItems').innerHTML=lines.length
    ?lines.map(line=>{const metaParts=[line.sizeLabel,...line.addons].filter(Boolean);const optsHtml=metaParts.length?`<span class="cart-opts">${escapeHtml(metaParts.join(' · '))}</span>`:'';const noteHtml=line.notes?`<span class="cart-note">Note: “${escapeHtml(line.notes)}”</span>`:'';return `<div class="cart-line"><img class="cart-thumb" src="${escapeHtml(line.img)}" alt="${escapeHtml(line.name)}"><div class="cart-line-info"><strong>${escapeHtml(line.name)}</strong>${optsHtml}${noteHtml}<small>Rs. ${(line.unitPrice*line.qty).toLocaleString('en-PK')}</small></div><div class="qty"><button type="button" aria-label="Remove one ${escapeHtml(line.name)}" data-minus-key="${escapeHtml(line.key)}">−</button><b>${line.qty}</b><button type="button" aria-label="Customize and add ${escapeHtml(line.name)}" data-plus-key="${escapeHtml(line.key)}">+</button></div></div>`}).join('')
    :'<div class="cart-empty-icon"><svg style="width:40px;height:40px"><use href="#ic-cart"></use></svg></div><p class="cart-empty">Your cart is empty.<br>Tap + to add or click an item to customize.</p>';
  $('drawerSubtotal').textContent=subtotal.toLocaleString('en-PK');$('drawerTax').textContent=tax.toLocaleString('en-PK');$('deliveryFee').textContent=fee.toLocaleString('en-PK');$('drawerTotal').textContent=total.toLocaleString('en-PK');
}

export {cartTotals,updateCart};
