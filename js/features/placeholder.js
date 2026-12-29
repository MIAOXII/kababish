// features/placeholder.js : placeholder wala feature/data
import {$} from '../core/dom.js';
import {searchInput} from './search.js';

const searchTerms=['Chicken Biryani','Zinger Burger','Korean Corn Dog','Malai Boti','Alfredo Pasta','Molten Lava Cake','Loaded Fries','Cold Coffee'];
let termIdx=0,charIdx=0,isDeleting=false;
function typePlaceholder(){
  const input=$('searchInput'); if(!input)return;
  const word=searchTerms[termIdx];
  if(!isDeleting){input.placeholder='Search for '+word.slice(0,charIdx+1)+'|';charIdx++;if(charIdx===word.length){isDeleting=true;setTimeout(typePlaceholder,1400);return}setTimeout(typePlaceholder,90)}
  else{input.placeholder='Search for '+word.slice(0,charIdx-1)+'|';charIdx--;if(charIdx===0){isDeleting=false;termIdx=(termIdx+1)%searchTerms.length;setTimeout(typePlaceholder,350);return}setTimeout(typePlaceholder,50)}
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)typePlaceholder();

export {typePlaceholder,searchTerms,termIdx,charIdx,isDeleting};
