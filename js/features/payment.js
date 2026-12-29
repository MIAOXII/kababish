// features/payment.js : payment wala feature/data
import {$} from '../core/dom.js';

let activeGateway='easypaisa';
function setGatewayTab(gw){
  activeGateway=gw;
  document.querySelectorAll('.gateway-tab').forEach(t=>t.classList.toggle('active',t.dataset.gateway===gw));
  $('gatewayWalletFields').hidden=!(gw==='easypaisa'||gw==='jazzcash');
  $('gatewayCardFields').hidden=gw!=='card';
  $('gatewayBankFields').hidden=gw!=='bank';
  if(gw==='easypaisa'){$('walletLabel').textContent='Easypaisa Mobile Number';$('walletNumber').placeholder='03xx-xxxxxxx';$('walletHint').textContent='A demo payment approval prompt will be simulated for your Easypaisa wallet.'}
  else if(gw==='jazzcash'){$('walletLabel').textContent='JazzCash Mobile Number';$('walletNumber').placeholder='03xx-xxxxxxx';$('walletHint').textContent='A demo MPIN payment request will be simulated for your JazzCash account.'}
  syncPaymentPanel();
}
document.querySelectorAll('.gateway-tab').forEach(tab=>tab.addEventListener('click',()=>setGatewayTab(tab.dataset.gateway)));
$('cardNumber').addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,16);e.target.value=d.replace(/(\d{4})(?=\d)/g,'$1 ')});
$('cardExpiry').addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,4);e.target.value=d.length>2?d.slice(0,2)+'/'+d.slice(2):d});
function syncPaymentPanel(){
  const selected=(document.querySelector('input[name="paymentMethod"]:checked')||{}).value||'Cash on Delivery';
  const isOnline=selected==='Online Payment';
  $('onlineGatewayBox').hidden=!isOnline;$('changeRequestWrap').hidden=isOnline;
  $('walletNumber').required=isOnline&&(activeGateway==='easypaisa'||activeGateway==='jazzcash');
  $('cardHolder').required=isOnline&&activeGateway==='card';$('cardNumber').required=isOnline&&activeGateway==='card';$('cardExpiry').required=isOnline&&activeGateway==='card';$('cardCvv').required=isOnline&&activeGateway==='card';
  $('bankAccountRef').required=isOnline&&activeGateway==='bank';
}
$('paymentMethods').addEventListener('change',e=>{document.querySelectorAll('#paymentMethods .payment-option').forEach(el=>el.classList.remove('selected'));const label=e.target.closest('.payment-option');if(label)label.classList.add('selected');syncPaymentPanel()});

export {setGatewayTab,syncPaymentPanel,activeGateway};
