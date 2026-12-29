// assets/svg se har icon load karke page mein lagata hai
const ids=['ic-logo', 'ic-pin', 'ic-bike', 'ic-bag', 'ic-cart', 'ic-search', 'ic-phone', 'ic-menu', 'ic-moon', 'ic-sun', 'ic-msg', 'ic-arrow-r', 'ic-arrow-l', 'ic-arrow-d', 'ic-ext', 'ic-home', 'ic-utensils', 'ic-tag', 'ic-flame', 'ic-gift', 'ic-cash', 'ic-card', 'ic-calc', 'ic-check-circle', 'ic-x', 'art-pizza', 'art-icecream', 'art-bbq', 'art-biryani', 'art-burger', 'art-bucket', 'art-wrap', 'art-corndog', 'art-bowl', 'art-fries', 'art-dessert', 'art-drink'];
export async function loadSprite(){
  const parts=await Promise.all(ids.map(async id=>{
    const t=await (await fetch(`assets/svg/${id}.svg`)).text();
    return t.slice(t.indexOf('<svg')).replace('<svg',`<symbol id="${id}"`).replace('</svg>','</symbol>');
  }));
  document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute;visibility:hidden">${parts.join('')}</svg>`);
}
