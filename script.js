const products = [
  {name:'Guante estéril chico',presentation:'50 piezas',price:null,category:'Consumibles'},
  {name:'Guante estéril mediano',presentation:'50 piezas',price:null,category:'Consumibles'},
  {name:'Guante estéril grande',presentation:'50 piezas',price:null,category:'Consumibles'},
  {name:'Guante de nitrilo',presentation:'Caja con 50 pares',price:190,category:'Consumibles'},
  ...['20 × 32','20 × 38','25 × 16','22 × 32','23 × 25 mm','18 × 38 mm'].map(size=>({name:`Aguja ${size}`,presentation:'Caja con 100 piezas',price:120,category:'Consumibles'})),
  {name:'Gasa estéril 10 × 10',presentation:'100 piezas',price:130,category:'Curación y Primeros Auxilios'},
  {name:'Gasa estéril 6 × 7.5',presentation:'100 piezas',price:110,category:'Curación y Primeros Auxilios'},
  {name:'Gasa no estéril 10 × 10',presentation:'200 piezas',price:160,category:'Curación y Primeros Auxilios'},
  {name:'Gasa no estéril 10 × 10 con trama',presentation:'200 piezas',price:190,category:'Curación y Primeros Auxilios'},
  {name:'Gasa no estéril 6 × 7.5',presentation:'200 piezas',price:110,category:'Curación y Primeros Auxilios'},
  {name:'Alcohol',presentation:'1 litro',price:60,category:'Curación y Primeros Auxilios'},
  {name:'Agua oxigenada',presentation:'1 litro',price:80,category:'Curación y Primeros Auxilios'},
  ...[['5 cm',10],['10 cm',25],['15 cm',30],['30 cm',35]].map(([size,price])=>({name:`Venda elástica ${size}`,presentation:'Pieza',price,category:'Rehabilitación'})),
  {name:'Termómetro digital',presentation:'Pieza',price:70,category:'Diagnóstico'},
  {name:'Estetoscopio Med Star',presentation:'Pieza',price:420,category:'Equipamiento Médico'},
  {name:'Estetoscopio infantil',presentation:'Pieza',price:595,category:'Equipamiento Médico'},
  ...['10','11','12','15','20','21','22','23','24'].map(size=>({name:`Hoja para bisturí No. ${size}`,presentation:'Caja con 100 piezas',price:350,category:'Consumibles'})),
  ...[['1.25 cm',15],['2.5 cm',40],['5 cm',60],['7.5 cm',90]].map(([size,price])=>({name:`Micropore ${size}`,presentation:'Pieza',price,category:'Curación y Primeros Auxilios'})),
  {name:'Cubrebocas tricapa',presentation:'Pieza',price:3,category:'Consumibles'}
];
const grid=document.querySelector('#product-grid');
const search=document.querySelector('#product-search');
const filter=document.querySelector('#category-filter');
const count=document.querySelector('#results-count');
const empty=document.querySelector('#empty-state');
const phone='527222198064';
function formatPrice(value){return new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0}).format(value)}
function imageFor(product){
  const name=product.name.toLocaleLowerCase('es-MX');
  if(name.includes('guante')) return 'gloves';
  if(name.includes('aguja')) return 'needle';
  if(name.includes('gasa')) return 'gauze';
  if(name.includes('alcohol')||name.includes('agua oxigenada')) return 'bottle';
  if(name.includes('venda')) return 'bandage';
  if(name.includes('termómetro')) return 'thermometer';
  if(name.includes('estetoscopio')) return 'stethoscope';
  if(name.includes('bisturí')) return 'scalpel';
  if(name.includes('micropore')) return 'tape';
  return 'mask';
}
function render(){
  const query=search.value.trim().toLocaleLowerCase('es-MX');
  const category=filter.value;
  const filtered=products.filter(p=>(!category||p.category===category)&&(!query||`${p.name} ${p.presentation} ${p.category}`.toLocaleLowerCase('es-MX').includes(query)));
  count.textContent=`${filtered.length} ${filtered.length===1?'producto':'productos'}`;
  empty.hidden=filtered.length!==0;
  grid.innerHTML=filtered.map(p=>{
    const price=p.price===null?'Precio por consultar':formatPrice(p.price);
    const message=encodeURIComponent(`Hola, quiero cotizar ${p.name} (${p.presentation}).`);
    return `<article class="product-card"><img class="product-image" src="assets/products/${imageFor(p)}.svg" alt="Imagen demo: ${p.name}" loading="lazy"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p class="product-presentation">${p.presentation}</p><div class="product-card-bottom"><strong class="product-price ${p.price===null?'pending':''}">${price}</strong><a class="quote-link" href="https://wa.me/${phone}?text=${message}" target="_blank" rel="noopener">Cotizar ↗</a></div></article>`;
  }).join('');
}
search.addEventListener('input',render);
filter.addEventListener('change',render);
document.querySelectorAll('[data-category-link]').forEach(link=>link.addEventListener('click',()=>{filter.value=link.dataset.categoryLink;render()}));
const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
render();
