// data/options.js : options wala feature/data

function getItemOptions(product){
  const cat=product.cat;
  if(cat==='BBQ')return{sizes:[{id:'regular',label:'Standard Portion',delta:0},{id:'spicy',label:'Extra Masala & Chilli',delta:60},{id:'platter',label:'Family Platter Upgrade',delta:420}],addons:[{id:'garlic-naan',label:'Garlic Naan (2 pcs)',delta:180},{id:'mint-raita',label:'Extra Mint Raita & Salad',delta:110},{id:'cold-drink',label:'Chilled Soft Drink (345ml)',delta:140}]};
  if(cat==='Pizza')return{sizes:[{id:'medium',label:'Medium (10")',delta:0},{id:'large',label:'Large (13")',delta:450},{id:'stuffed',label:'Stuffed Crust Upgrade',delta:280}],addons:[{id:'extra-cheese',label:'Extra Mozzarella Layer',delta:240},{id:'jalapenos',label:'Jalapeños & Olives',delta:120},{id:'garlic-dip',label:'Herb Garlic Dip',delta:90}]};
  if(cat==='Ice Cream'||cat==='Desserts'||cat==='Drinks')return{sizes:[{id:'regular',label:'Standard Serving',delta:0},{id:'large',label:'Large / Double Scoop',delta:180}],addons:[{id:'fudge',label:'Warm Chocolate Fudge',delta:110},{id:'nuts',label:'Roasted Nuts & Sprinkles',delta:90},{id:'whipped',label:'Extra Whipped Cream',delta:80}]};
  return{sizes:[{id:'regular',label:'Regular Meal',delta:0},{id:'spicy',label:'Extra Spicy / Hot Sauce',delta:50},{id:'combo',label:'Make It a Combo (Fries + Drink)',delta:320}],addons:[{id:'cheese-slice',label:'Extra Cheese Slice',delta:120},{id:'dip',label:'Signature Garlic Mayo Dip',delta:90},{id:'fries',label:'Side Fries',delta:220}]};
}

export {getItemOptions};
