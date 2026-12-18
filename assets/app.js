$(function(){
 const products = [
  {id:1,name:'سشوار حرفه‌ای سالنی ۲۲۰۰ وات',cat:'سشوار',price:3850000,img:'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=900',tag:'پرفروش'},
  {id:2,name:'اتو مو سرامیکی حرفه‌ای',cat:'اتو مو',price:2480000,img:'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900',tag:'تخفیف'},
  {id:3,name:'فر کننده مو سایز متوسط',cat:'فر کننده مو',price:3150000,img:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900',tag:'جدید'},
  {id:4,name:'برس حرارتی صاف‌کننده',cat:'برس حرارتی',price:1950000,img:'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=900',tag:'محبوب'},
  {id:5,name:'سشوار برس‌دار چرخشی',cat:'سشوار',price:4250000,img:'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900',tag:''},
  {id:6,name:'اتو مو صفحه پهن',cat:'اتو مو',price:2790000,img:'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=900',tag:'پیشنهاد ویژه'},
  {id:7,name:'فر کننده مخروطی مو',cat:'فر کننده مو',price:2890000,img:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900',tag:''},
  {id:8,name:'برس حرارتی حجم‌دهنده',cat:'برس حرارتی',price:2180000,img:'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=900',tag:''},

{
 id:9,
 name:'خط زن وی جی آر مدل 906',
 cat:'ماشین اصلاح',
 price:6700000,
 img:'assets/Annotation 2026-12-18 172906.png',
 images:[
  'assets/Annotation 2026-12-18 172906.png',
  'assets/Annotation 2026-12-18 173007.png',
  'assets/Annotation 2026-12-18 173042.png',
  'assets/Annotation 2026-12-18 173103.png',
  'assets/Annotation 2026-12-18 173120.png',
  'assets/Annotation 2026-12-18 173151.png'
 ],
 tag:'جدید'
},

 ];
 let cart=JSON.parse(localStorage.getItem('hb_cart')||'{}'), category='همه';
 const money=n=>Number(n).toLocaleString('fa-IR')+' تومان';
 function save(){localStorage.setItem('hb_cart',JSON.stringify(cart));renderCart();$('#cartCount').text(Object.values(cart).reduce((a,b)=>a+Number(b),0))}
 function renderProducts(){
  const term=($('#searchInput').val()||'').toLowerCase(), sort=$('#sortSelect').val(), max=Number($('#maxPrice').val()||0), cats=$('.side-category:checked').map(function(){return this.value}).get();

  let list=products.filter(p=>(category==='همه'||p.cat===category)&&(!cats.length||cats.includes(p.cat))&&(!max||p.price<=max)&&p.name.toLowerCase().includes(term));

  if(sort==='low')list.sort((a,b)=>a.price-b.price);
  if(sort==='high')list.sort((a,b)=>b.price-a.price);

  $('#productGrid').html(list.map(p=>`<article class="product-card product-open" data-id="${p.id}">
    <div class="product-image">
      <img loading="lazy" src="${p.img}" alt="${p.name}">
      ${p.tag?`<span class="tag">${p.tag}</span>`:''}
    </div>
    <div class="product-info">
      <small>${p.cat}</small>
      <h3>${p.name}</h3>
      <div class="price-row"><b>${money(p.price)}</b></div>
      <button class="add-btn add-to-cart" data-id="${p.id}">افزودن به سبد <span>＋</span></button>
    </div>
  </article>`).join(''));

  $('#emptyState').prop('hidden',list.length>0);
}
 function renderCart(){
  const entries=Object.entries(cart).filter(([id,q])=>q>0);let total=0;
  if(!entries.length){$('#cartItems').html('<p class="empty-cart">سبد خریدت هنوز خالیه.</p>');}
  else $('#cartItems').html(entries.map(([id,q])=>{const p=products.find(x=>x.id==id);if(!p)return '';total+=p.price*q;return `<div class="cart-row"><img src="${p.img}" alt=""><div class="details"><b>${p.name}</b><br>${money(p.price)}<br><label>تعداد <input class="qty-input" type="number" min="1" max="20" value="${q}" data-id="${id}"></label></div><button class="remove-item" data-id="${id}">حذف</button></div>`}).join(''));
  $('#cartTotal').text(money(total));$('#cartCount').text(entries.reduce((a,[,q])=>a+Number(q),0));
 }
 $('.menu-toggle').on('click',()=>$('.nav').toggleClass('open'));$('.nav a').on('click',()=>$('.nav').removeClass('open'));
 $(document).on('click','.add-to-cart',function(){const id=$(this).data('id');cart[id]=Math.min(20,(cart[id]||0)+1);save();$('#cartDrawer').addClass('open')});
 $('#openCart').on('click',()=>$('#cartDrawer').addClass('open'));$('.cart-close,#continueShopping').on('click',()=>$('#cartDrawer').removeClass('open'));
 $('#cartDrawer').on('click',function(e){if(e.target===this)$(this).removeClass('open')});
 $(document).on('change','.qty-input',function(){const id=$(this).data('id');cart[id]=Math.max(1,Math.min(20,Number(this.value)||1));save()});
 $(document).on('click','.remove-item',function(){delete cart[$(this).data('id')];save()});
 $('.filter-btn').on('click',function(){category=$(this).data('category');$('.filter-btn').removeClass('active');$(this).addClass('active');renderProducts()});
 $('[data-jump]').on('click',function(){category=$(this).data('jump');renderProducts()});
 $('#searchInput,#maxPrice').on('input',renderProducts);$('#sortSelect,.side-category').on('change',renderProducts);
 $('#resetFilters').on('click',function(){$('.side-category').prop('checked',false);$('#maxPrice,#searchInput').val('');$('#sortSelect').val('default');category='همه';$('.filter-btn').removeClass('active').first().addClass('active');renderProducts()});
 $('#checkoutForm').on('submit',function(e){e.preventDefault();if(!Object.keys(cart).length){alert('سبد خرید خالی است.');return;}$('#checkoutSuccess').show().text('اطلاعات وارد شد؛ این نسخه نمایشی است و سفارش به فروشنده ارسال نشده است. برای ثبت واقعی سفارش باید سایت به بک‌اند یا سرویس سفارش متصل شود.');});
 $(document).on('click','.product-open',function(e){
  if($(e.target).closest('.add-to-cart').length) return;

  const id=$(this).data('id');
  const p=products.find(x=>x.id==id);
  if(!p) return;

  const photos=p.images||[p.img];

  $('#productGallery').remove();

  $('body').append(`
    <div id="productGallery" style="position:fixed;inset:0;background:#0009;z-index:9999;display:flex;align-items:center;justify-content:center;padding:15px">
      <div style="background:white;border-radius:18px;padding:20px;max-width:500px;width:100%;text-align:center">
        <button id="closeGallery" style="float:left;border:0;background:#f5e8ed;padding:8px 14px;border-radius:10px">بستن ×</button>
        <h3>${p.name}</h3>
        <img id="bigProductImage" src="${photos[0]}" style="width:100%;height:280px;object-fit:contain">
        <p><b>${money(p.price)}</b></p>
        <div style="display:flex;gap:8px;overflow-x:auto">
          ${photos.map((src,i)=>`<img class="gallery-thumb" data-src="${src}" src="${src}" style="width:65px;height:65px;object-fit:cover;border:1px solid #ddd;border-radius:8px;cursor:pointer">`).join('')}
        </div>
      </div>
    </div>
  `);
});

$(document).on('click','#closeGallery',function(){
  $('#productGallery').remove();
});

$(document).on('click','#productGallery',function(e){
  if(e.target===this) $(this).remove();
});

$(document).on('click','.gallery-thumb',function(){
  $('#bigProductImage').attr('src',$(this).data('src'));
});
 save();renderProducts();
 


});
