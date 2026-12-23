const brands = [
  ["وال","Wahl"],["کنگ تنک","Kong Tang"],["فیلیپس","Philips"],["رمینگتون","Remington"],
  ["وی جی آر","VGR"],["کیمی","Kemei"],["جیمی","Gemei"],["براون","Braun"],
  ["بابلیس","BaByliss"],["پرومکس","Promax"],["انزو","Enzo"],["پاناسونیک","Panasonic"],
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
  models.forEach(model => products.push({id:`${brand}-${category}-${model}`.replace(/\s/g,"-"),brand,category,model,name:`${prefix} ${model}`,price:""}));
}
add("وی جی آر","حجم‌زن",["026","199","119","001 بلو","001 معمولی","880C","270","285","006","005","140","166","656","003","678","177","692"],"ماشین اصلاح حجم‌زن");
add("کیمی","حجم‌زن",["1798","1670","1858A"],"ماشین اصلاح حجم‌زن");
add("کیمی","ست ماشین اصلاح",["8529"],"ست ماشین اصلاح");
add("کیمی","خط‌زن",["5017","5027A","2299 پایه‌دار","2299","1949","1745","291","1730","2269","2293","138","889C","640C","640S2","640S3","197 و 995","196 و 996","134","879C","287","656"],"ماشین اصلاح خط‌زن");
add("وی جی آر","خط‌زن",["920","906","931","908","901","922","990","941","989","071","290","965","919","981","955","168","070","030","106","085","228","188","933","937","947","912","972","992","886T","880T","640"],"ماشین اصلاح خط‌زن");

const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
let activeCategory = params.get("category") || "";
const savedPrices = JSON.parse(localStorage.getItem("hamooniPrices") || "{}");
const categoryGrid = $("categoryGrid"), catalog = $("products"), search = $("searchInput"), brandFilter = $("brandFilter"), sortFilter = $("sortFilter");

function categoryProducts(category) {
  if (category.kind === "volume") return products.filter(p => p.category === "حجم‌زن");
  if (category.kind === "line") return products.filter(p => p.category === "خط‌زن");
  if (category.kind === "sets") return products.filter(p => p.category === "ست ماشین اصلاح");
  return [];
}

function showCategories() {
  activeCategory = "";
  history.pushState({}, "", location.pathname);
  $("pageTitle").textContent = "دسته‌بندی محصولات";
  $("pageSubtitle").textContent = "برای دیدن محصولات هر گروه، روی تصویر آن بزن.";
  $("backHome").hidden = true;
  catalog.hidden = true;
  categoryGrid.hidden = false;
  categoryGrid.innerHTML = "";
  categories.forEach(cat => {
    const a = document.createElement("a");
    a.className = "category-card";
    a.href = `?category=${encodeURIComponent(cat.id)}#products`;
    a.innerHTML = `<div class="category-photo"><img src="${cat.image}" alt="${cat.name}" loading="lazy"><span class="category-arrow">←</span></div><div class="category-card-copy"><h3>${cat.name}</h3><p>${cat.desc}</p><span>مشاهده محصولات</span></div>`;
    a.addEventListener("click", e => { e.preventDefault(); openCategory(cat.id, true); });
    categoryGrid.appendChild(a);
  });
}

function openCategory(id, updateUrl=false) {
  const cat = categories.find(c => c.id === id);
  if (!cat) return showCategories();
  activeCategory = id;
  if (updateUrl) history.pushState({}, "", `?category=${encodeURIComponent(id)}#products`);
  $("pageTitle").textContent = cat.name;
  $("pageSubtitle").textContent = cat.desc;
  $("backHome").hidden = false;
  categoryGrid.hidden = true;
  catalog.hidden = false;
  $("catalogTitle").textContent = `محصولات ${cat.name}`;
  const list = categoryProducts(cat);
  $("catalogSubtitle").textContent = list.length ? "برند یا مدل را جست‌وجو کن و قیمت را وارد کن." : "فهرست محصولات این دسته در حال تکمیل است.";
  search.value = ""; brandFilter.value = ""; sortFilter.value = "default";
  fillBrandFilter(list);
  renderProducts(list);
  document.getElementById("categories").scrollIntoView({behavior:"smooth",block:"start"});
}

function fillBrandFilter(list) {
  brandFilter.innerHTML = '<option value="">همه برندها</option>';
  const present = [...new Set(list.map(p=>p.brand))];
  brands.filter(([fa])=>present.includes(fa)).forEach(([fa])=>brandFilter.add(new Option(fa,fa)));
  const chips = $("brandChips"); chips.innerHTML = "";
  brands.filter(([fa])=>present.includes(fa)).forEach(([fa])=>{
    const b=document.createElement("button"); b.className="chip"; b.type="button"; b.textContent=fa;
    b.addEventListener("click",()=>{brandFilter.value=brandFilter.value===fa?"":fa;renderProducts(list);}); chips.appendChild(b);
  });
  $("brands").hidden = present.length === 0;
}

function renderProducts(baseList) {
  const q = search.value.trim().toLocaleLowerCase("fa");
  let list = baseList.filter(p => (!q || `${p.name} ${p.brand} ${p.model} ${p.category}`.toLocaleLowerCase("fa").includes(q)) && (!brandFilter.value || p.brand===brandFilter.value));
  if(sortFilter.value==="name") list.sort((a,b)=>a.name.localeCompare(b.name,"fa"));
  if(sortFilter.value==="brand") list.sort((a,b)=>a.brand.localeCompare(b.brand,"fa"));
  $("resultCount").textContent = `${list.length} محصول`;
  [...$("brandChips").children].forEach(el=>el.classList.toggle("active",el.textContent===brandFilter.value));
  const grid=$("productGrid"); grid.innerHTML="";
  list.forEach(p=>{
    const card=document.createElement("article"); card.className="product-card";
    const visual=document.createElement("div"); visual.className="product-visual";
    visual.innerHTML=`<div class="tool-shape" aria-hidden="true"></div><span class="model-mark">${p.brand.toUpperCase()}</span>`;
    const info=document.createElement("div"); info.className="product-info";
    const brand=document.createElement("div"); brand.className="product-brand"; brand.textContent=p.brand;
    const title=document.createElement("h3"); title.textContent=p.name;
    const meta=document.createElement("div"); meta.className="product-meta"; meta.innerHTML=`<span>${p.category}</span><span>مدل ${p.model}</span>`;
    const price=document.createElement("input"); price.className="price-input"; price.type="text"; price.inputMode="numeric"; price.placeholder="قیمت محصول را وارد کنید"; price.value=savedPrices[p.id]||""; price.setAttribute("aria-label",`قیمت ${p.name}`);
    price.addEventListener("input",()=>{savedPrices[p.id]=price.value;localStorage.setItem("hamooniPrices",JSON.stringify(savedPrices));});
    info.append(brand,title,meta,price); card.append(visual,info); grid.appendChild(card);
  });
  $("emptyState").hidden = list.length !== 0;
}

$("backHome").addEventListener("click",e=>{e.preventDefault();showCategories();document.getElementById("categories").scrollIntoView({behavior:"smooth"});});
[search,brandFilter,sortFilter].forEach(el=>el.addEventListener(el===search?"input":"change",()=>{const cat=categories.find(c=>c.id===activeCategory);if(cat)renderProducts(categoryProducts(cat));}));
window.addEventListener("popstate",()=>{const id=new URLSearchParams(location.search).get("category");id?openCategory(id,false):showCategories();});
if(activeCategory) openCategory(activeCategory,false); else showCategories();
