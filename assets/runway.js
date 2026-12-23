(()=>{
const products=[
 {id:1,name:'سشوار حرفه‌ای سالنی ۲۲۰۰ وات',cat:'سشوار',price:3850000,img:'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=900',tag:'پرفروش'},
 {id:2,name:'اتو مو سرامیکی حرفه‌ای',cat:'اتو مو',price:2480000,img:'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900',tag:'تخفیف'},
 {id:3,name:'فر کننده مو سایز متوسط',cat:'فر کننده مو',price:3150000,img:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900',tag:'جدید'},
 {id:4,name:'برس حرارتی صاف‌کننده',cat:'برس حرارتی',price:1950000,img:'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=900',tag:'محبوب'},
 {id:5,name:'سشوار برس‌دار چرخشی',cat:'سشوار',price:4250000,img:'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900',tag:''},
 {id:6,name:'اتو مو صفحه پهن',cat:'اتو مو',price:2790000,img:'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=900',tag:'پیشنهاد ویژه'},
 {id:7,name:'فر کننده مخروطی مو',cat:'فر کننده مو',price:2890000,img:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900',tag:''},
 {id:8,name:'برس حرارتی حجم‌دهنده',cat:'برس حرارتی',price:2180000,img:'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=900',tag:''}
];
const $=id=>document.getElementById(id),stage=$('runwayStage'),line=$('runwayLine'),track=$('runwayRailTrack');
if(!stage||!line||!track)return;
const N=products.length,wrap=(v,n)=>((v%n)+n)%n,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const KX=[1.2,.744,.496,.346,.235,.15,.085],KF=[1.14,.89,.777,.704,.651,.616,.59],KH=[1.18,.832,.574,.436,.334,.258,.19],KB=[0,0,1.5,4,8,12,17],KO=[1,1,1,1,.86,.5,0];
const models=[],cards=[];
for(let i=0;i<6;i++){const e=document.createElement('button');e.type='button';e.className='runway-model';e.setAttribute('aria-label','نمایش محصول');e.innerHTML='<img alt=""><span class="model-label"></span>';line.append(e);models.push(e)}
products.forEach((p,i)=>{const e=document.createElement('article');e.className='runway-rail-card';e.innerHTML=`<img src="${p.img}" alt="${p.name}"><div class="runway-rail-info"><small>${p.cat}</small><b>${p.name}</b><span>${p.price.toLocaleString('fa-IR')} تومان</span><button type="button" data-id="${p.id}">افزودن +</button></div>`;track.append(e);cards.push(e)});
let p=0,target=0,last=0,stageW=0,stageH=0,cardH=0,drag=false,startX=0,startTarget=0,moved=0,wheelTimer=0,mouseX=0,mouseY=0,cx=0,cy=0;
function size(){stageW=stage.clientWidth;stageH=stage.clientHeight;cardH=track.clientHeight/3;paint()}
function money(n){return n.toLocaleString('fa-IR')+' تومان'}
function showProduct(product){
 document.getElementById('runwayProductModal')?.remove();
 const modal=document.createElement('div');modal.id='runwayProductModal';modal.className='runway-modal';
 modal.innerHTML=`<div class="runway-modal-panel" role="dialog" aria-modal="true"><button class="runway-modal-close" aria-label="بستن">×</button><img src="${product.img}" alt="${product.name}"><div><small>${product.cat}</small><h2>${product.name}</h2><b>${money(product.price)}</b><p>برای مشاهده و انتخاب این محصول می‌توانید آن را به سبد خرید اضافه کنید.</p><button class="btn primary runway-modal-add" data-id="${product.id}">افزودن به سبد خرید</button></div></div>`;
 document.body.append(modal);
 modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.runway-modal-close'))modal.remove();if(e.target.closest('.runway-modal-add')){document.querySelector(`#productGrid .add-to-cart[data-id="${product.id}"]`)?.click();modal.remove()}});
}
function paint(){
 const base=stageH*1.12,frac=wrap(p,N),whole=Math.floor(p),kStops=a=>a;
 models.forEach((el,i)=>{
  const d=wrap(i-frac,6);let k=clamp(d+1,0,6),a=Math.floor(k),b=Math.min(6,a+1),t=k-a,mix=A=>A[a]+(A[b]-A[a])*t;
  const product=products[wrap(whole+i,N)],img=el.querySelector('img');
  if(el.dataset.pid!==String(product.id)){img.src=product.img;img.alt=product.name;el.querySelector('.model-label').textContent=product.name;el.dataset.pid=product.id}
  const h=mix(KH)*stageH,x=mix(KX)*stageW,y=mix(KF)*stageH-h;
  el.style.width=(h*.47)+'px';el.style.height=h+'px';
  el.style.transform=`translate3d(${x-h*.235}px,${y}px,0)`;
  el.style.filter=`blur(${(mix(KB)/Math.max(.15,h/base)).toFixed(1)}px)`;
  el.style.opacity=mix(KO);el.style.zIndex=100-Math.round(d*10);
  el.onclick=()=>{if(moved<6){let step=wrap(i-frac,6);target=Math.round(target)+Math.round(step);showProduct(products[wrap(whole+i,N)])}};
 });
 cards.forEach((el,i)=>{
  let y=wrap(i*cardH-frac*cardH,cardH*N);if(y>cardH*N-cardH)y-=cardH*N;
  el.style.transform=innerWidth<=820?`translate3d(${y}px,0,0)`:`translate3d(0,${y}px,0)`;
 });
 $('runwayNumber').textContent=String(wrap(Math.round(p),N)+1).padStart(2,'0').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[+d]);
}
function frame(now){const dt=Math.min(50,now-last)||16;last=now;p+= (target-p)*(1-Math.exp(-dt*.0072));if(Math.abs(target-p)<.0004)p=target;paintCursor();requestAnimationFrame(frame)}
function paintCursor(){const ring=$('runwayCursor');if(!ring)return;cx+=(mouseX-cx)*.32;cy+=(mouseY-cy)*.32;ring.style.transform=`translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`}
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();mouseX=e.clientX-r.left;mouseY=e.clientY-r.top;if(drag){const dx=e.clientX-startX;moved=Math.max(moved,Math.abs(dx));target=startTarget+dx/Math.max(150,stageW*.2)}});
stage.addEventListener('pointerdown',e=>{if(e.target.closest('a'))return;drag=true;startX=e.clientX;startTarget=target;moved=0;stage.classList.add('dragging');stage.setPointerCapture(e.pointerId)});
function release(){if(!drag)return;drag=false;stage.classList.remove('dragging');if(moved>=6)target=Math.round(target)}
stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);
stage.addEventListener('wheel',e=>{e.preventDefault();target+=clamp(e.deltaY+e.deltaX,-120,120)/420;clearTimeout(wheelTimer);wheelTimer=setTimeout(()=>target=Math.round(target),150)},{passive:false});
stage.addEventListener('keydown',e=>{if(['ArrowRight','ArrowDown'].includes(e.key)){e.preventDefault();target=Math.round(target)+1}if(['ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();target=Math.round(target)-1}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.getElementById('runwayProductModal')?.remove()});
track.addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(!b)return;document.querySelector(`#productGrid .add-to-cart[data-id="${b.dataset.id}"]`)?.click()});
document.addEventListener('click',e=>{const card=e.target.closest('#productGrid .product-card');if(!card||e.target.closest('.add-to-cart'))return;const id=Number(card.querySelector('.add-to-cart')?.dataset.id);const product=products.find(x=>x.id===id);if(product)showProduct(product)});
window.addEventListener('resize',size);
size();requestAnimationFrame(frame);
})();