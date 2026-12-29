// features/location.js : location wala feature/data
import {areas,branches,branchAddressData} from '../data/locations.js';
import {$,city,area,pickupCity,branch} from '../core/dom.js';
import {state} from '../core/state.js';

function fill(select,items,placeholder){
  select.innerHTML='';
  const first=document.createElement('option');
  first.value='';first.textContent=placeholder;select.append(first);
  items.forEach(item=>{const o=document.createElement('option');o.value=item;o.textContent=item;select.append(o)});
}
function updateContinue(){$('continueBtn').disabled=state.orderType==='delivery'?!(city.value&&area.value):!(pickupCity.value&&branch.value)}
function renderBranches(){fill(branch,branches[pickupCity.value]||[],'Please select your branch');$('branchCard').hidden=true;updateContinue()}
city.addEventListener('change',()=>{fill(area,areas[city.value]||[],'Please select your area');updateContinue()});
area.addEventListener('change',updateContinue);
pickupCity.addEventListener('change',renderBranches);
branch.addEventListener('change',()=>{
  const list=branchAddressData[pickupCity.value]||[];
  const index=(branches[pickupCity.value]||[]).indexOf(branch.value);
  const address=list[index]||'';
  $('branchAddress').textContent=address;
  $('directionsLink').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address);
  $('branchCard').hidden=!address;
  updateContinue();
});
document.querySelectorAll('.order-toggle button').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.order-toggle button').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
  button.classList.add('active');button.setAttribute('aria-pressed','true');
  state.orderType=button.dataset.type;
  $('deliverySection').hidden=state.orderType!=='delivery';
  $('pickupSection').hidden=state.orderType!=='pickup';
  $('locationHeading').textContent=state.orderType==='delivery'?'Please select your delivery location':'Please select your pickup branch';
  updateContinue();
}));

function showLocationStatus(message,type=''){
  const box=$('locationStatus');
  box.className='location-status'+(type?' '+type:'');
  box.textContent=message;box.hidden=false;
}
$('currentLocation').addEventListener('click',()=>{
  const btn=$('currentLocation');
  if(!navigator.geolocation){showLocationStatus('Your browser does not support location detection. Please select manually.','error');return}
  btn.disabled=true;btn.innerHTML='<span>Finding your location...</span>';
  showLocationStatus('Please allow location access in your browser.');
  navigator.geolocation.getCurrentPosition(async pos=>{
    const {latitude,longitude}=pos.coords;
    const mapsUrl=`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    try{
      const response=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&zoom=16&addressdetails=1`,{headers:{Accept:'application/json'}});
      if(!response.ok)throw Error('Lookup failed');
      const result=await response.json(),a=result.address||{},raw=(a.city||a.town||a.municipality||a.county||'').toLowerCase();
      const cityName=Object.keys(areas).find(c=>raw.includes(c.toLowerCase()));
      if(cityName){
        city.value=cityName;fill(area,areas[cityName],'Please select your area');
        const bits=[a.suburb,a.neighbourhood,a.quarter,a.residential,a.city_district].filter(Boolean).map(x=>x.toLowerCase());
        const match=areas[cityName].find(x=>bits.some(v=>v.includes(x.toLowerCase())||x.toLowerCase().includes(v)));
        if(match){area.value=match;showLocationStatus(`Location found near ${a.suburb||a.neighbourhood||match}, ${cityName}.`,'success')}
        else{showLocationStatus(`City found: ${cityName}. Please select your area manually.`,'success')}
      }else{showLocationStatus('Detected city is outside the demo list. Please select manually.','error')}
      const link=document.createElement('a');link.href=mapsUrl;link.target='_blank';link.rel='noopener';link.textContent='View detected location on map';
      $('locationStatus').append(document.createElement('br'),link);
    }catch(e){showLocationStatus('Address lookup failed. Please select manually.','error')}
    finally{btn.disabled=false;btn.innerHTML='<svg class="ico ico-sm"><use href="#ic-pin"></use></svg><span>Use Current Location</span>';updateContinue()}
  },err=>{
    btn.disabled=false;btn.innerHTML='<svg class="ico ico-sm"><use href="#ic-pin"></use></svg><span>Use Current Location</span>';
    showLocationStatus(err.code===1?'Location permission denied.':'Could not detect location.','error');
  },{enableHighAccuracy:false,timeout:15000,maximumAge:60000});
});

function showLocationScreen(){
  $('storefront').hidden=true;
  $('locationScreen').hidden=false;
  $('cornerThemeBtn').hidden=false;
  document.body.classList.add('location-open');
  $('locationContent').scrollTo(0,0);
  window.scrollTo(0,0);
}
function openStore(){
  state.selectedLocation=state.orderType==='delivery'?`${area.value}, ${city.value}`:`${branch.value}, ${pickupCity.value}`;
  $('selectedPlace').textContent=state.selectedLocation;
  $('locationScreen').hidden=true;
  $('cornerThemeBtn').hidden=true;
  $('storefront').hidden=false;
  document.body.classList.remove('location-open');
  window.scrollTo(0,0);
}
$('continueBtn').addEventListener('click',openStore);
$('changeLocation').addEventListener('click',showLocationScreen);
fill(area,areas.Karachi,'Please select your area');
fill(branch,branches.Karachi,'Please select your branch');

export {fill,updateContinue,renderBranches,showLocationStatus,showLocationScreen,openStore};
