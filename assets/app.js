```javascript
// هامونی بیوتی | فهرست محصولات و سبد خرید
// قیمت هر محصول را فقط در همین فایل، داخل price وارد کن.
// نمونه: price: 1250000 یعنی یک میلیون و دویست و پنجاه هزار تومان.

const brands = [
  ["وال","Wahl"],["کنگ تنک","Kong Tang"],["فیلیپس","Philips"],
  ["رمینگتون","Remington"],["وی جی آر","VGR"],["کیمی","Kemei"],
  ["جیمی","Gemei"],["براون","Braun"],["بابلیس","BaByliss"],
  ["پرومکس","Promax"],["انزو","Enzo"],["پاناسونیک","Panasonic"],
  ["دی ای بی","DIB"],["موزر","Moser"]
];

const categories = [
  {id:"hair-dryer",name:"سشوار",desc:"سشوارهای خانگی و حرفه‌ای",image:"https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=900&q=85",kind:"general"},
  {id:"straightener",name:"اتو مو",desc:"اتو مو و صاف‌کننده‌های حرفه‌ای",image:"https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=85",kind:"general"},
  {id:"curler",name:"فرکننده و کرلی مو",desc:"فرکننده، بابلیس و ابزار حالت‌دهی",image:"https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=85",kind:"general"},
  {id:"hot-brush",name:"برس حرارتی و حالت‌دهنده",desc:"برس‌های برقی و ابزار حالت‌دهنده",image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",kind:"general"},
  {id:"volume",name:"ماشین اصلاح و حجم‌زن",desc:"مدل‌های حجم‌زن و ماشین اصلاح",image:"https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85",kind:"volume"},
  {id:"line",name:"خط‌زن و صفرزن",desc:"خط‌زن‌های دقیق و حرفه‌ای",image:"https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85",kind:"line"},
  {id:"shaver",name:"شیور و ریش‌تراش",desc:"ابزار اصلاح و مرتب‌سازی",image:"https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=900&q=85",kind:"general"},
  {id:"salon",name:"تجهیزات آرایشگاهی",desc:"ابزار و لوازم موردنیاز سالن",image:"https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=85",kind:"general"},
  {id:"sheglam",name:"ابزار آرایشی SHEGLAM",desc:"ابزارهای زیبایی و آرایش",image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",kind:"general"},
  {id:"sets",name:"ست‌های ماشین اصلاح",desc:"ست‌های دوتایی و چندتکه",image:"https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85",kind:"sets"}
];

const products = [];

function add(brand, category, models, prefix="ماشین اصلاح") {
  models.forEach(model => products.push({
    id:`${brand}-${category}-${model}`.replace(/\s/g,"-"),
    brand,
    category,
    model,
    name:`${prefix} ${model}`,
    price:0 // قیمت را اینجا به تومان وارد کن.
  }));
}

// محصولات حجم‌زن
add("وی جی آر","حجم‌زن",[
  "026","199","119","001 بلو","001 معمولی","880C","270","285",
  "006","005","140","166","656","003","678","177","692"
],"ماشین اصلاح حجم‌زن");

add("کیمی","حجم‌زن",[
  "1798","1670","1858A"
],"ماشین اصلاح حجم‌زن");

// ست ماشین اصلاح
add("کیمی","ست ماشین اصلاح",[
  "8529"
],"ست ماشین اصلاح");

// محصولات خط‌زن کیمی
add("کیمی","خط‌زن",[
  "5017","5027A","2299 پایه‌دار","2299","1949","1745","291",
  "1730","2269","2293","138","889C","640C","640S2","640S3",
  "197 و 995","196 و 996","134","879C","287","656"
],"ماشین اصلاح خط‌زن");

// محصولات خط‌زن VGR
add("وی جی آر","خط‌زن",[
  "920","906","931","908","901","922","990","941","989","071",
  "290","965","919","981","955","168","070","030","106","085",
  "228","188","933","937","947","912","972","992","886T","880T","640"
],"ماشین اصلاح خط‌زن");

// ابزارهای عمومی
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);

let activeCategory = params.get("category") || "";
let cart = loadCart();

const categoryGrid = $("categoryGrid");
const catalog = $("products");
const search = $("searchInput");
const brandFilter = $("brandFilter");
const sortFilter = $("sortFilter");

const toman = n =>
  `${Number(n || 0).toLocaleString("fa-IR")} تومان`;

// یکسان‌سازی حروف و اعداد برای جستجو
function normalizeSearch(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[يى]/g,"ی")
    .replace(/ك/g,"ک")
    .replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/\s+/g," ")
    .trim();
}

// سبد خرید
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("hamooniCart") || "[]");
  } catch(e) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("hamooniCart",JSON.stringify(cart));
  updateCartUI();
}

// محصولات هر دسته
function categoryProducts(category) {
  if (category.kind === "volume")
    return products.filter(p => p.category === "حجم‌زن");

  if (category.kind === "line")
    return products.filter(p => p.category === "خط‌زن");

  if (category.kind === "sets")
    return products.filter(p => p.category === "ست ماشین اصلاح");

  return [];
}

// نمایش دسته‌بندی‌ها
function showCategories() {
  activeCategory = "";
  history.pushState({}, "", location.pathname);

  $("pageTitle").textContent = "دسته‌بندی محصولات";
  $("pageSubtitle").textContent =
    "برای دیدن محصولات هر گروه، روی تصویر آن بزن.";

  $("backHome").hidden = true;
  catalog.hidden = true;
  categoryGrid.hidden = false;
  categoryGrid.innerHTML = "";

  categories.forEach(cat => {
    const a = document.createElement("a");
    a.className = "category-card";
    a.href = `?category=${encodeURIComponent(cat.id)}#products`;

    a.innerHTML = `
      <div class="category-photo">
        <img src="${cat.image}" alt="${cat.name}" loading="lazy">
        <span class="category-arrow">←</span>
      </div>
      <div class="category-card-copy">
        <h3>${cat.name}</h3>
        <p>${cat.desc}</p>
        <span>مشاهده محصولات</span>
      </div>
    `;

    a.addEventListener("click",e => {
      e.preventDefault();
      openCategory(cat.id,true);
    });

    categoryGrid.appendChild(a);
  });
}

// ورود به دسته‌بندی
function openCategory(id,updateUrl=false) {
  const cat = categories.find(c => c.id === id);

  if (!cat) return showCategories();

  activeCategory = id;

  if (updateUrl) {
    history.pushState(
      {},
      "",
      `?category=${encodeURIComponent(id)}#products`
    );
  }

  $("pageTitle").textContent = cat.name;
  $("pageSubtitle").textContent = cat.desc;

  $("backHome").hidden = false;
  categoryGrid.hidden = true;
  catalog.hidden = false;

  search.value = "";
  brandFilter.value = "";
  sortFilter.value = "default";

  fillBrandFilter(categoryProducts(cat));
  renderProducts(categoryProducts(cat));

  $("categories").scrollIntoView({
    behavior:"smooth",
    block:"start"
  });
}

// ورود به صفحه نتایج جستجو
function showSearchResults() {
  categoryGrid.hidden = true;
  catalog.hidden = false;
  $("backHome").hidden = false;

  $("pageTitle").textContent = "جستجوی محصولات";
  $("pageSubtitle").textContent =
    "محصول موردنظرت را با نام، برند یا مدل پیدا کن.";

  $("catalogTitle").textContent = "نتایج جستجو";
  $("catalogSubtitle").textContent =
    "جستجو در تمام محصولات هامونی بیوتی";

  fillBrandFilter(products);
  renderProducts(products);
}

// فهرست برندها
function fillBrandFilter(list) {
  brandFilter.innerHTML =
    '<option value="">همه برندها</option>';

  const present = [...new Set(list.map(p => p.brand))];

  brands
    .filter(([fa]) => present.includes(fa))
    .forEach(([fa]) => {
      brandFilter.add(new Option(fa,fa));
    });

  const chips = $("brandChips");
  chips.innerHTML = "";

  brands
    .filter(([fa]) => present.includes(fa))
    .forEach(([fa]) => {
      const b = document.createElement("button");
      b.className = "chip";
      b.type = "button";
      b.textContent = fa;

      b.addEventListener("click",() => {
        brandFilter.value =
          brandFilter.value === fa ? "" : fa;

        renderProducts(
          search.value.trim()
            ? products
            : getCurrentProducts()
        );
      });

      chips.appendChild(b);
    });

  $("brands").hidden = present.length === 0;
}

function getCurrentProducts() {
  const cat = categories.find(c => c.id === activeCategory);
  return cat ? categoryProducts(cat) : products;
}

// نمایش محصولات
function renderProducts(baseList) {
  const q = normalizeSearch(search.value);

  // اگر جستجو انجام شده باشد، همه محصولات بررسی می‌شوند.
  const source = q ? products : baseList;

  let list = source.filter(p => {
    const brandEnglish =
      brands.find(b => b[0] === p.brand)?.[1] || "";

    const searchable = normalizeSearch(
      `${p.name} ${p.brand} ${brandEnglish} ${p.model} ${p.category}`
    );

    return (
      (!q || searchable.includes(q)) &&
      (!brandFilter.value || p.brand === brandFilter.value)
    );
  });

  if (sortFilter.value === "name") {
    list.sort((a,b) =>
      a.name.localeCompare(b.name,"fa")
    );
  }

  if (sortFilter.value === "brand") {
    list.sort((a,b) =>
      a.brand.localeCompare(b.brand,"fa")
    );
  }

  $("resultCount").textContent =
    `${list.length.toLocaleString("fa-IR")} محصول`;

  if (q) {
    $("catalogTitle").textContent = "نتایج جستجو";
    $("catalogSubtitle").textContent =
      "نتایج جستجو در تمام دسته‌بندی‌ها";
  } else {
    const cat = categories.find(c => c.id === activeCategory);

    if (cat) {
      $("catalogTitle").textContent = `محصولات ${cat.name}`;
      $("catalogSubtitle").textContent = cat.desc;
    }
  }

  [...$("brandChips").children].forEach(el => {
    el.classList.toggle(
      "active",
      el.textContent === brandFilter.value
    );
  });

  const grid = $("productGrid");
  grid.innerHTML = "";

  list.forEach(p => {
    const card = document.createElement("article");
    card.className = "product-card";

    const visual = document.createElement("div");
    visual.className = "product-visual";

    visual.innerHTML = `
      <div class="tool-shape" aria-hidden="true"></div>
      <span class="model-mark">${p.brand.toUpperCase()}</span>
    `;

    const info = document.createElement("div");
    info.className = "product-info";

    const brand = document.createElement("div");
    brand.className = "product-brand";
    brand.textContent = p.brand;

    const title = document.createElement("h3");
    title.textContent = p.name;

    const meta = document.createElement("div");
    meta.className = "product-meta";

    const categoryText = document.createElement("span");
    categoryText.textContent = p.category;

    const modelText = document.createElement("span");
    modelText.textContent = `مدل ${p.model}`;

    meta.append(categoryText,modelText);

    const price = document.createElement("div");
    price.className = "product-price";
    price.textContent =
      p.price > 0
        ? toman(p.price)
        : "قیمت به‌زودی اعلام می‌شود";

    const addBtn = document.createElement("button");
    addBtn.className = "add-cart-btn";
    addBtn.type = "button";
    addBtn.dataset.productId = p.id;
    addBtn.textContent = "افزودن به سبد خرید";

    info.append(brand,title,meta,price,addBtn);
    card.append(visual,info);
    grid.appendChild(card);
  });

  $("emptyState").hidden = list.length !== 0;
}

// افزودن به سبد خرید
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  const found = cart.find(x => x.id === id);

  if (found) {
    found.qty += 1;
  } else {
    cart.push({id,qty:1});
  }

  saveCart();

  const btn = document.querySelector(
    `[data-product-id="${CSS.escape(id)}"]`
  );

  if (btn) {
    const old = btn.textContent;
    btn.textContent = "اضافه شد ✓";

    setTimeout(() => {
      btn.textContent = old;
    },900);
  }
}

// تغییر تعداد
function changeQty(id,delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    cart = cart.filter(x => x.id !== id);
  }

  saveCart();
}

// حذف محصول از سبد
function removeCartItem(id) {
  cart = cart.filter(x => x.id !== id);
  saveCart();
}

// بروزرسانی سبد خرید
function updateCartUI() {
  const count = cart.reduce((n,x) => n + x.qty,0);

  $("cartCount").textContent =
    count.toLocaleString("fa-IR");

  const wrap = $("cartItems");
  wrap.innerHTML = "";

  if (!cart.length) {
    wrap.innerHTML =
      '<p class="cart-empty">سبد خریدت هنوز خالیه.</p>';

    $("cartTotal").textContent = toman(0);
    $("checkoutBtn").disabled = true;
    $("cartNote").textContent =
      "برای شروع، یک محصول به سبد خرید اضافه کن.";

    return;
  }

  let total = 0;
  let hasUnpriced = false;

  cart.forEach(item => {
    const p = products.find(x => x.id === item.id);
    if (!p) return;

    const price = Number(p.price) || 0;

    total += price * item.qty;

    if (!price) hasUnpriced = true;

    const row = document.createElement("div");
    row.className = "cart-item";

    const details = document.createElement("div");
    details.className = "cart-item-details";

    const name = document.createElement("strong");
    name.textContent = p.name;

    const sub = document.createElement("small");
    sub.textContent = `${p.brand} · مدل ${p.model}`;

    const line = document.createElement("span");
    line.className = "cart-line-price";
    line.textContent = price
      ? toman(price * item.qty)
      : "قیمت مشخص نشده";

    details.append(name,sub,line);

    const controls = document.createElement("div");
    controls.className = "qty-controls";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label","کم کردن تعداد");
    minus.addEventListener("click",() =>
      changeQty(item.id,-1)
    );

    const qty = document.createElement("span");
    qty.textContent = item.qty.toLocaleString("fa-IR");

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label","زیاد کردن تعداد");
    plus.addEventListener("click",() =>
      changeQty(item.id,1)
    );

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-item";
    remove.textContent = "حذف";
    remove.addEventListener("click",() =>
      removeCartItem(item.id)
    );

    controls.append(minus,qty,plus,remove);
    row.append(details,controls);
    wrap.appendChild(row);
  });

  $("cartTotal").textContent = toman(total);

  $("checkoutBtn").disabled = hasUnpriced;

  $("cartNote").textContent = hasUnpriced
    ? "برای ثبت سفارش، قیمت محصولات را در کد assets/app.js وارد کن."
    : "جمع مبلغ بر اساس قیمت‌هایی است که در کد محصولات ثبت کرده‌ای.";
}

// باز کردن سبد خرید
function openCart() {
  $("cartDrawer").hidden = false;
  $("cartOverlay").hidden = false;

  $("cartDrawer").setAttribute("aria-hidden","false");
  document.body.classList.add("cart-open");
}

// بستن سبد خرید
function closeCart() {
  $("cartDrawer").hidden = true;
  $("cartOverlay").hidden = true;

  $("cartDrawer").setAttribute("aria-hidden","true");
  document.body.classList.remove("cart-open");
}

// دکمه بازگشت به دسته‌بندی‌ها
$("backHome").addEventListener("click",e => {
  e.preventDefault();

  if (search.value.trim()) {
    search.value = "";
    brandFilter.value = "";
  }

  showCategories();

  $("categories").scrollIntoView({
    behavior:"smooth"
  });
});

// جستجوی سراسری
search.addEventListener("input",() => {
  if (search.value.trim()) {
    showSearchResults();
  } else {
    const cat = categories.find(c => c.id === activeCategory);

    if (cat) {
      fillBrandFilter(categoryProducts(cat));
      renderProducts(categoryProducts(cat));
    } else {
      showCategories();
    }
  }
});

// فیلتر برند و مرتب‌سازی
[brandFilter,sortFilter].forEach(el => {
  el.addEventListener("change",() => {
    renderProducts(
      search.value.trim()
        ? products
        : getCurrentProducts()
    );
  });
});

// دکمه افزودن به سبد خرید
$("productGrid").addEventListener("click",e => {
  const btn = e.target.closest(".add-cart-btn");

  if (btn) {
    addToCart(btn.dataset.productId);
  }
});

// کنترل سبد خرید
$("openCart").addEventListener("click",openCart);
$("closeCart").addEventListener("click",closeCart);
$("cartOverlay").addEventListener("click",closeCart);

document.addEventListener("keydown",e => {
  if (e.key === "Escape") closeCart();
});

// پرداخت
$("checkoutBtn").addEventListener("click",() => {
  if (!cart.length) return;

  alert(
    "سبد خریدت آماده است. برای پرداخت آنلاین، باید درگاه پرداخت فروشگاه به سایت متصل شود."
  );
});

// دکمه‌های عقب و جلو مرورگر
window.addEventListener("popstate",() => {
  const id = new URLSearchParams(location.search).get("category");

  if (id) {
    openCategory(id,false);
  } else {
    showCategories();
  }
});

// شروع سایت
updateCartUI();

if (activeCategory) {
  openCategory(activeCategory,false);
} else {
  showCategories();
}
```
