// features/item-modal.js : item-modal wala feature/data
import {$} from '../core/dom.js';
import {products} from '../data/products.js';
import {getItemOptions} from '../data/options.js';
import {syncCardActions,triggerCartPop} from './product-card.js';
import {showToast} from '../ui/toast.js';
import {updateCart} from './cart.js';
import {cart} from '../core/state.js';

let activeDetailProduct=null,detailQty=1,detailConfig={sizes:[],addons:[]};
function openDetailModal(id,presetLine=null){
  const p=products.find(x=>x.id===id);if(!p)return;
  activeDetailProduct=p;detailQty=1;detailConfig=getItemOptions(p);
  $('detailImg').src=p.img;$('detailImg').alt=p.name;$('detailTag').textContent=p.tag;$('detailTitle').textContent=p.name;$('detailBasePrice').textContent=`Rs. ${p.price.toLocaleString('en-PK')}`;$('detailDesc').textContent=p.desc;

  const matchedSizeIdx=presetLine?Math.max(0,detailConfig.sizes.findIndex(s=>s.label===presetLine.sizeLabel)):0;
  const presetAddons=presetLine?presetLine.addons||[]:[];

  $('detailSizeOptions').innerHTML=detailConfig.sizes.map((s,idx)=>`<label class="option-item ${idx===matchedSizeIdx?'selected':''}"><span class="option-left"><input type="radio" name="detailSize" value="${s.id}" ${idx===matchedSizeIdx?'checked':''}><span>${s.label}</span></span><span class="option-price">${s.delta?`+Rs. ${s.delta}`:'Included'}</span></label>`).join('');
  $('detailAddonOptions').innerHTML=detailConfig.addons.map(a=>{
    const checked=presetAddons.includes(a.label);
    return `<label class="option-item ${checked?'selected':''}"><span class="option-left"><input type="checkbox" name="detailAddon" value="${a.id}" ${checked?'checked':''}><span>${a.label}</span></span><span class="option-price">+Rs. ${a.delta}</span></label>`;
  }).join('');

  const notes=presetLine?(presetLine.notes||''):'';
  $('detailInstructions').value=notes;$('notesCount').textContent=String(notes.length);$('detailQty').textContent='1';
  updateDetailPrice();$('detailModal').hidden=false;
}
function openDetailModalForCartLine(key){
  const line=cart[key];if(!line)return;
  openDetailModal(line.productId,line);
}
function closeDetailModal(){$('detailModal').hidden=true;activeDetailProduct=null}
function getSelectedDetailData(){
  if(!activeDetailProduct)return null;
  const sizeInput=document.querySelector('input[name="detailSize"]:checked');
  const selectedSize=detailConfig.sizes.find(s=>s.id===(sizeInput&&sizeInput.value))||detailConfig.sizes[0];
  const checkedIds=[...document.querySelectorAll('input[name="detailAddon"]:checked')].map(el=>el.value);
  const selectedAddons=detailConfig.addons.filter(a=>checkedIds.includes(a.id));
  const notes=$('detailInstructions').value.trim();
  const unitPrice=activeDetailProduct.price+(selectedSize?selectedSize.delta:0)+selectedAddons.reduce((s,a)=>s+a.delta,0);
  return{selectedSize,selectedAddons,notes,unitPrice};
}
function updateDetailPrice(){const data=getSelectedDetailData();if(!data)return;$('detailQty').textContent=detailQty;$('detailAddBtn').textContent=`Add to Cart · Rs. ${(data.unitPrice*detailQty).toLocaleString('en-PK')}`}
$('detailSizeOptions').addEventListener('change',e=>{document.querySelectorAll('#detailSizeOptions .option-item').forEach(el=>el.classList.remove('selected'));const l=e.target.closest('.option-item');if(l)l.classList.add('selected');updateDetailPrice()});
$('detailAddonOptions').addEventListener('change',e=>{const l=e.target.closest('.option-item');if(l)l.classList.toggle('selected',e.target.checked);updateDetailPrice()});
$('detailInstructions').addEventListener('input',()=>{$('notesCount').textContent=$('detailInstructions').value.length});
$('detailMinus').addEventListener('click',()=>{if(detailQty>1){detailQty--;updateDetailPrice()}});
$('detailPlus').addEventListener('click',()=>{detailQty++;updateDetailPrice()});
$('closeDetail').addEventListener('click',closeDetailModal);
$('detailModal').addEventListener('click',e=>{if(e.target===$('detailModal'))closeDetailModal()});
$('detailAddBtn').addEventListener('click',()=>{
  const data=getSelectedDetailData();if(!activeDetailProduct||!data)return;
  const addonIds=data.selectedAddons.map(a=>a.id).sort().join(',');
  const key=`${activeDetailProduct.id}|${data.selectedSize.id}|${addonIds}|${data.notes.toLowerCase()}`;
  if(cart[key])cart[key].qty+=detailQty;
  else cart[key]={key,productId:activeDetailProduct.id,name:activeDetailProduct.name,img:activeDetailProduct.img,sizeLabel:data.selectedSize.label,addons:data.selectedAddons.map(a=>a.label),notes:data.notes,unitPrice:data.unitPrice,qty:detailQty};
  updateCart();syncCardActions(activeDetailProduct.id);triggerCartPop();showToast(`Added ${detailQty}x ${activeDetailProduct.name}`);closeDetailModal();
});

export {openDetailModal,openDetailModalForCartLine,closeDetailModal,getSelectedDetailData,updateDetailPrice,activeDetailProduct,detailQty,detailConfig};
