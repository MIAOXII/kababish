// ui/toast.js : toast wala feature/data
import {$} from '../core/dom.js';
import {escapeHtml} from '../core/utils.js';

let toastTimer;
function showToast(msg){const t=$('toast');t.innerHTML=`<svg class="ico ico-sm"><use href="#ic-check-circle"></use></svg><span>${escapeHtml(msg)}</span>`;t.hidden=false;t.style.animation='none';void t.offsetWidth;t.style.animation='';clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2000)}

export {showToast};
