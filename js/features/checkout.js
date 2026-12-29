// features/checkout.js : checkout wala feature/data
import {branches,branchAddressData} from '../data/locations.js';
import {$,city,area,pickupCity,branch} from '../core/dom.js';
import {fill} from './location.js';
import {syncAllCardBadges} from './product-card.js';
import {selectCategory} from './menu.js';
import {showToast} from '../ui/toast.js';
import {cartTotals,updateCart} from './cart.js';
import {openCart,closeCart} from './cart-drawer.js';
import {syncPaymentPanel,activeGateway} from './payment.js';
import {escapeHtml} from '../core/utils.js';
import {cart,state} from '../core/state.js';

let isGiftOrder=false,showAllCheckoutItems=false;
function renderCheckoutSummary(){
  const {lines,subtotal,tax,fee,total}=cartTotals();
  const visibleLines=showAllCheckoutItems?lines:lines.slice(0,3);
  $('checkoutItems').innerHTML=visibleLines.map(line=>{const meta=[line.sizeLabel,...line.addons].filter(Boolean).join(' · ');const note=line.notes?` · Note: “${line.notes}”`:'';return `<div class="checkout-item"><img class="checkout-thumb" src="${escapeHtml(line.img)}" alt="${escapeHtml(line.name)}"><div class="checkout-item-info"><strong>${line.qty}x ${escapeHtml(line.name)}</strong><small>${escapeHtml(meta+note)}</small></div><div class="checkout-item-price">Rs. ${(line.unitPrice*line.qty).toLocaleString('en-PK')}</div></div>`}).join('');
  const extra=lines.length-3;
  if(extra>0){$('toggleMoreItems').hidden=false;$('toggleMoreItems').textContent=showAllCheckoutItems?'Show Less':'View More ('+extra+' more)'}else{$('toggleMoreItems').hidden=true}
  $('checkoutSubtotal').textContent=subtotal.toLocaleString('en-PK');$('checkoutTax').textContent=tax.toLocaleString('en-PK');$('checkoutFee').textContent=fee.toLocaleString('en-PK');$('checkoutTotal').textContent=total.toLocaleString('en-PK');
}

function syncCheckoutModeUI(){
  const isDelivery=state.orderType==='delivery';
  $('checkoutPickupCard').hidden=isDelivery;$('deliveryFieldsWrap').hidden=!isDelivery;$('pickupFieldsWrap').hidden=isDelivery;$('customerAddress').required=isDelivery;$('checkoutFeeRow').hidden=!isDelivery;
  $('checkoutModeIcon').innerHTML=`<svg class="ico"><use href="#${isDelivery?'ic-bike':'ic-bag'}"></use></svg>`;
  $('checkoutModeBadge').textContent=isDelivery?'Delivery Order':'Pickup Order';
  $('checkoutModeSub').textContent=isDelivery?'Just a last step, please enter your details.':'Just a last step, please fill your information below.';
  $('codLabelText').textContent=isDelivery?'Cash on Delivery':'Pay at Pickup';
  if(!isDelivery){
    const c=pickupCity.value||'Karachi',b=branch.value||'Main Branch',list=branchAddressData[c]||[],idx=(branches[c]||[]).indexOf(b),addr=list[idx]||state.selectedLocation||c;
    $('checkoutBranchName').textContent=`${b}, ${c}`;$('checkoutBranchAddress').textContent=`Location: ${addr}`;$('checkoutBranchLink').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(addr);
  }else{
    $('checkoutAreaTag').textContent=area.value||city.value||'Karachi';
    if(!$('customerAddress').value.trim())$('customerAddress').value=state.selectedLocation;
  }
  syncPaymentPanel();
}

$('toggleMoreItems').addEventListener('click',()=>{showAllCheckoutItems=!showAllCheckoutItems;renderCheckoutSummary()});
$('sendGiftBtn').addEventListener('click',()=>{isGiftOrder=!isGiftOrder;$('sendGiftBtn').classList.toggle('active',isGiftOrder);$('sendGiftBtn').setAttribute('aria-pressed',String(isGiftOrder));showToast(isGiftOrder?'Gift option enabled':'Gift option removed')});

function openCheckout(){
  const {count}=cartTotals();if(!count){showToast('Your cart is empty');return}
  showAllCheckoutItems=false;syncCheckoutModeUI();renderCheckoutSummary();
  $('checkoutTitle').textContent='Checkout';
  $('sendGiftBtn').hidden=false;
  $('checkoutPreBanner').hidden=false;
  $('checkoutForm').hidden=false;
  $('orderSuccess').hidden=true;
  $('checkoutModal').hidden=false;
  closeCart();
}
function closeCheckout(){$('checkoutModal').hidden=true}
$('checkoutButton').addEventListener('click',openCheckout);$('closeCheckout').addEventListener('click',closeCheckout);$('cancelCheckout').addEventListener('click',()=>{closeCheckout();openCart()});$('checkoutModal').addEventListener('click',e=>{if(e.target===$('checkoutModal'))closeCheckout()});

$('checkoutForm').addEventListener('submit',e=>{
  e.preventDefault();
  const {lines,subtotal,tax,fee,total}=cartTotals();
  if(!lines.length){showToast('Your cart is empty');closeCheckout();return}
  const title=$('customerTitle').value,name=$('customerName').value.trim(),phone=$('customerPhone').value.trim();
  const address=state.orderType==='delivery'?$('customerAddress').value.trim():$('checkoutBranchName').textContent;
  if(!name||!phone||(state.orderType==='delivery'&&!address))return;
  const method=(document.querySelector('input[name="paymentMethod"]:checked')||{}).value||'Cash on Delivery';
  let paymentDetail=method;
  if(method==='Online Payment'){
    if(activeGateway==='card')paymentDetail=`Card ending in ${$('cardNumber').value.replace(/\D/g,'').slice(-4)||'4242'}`;
    else if(activeGateway==='bank')paymentDetail=`Bank / Raast (${$('bankAccountRef').value.trim()||'Ref'})`;
    else paymentDetail=`${activeGateway==='easypaisa'?'Easypaisa':'JazzCash'} (${$('walletNumber').value.trim()})`;
  }
  const orderId='KB-'+Date.now().toString().slice(-7);

  $('checkoutTitle').textContent='Order Receipt';
  $('sendGiftBtn').hidden=true;
  $('checkoutPreBanner').hidden=true;
  $('receiptSubtitle').textContent=`Order ${orderId} is confirmed · Estimated ${state.orderType==='delivery'?'delivery':'pickup'} in 35–45 mins.`;
  $('receiptMeta').innerHTML=`
    <div class="receipt-cell"><small>Customer</small><strong>${escapeHtml(title+' '+name)}</strong></div>
    <div class="receipt-cell"><small>Phone</small><strong>${escapeHtml(phone)}</strong></div>
    <div class="receipt-cell"><small>Payment</small><strong>${escapeHtml(paymentDetail)}</strong></div>
    <div class="receipt-cell"><small>${state.orderType==='delivery'?'Delivery Address':'Pickup Branch'}</small><strong>${escapeHtml(address)}</strong></div>
  `;
  $('receiptItems').innerHTML=
    lines.map(l=>`<div class="receipt-row"><span>${l.qty}x ${escapeHtml(l.name)}</span><b>Rs. ${(l.unitPrice*l.qty).toLocaleString('en-PK')}</b></div>`).join('')+
    `<div class="receipt-row"><span>Tax (5%)</span><b>Rs. ${tax.toLocaleString('en-PK')}</b></div>`+
    (state.orderType==='delivery'?`<div class="receipt-row"><span>Delivery Fee</span><b>Rs. ${fee.toLocaleString('en-PK')}</b></div>`:'')+
    `<div class="receipt-total"><span>Total Paid</span><b>Rs. ${total.toLocaleString('en-PK')}</b></div>`;

  $('checkoutForm').hidden=true;
  $('orderSuccess').hidden=false;
  Object.keys(cart).forEach(k=>delete cart[k]);isGiftOrder=false;$('sendGiftBtn').classList.remove('active');updateCart();syncAllCardBadges();
});
$('finishOrder').addEventListener('click',()=>{closeCheckout();selectCategory('All');window.scrollTo({top:0,behavior:'smooth'})});

export {renderCheckoutSummary,syncCheckoutModeUI,openCheckout,closeCheckout,isGiftOrder,showAllCheckoutItems};
