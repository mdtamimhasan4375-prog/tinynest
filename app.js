"use strict";
/* TinyNest — baby essentials store. All account, cart, registry and order
   data stays in this browser via localStorage. Passwords are kept only as
   a salted hash and are never sent anywhere. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>"$"+Number(n).toFixed(2);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("tn_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("tn_"+k,JSON.stringify(v))}};
const STAGES={expecting:"Expecting",newborn:"Newborn 0–3m",infant:"Infant 3–12m",toddler:"Toddler 1–3y",bigkid:"Big Kid 3y+"};
const CATS=["Diapering","Feeding","Clothing","Sleep","Gear & Travel","Bath & Care","Play"];
/* id,name,cat,stages,price,old,rating,reviews,img,desc,sizes,colors,weight,badge */
const P=[
[1,"CloudSoft Diapers — Size 1 (88 ct)","Diapering",["newborn","infant"],24.99,29.99,4.8,2314,"7282339","Feather-soft, fragrance-free diapers with a wetness indicator, stretchy waistband and up to 12 hours of leak protection for delicate newborn skin.",["Newborn","Size 1","Size 2","Size 3"],["Cloud White","Peach Print"],"8–14 lb","Bestseller"],
[2,"PureWater Baby Wipes (12 packs)","Diapering",["newborn","infant","toddler"],19.99,0,4.7,1802,"7282430","99% purified-water wipes, thick plant-based cloth, no fragrance, alcohol or parabens. One-hand pop-top packs for midnight changes.",["4 packs","12 packs","24 packs"],["Pure White"],"All sizes",""],
[3,"NestChange Portable Changing Pad","Diapering",["expecting","newborn","infant"],32.50,42,4.6,864,"7282366","Wipe-clean padded changing pad with storage pockets for diapers and wipes, folds into a clutch for the diaper bag.",["Standard"],["Sage","Dusty Blue","Peach"],"Up to 30 lb",""],
[4,"Diaper Pail with Odor Lock","Diapering",["expecting","newborn","infant","toddler"],49.99,64.99,4.5,1190,"7282430","Steel-core pail with a double-seal lid that traps odors, works with standard tall kitchen bags, holds up to 40 newborn diapers.",["Standard"],["Cream","Sage"],"—","Sale"],
[5,"Anti-Colic Glass Bottles (4 pack)","Feeding",["newborn","infant"],27.99,34.99,4.9,3120,"7282322","Borosilicate glass bottles with slow-flow silicone nipples and an anti-colic vent that keeps air out of baby's tummy.",["4 oz","8 oz"],["Clear","Peach Tint"],"0m+ flow","Bestseller"],
[6,"Silicone Bibs with Catch Pocket (3 pack)","Feeding",["infant","toddler"],14.99,0,4.7,1433,"7282330","Soft food-grade silicone bibs with a deep catch pocket, adjustable neck and a roll-up design for meals out.",["6m+","12m+"],["Sage","Peach","Dusty Blue"],"6m+",""],
[7,"First Foods Suction Plate & Spoon Set","Feeding",["infant","toddler"],18.50,22,4.6,977,"3661357","Divided suction plate that stays put, plus two soft-tip spoons sized for first self-feeding attempts.",["Standard"],["Sage","Cream","Dusty Blue"],"6m+",""],
[8,"Convertible High Chair","Feeding",["infant","toddler","bigkid"],149.99,189.99,4.8,2054,"3662667","Grows from first tastes to family meals: removable tray, five-point harness, wipe-clean seat and a toddler-chair mode.",["Standard"],["Natural Beech","Cream","Sage"],"Up to 50 lb",""],
[9,"Organic Cotton Onesies (5 pack)","Clothing",["newborn","infant"],29.99,39.99,4.9,4211,"5693891","GOTS-certified organic cotton onesies with envelope necklines, nickel-free snaps and tagless comfort.",["0–3m","3–6m","6–12m","12–18m"],["Cream Mix","Peach Mix","Blue Mix"],"7–24 lb","Bestseller"],
[10,"Footed Zip Sleepers (3 pack)","Clothing",["newborn","infant","toddler"],34.99,0,4.8,2688,"7282328","Two-way zip sleepers with fold-over mittens, gripper feet and breathable organic cotton for all-night comfort.",["0–3m","3–6m","6–12m","12–24m"],["Sage Stars","Peach Moon","Blue Clouds"],"7–28 lb",""],
[11,"Muslin Swaddle Blankets (4 pack)","Clothing",["expecting","newborn"],39.99,49.99,4.9,1905,"325690","Pre-washed bamboo-muslin swaddles that get softer with every wash — for swaddling, nursing cover and tummy time.",["47×47 in"],["Cream","Sage","Peach","Dusty Blue"],"Newborn+",""],
[12,"Everyday Play Dress","Clothing",["toddler","bigkid"],26.99,32.99,4.7,743,"5693889","Twirl-ready cotton dress with pockets, reinforced seams and colors that survive the playground and the wash.",["2T","3T","4T","5T"],["Blush Pink","Sage","Dusty Blue"],"28–45 lb",""],
[13,"Soft Play Set — Tee & Shorts","Clothing",["toddler","bigkid"],24.99,0,4.6,612,"5693888","Breathable cotton tee and pull-on shorts with a gentle elastic waist, made for climbing, puddles and naps.",["2T","3T","4T","5T"],["Sage","Sand","Dusty Blue"],"28–45 lb",""],
[14,"Peach Twirl Dress with Hat","Clothing",["infant","toddler"],31.99,38,4.7,529,"5693890","A keepsake peach dress with a matching sun hat, soft lining and back buttons gentle on fine hair.",["6–12m","12–18m","2T","3T"],["Peach","Cream"],"16–32 lb","New"],
[15,"DreamNest Crib & Mattress Bundle","Sleep",["expecting","newborn","infant","toddler"],399.99,499.99,4.9,1327,"7282329","Solid beech 4-in-1 crib with a firm, breathable dual-stage mattress. Converts to toddler bed, daybed and full bed.",["Standard"],["Natural","White","Sage"],"Up to 50 lb","Bestseller"],
[16,"Weighted-Edge Sleep Sack 1.0 TOG","Sleep",["newborn","infant","toddler"],44.99,54.99,4.8,2210,"7282328","A cozy sleep sack with a gentle chest pad that mimics a parent's hand, two-way zip and roomy hip-healthy fit.",["0–6m","6–18m","18–36m"],["Cream","Sage","Dusty Blue"],"8–36 lb",""],
[17,"Sound & Light Soother","Sleep",["expecting","newborn","infant"],39.99,0,4.6,1588,"7282327","Twenty soothing sounds, a warm night-light with auto-dim, and a cry sensor that restarts the sound baby fell asleep to.",["Standard"],["Cream"],"—",""],
[18,"Fitted Crib Sheets (2 pack)","Sleep",["expecting","newborn","infant"],24.99,29.99,4.7,1044,"7282366","Organic cotton jersey sheets with deep pockets and all-around elastic for a snug, safe fit on standard crib mattresses.",["Crib","Mini Crib"],["Cream","Sage Print","Peach Print"],"—",""],
[19,"CityGlide Stroller","Gear & Travel",["expecting","newborn","infant","toddler"],299.99,379.99,4.8,1765,"6393315","One-hand fold stroller with all-terrain wheels, a lie-flat newborn recline, UPF 50 canopy and a basket that fits the groceries.",["Standard"],["Sage","Charcoal","Dusty Blue"],"Birth–50 lb","Bestseller"],
[20,"Infant Car Seat with Base","Gear & Travel",["expecting","newborn","infant"],229.99,279.99,4.9,1439,"6393319","Rear-facing infant seat with side-impact protection, bubble level indicators and a stay-in-car base with load leg.",["Standard"],["Charcoal","Cream"],"4–35 lb",""],
[21,"Ergonomic Baby Carrier","Gear & Travel",["newborn","infant","toddler"],119.99,149.99,4.7,987,"7282329","Four carry positions, lumbar support and breathable mesh that keeps baby hip-healthy and your back happy.",["Standard"],["Sage","Sand","Dusty Blue"],"7–45 lb",""],
[22,"Diaper Backpack with Changing Station","Gear & Travel",["expecting","newborn","infant","toddler"],89.99,119.99,4.8,2318,"6393027","Seventeen pockets, insulated bottle holders, stroller straps and a fold-out changing station in wipe-clean vegan leather.",["Standard"],["Cream","Sage","Tan"],"—","Sale"],
[23,"Gentle Foaming Baby Wash & Shampoo","Bath & Care",["newborn","infant","toddler"],12.99,0,4.8,2764,"7282339","Tear-free, pH-balanced foam wash with oat and chamomile, pediatrician tested for newborn skin and cradle cap.",["10 oz","20 oz"],["Original","Lavender Calm"],"Newborn+",""],
[24,"Hooded Bamboo Towel & Washcloth Set","Bath & Care",["newborn","infant","toddler"],28.99,36,4.7,891,"7282366","Thick bamboo terry hooded towel with two washcloths — absorbent, hypoallergenic and sized to grow with baby.",["Standard"],["Cream","Sage","Peach"],"Newborn+",""],
[25,"Diaper Rash Cream with Zinc","Bath & Care",["newborn","infant","toddler"],9.99,12.99,4.8,3402,"7282430","40% zinc oxide barrier cream that soothes overnight, spreads smoothly and wipes off without scrubbing sore skin.",["4 oz","8 oz"],["Original"],"Newborn+",""],
[26,"Digital Bath Thermometer & Bath Toy Set","Bath & Care",["newborn","infant","toddler"],21.99,0,4.5,664,"1648383","Floating thermometer with a too-hot alert plus three mold-free bath toys that open for drying.",["Standard"],["Dusty Blue","Peach"],"Newborn+",""],
[27,"Wooden Stacking Rainbow","Play",["infant","toddler","bigkid"],29.99,39.99,4.9,1120,"3662667","Hand-finished beechwood stacking arches in water-based colors — tunnels, bridges and small-world play for years.",["7 piece","12 piece"],["Pastel","Earth"],"12m+","Bestseller"],
[28,"Soft Activity Gym & Play Mat","Play",["newborn","infant"],69.99,89.99,4.7,1355,"1648383","Padded play mat with five detachable toys, a tummy-time pillow and crinkle, rattle and mirror discovery zones.",["Standard"],["Sage Meadow","Peach Garden"],"0m+",""],
[29,"First Wooden Blocks (50 pc)","Play",["toddler","bigkid"],34.99,42.99,4.8,845,"3661357","Fifty smooth beech blocks in classic shapes with a cotton storage bag, sized for small hands and big towers.",["50 pc","100 pc"],["Natural","Pastel"],"18m+",""],
[30,"Storytime Board Book Bundle (6 books)","Play",["infant","toddler","bigkid"],27.99,0,4.9,1693,"4473788","Six chew-proof board books about feelings, first words and bedtime, with rounded corners and rich, gentle artwork.",["Standard"],["Mixed Set"],"6m+","New"]
].map(a=>({id:a[0],name:a[1],cat:a[2],stages:a[3],price:a[4],old:a[5],rating:a[6],reviews:a[7],img:"images/"+a[8]+".jpg",desc:a[9],sizes:a[10],colors:a[11],weight:a[12],badge:a[13],
 certs:a[2]==="Sleep"?["Meets ASTM F1169 crib standard","JPMA certified","GREENGUARD Gold low-VOC"]:a[2]==="Gear & Travel"?["Meets federal safety standard FMVSS 213 where applicable","JPMA certified","BPA & phthalate free"]:a[2]==="Clothing"?["GOTS organic cotton","OEKO-TEX Standard 100","Flame-retardant free"]:a[2]==="Feeding"?["BPA, BPS & phthalate free","FDA food-contact safe","Dishwasher safe"]:["Pediatrician reviewed","Hypoallergenic","Free from parabens & dyes"]}));
const byId=id=>P.find(p=>p.id===+id);
const REVIEWS=[
["Maya R.","newborn",5,"The diapers got us through the first month without a single blowout at 3 a.m. The wetness line alone is worth it."],
["Daniel K.","infant",5,"Our registry took ten minutes to build and guests actually used the guest view. Everything arrived on time."],
["Priya S.","toddler",5,"Sleep sack quality is lovely — zips both ways, washes beautifully, and naps finally last longer than 40 minutes."],
["Jordan M.","expecting",4,"Customer care helped me pick the right car seat for our small car. Felt looked after, not sold to."],
["Sofia L.","bigkid",5,"The stacking rainbow has survived two kids and still looks new. NestPoints paid for our last book bundle."],
["Amara T.","infant",5,"Diaper club reminders told me to size up before leaks started. That is the kind of detail new parents need."]];
function stars(r,n){const full=Math.round(r);return `<span class="stars">${"★".repeat(full)}${"☆".repeat(5-full)} <span class="n">${r.toFixed(1)}${n?" ("+n.toLocaleString()+")":""}</span></span>`}
function toast(msg){let t=$("#toasts");if(!t){t=document.createElement("div");t.id="toasts";document.body.appendChild(t)}const d=document.createElement("div");d.className="toast";d.textContent=msg;t.appendChild(d);setTimeout(()=>d.remove(),3600)}
function hashPw(pw,salt){let h=5381;const s=salt+"::"+pw;for(let r=0;r<400;r++)for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(16)}
const cart=()=>store.get("cart",[]), wish=()=>store.get("wish",[]), compare=()=>store.get("compare",[]);
const session=()=>store.get("session",null), users=()=>store.get("users",[]);
function saveCart(c){store.set("cart",c);paintCounts();renderDrawer()}
function addToCart(id,qty=1,size,color,sub=false){const p=byId(id);size=size||p.sizes[0];color=color||p.colors[0];const c=cart();const key=[id,size,color,sub?"sub":"once"].join("|");const ex=c.find(i=>i.key===key);const price=sub?p.price*.85:p.price;if(ex)ex.qty+=qty;else c.push({key,id,qty,size,color,sub,price});saveCart(c);toast(p.name+" added to your cart"+(sub?" with 15% subscribe-and-save":""));openDrawer()}
function toggleWish(id){let w=wish();if(w.includes(id)){w=w.filter(x=>x!==id);toast("Removed from wishlist")}else{w.push(id);toast(byId(id).name+" saved to your wishlist")}store.set("wish",w);paintCounts();$$("[data-wish='"+id+"']").forEach(b=>b.classList.toggle("on",w.includes(id)))}
function toggleCompare(id){let c=compare();if(c.includes(id))c=c.filter(x=>x!==id);else{if(c.length>=3){toast("You can compare up to 3 products — remove one first");return}c.push(id);toast(byId(id).name+" added to compare")}store.set("compare",c);paintCompare();$$("[data-cmp='"+id+"']").forEach(b=>{b.classList.toggle("on",c.includes(id));b.textContent=c.includes(id)?"✓ Comparing":"Compare"})}
function pcard(p){const w=wish().includes(p.id),c=compare().includes(p.id);return `<article class="pcard"><div class="ph"><a href="product.html?id=${p.id}"><img src="${p.img}" alt="${esc(p.name)}" loading="lazy"></a>${p.badge?`<span class="badge ${p.badge==="Sale"?"sale":""}">${p.badge}</span>`:""}${p.old?`<span class="badge sale" style="top:44px">Save ${Math.round((1-p.price/p.old)*100)}%</span>`:""}<button class="heart ${w?"on":""}" data-wish="${p.id}" onclick="toggleWish(${p.id})" aria-label="Wishlist ${esc(p.name)}">♥</button></div>
<div class="body"><span class="cat">${p.cat} · ${p.stages.map(s=>STAGES[s]).join(", ")}</span><h3><a href="product.html?id=${p.id}">${p.name}</a></h3>${stars(p.rating,p.reviews)}<div class="price">${money(p.price)}${p.old?`<s>${money(p.old)}</s>`:""}</div>
<div class="actions"><button class="btn small" onclick="addToCart(${p.id})">Add to Cart</button><button class="cmpbtn ${c?"on":""}" data-cmp="${p.id}" onclick="toggleCompare(${p.id})">${c?"✓ Comparing":"Compare"}</button></div></div></article>`}
function paintCounts(){const cc=cart().reduce((a,i)=>a+i.qty,0);$$(".cartcount").forEach(e=>{e.textContent=cc;e.style.display=cc?"grid":"none"});const wc=wish().length;$$(".wishcount").forEach(e=>{e.textContent=wc;e.style.display=wc?"grid":"none"})}
function paintCompare(){const c=compare();let bar=$("#comparebar");if(!bar)return;bar.classList.toggle("on",c.length>0);bar.innerHTML=`<span>Comparing ${c.length} of 3</span><button class="btn small sage" onclick="showCompare()">View Comparison</button><button class="linkbtn" style="color:#ffd9ae" onclick="store.set('compare',[]);paintCompare();location.reload()">Clear</button>`}
function showCompare(){const c=compare().map(byId);if(!c.length)return;openModal(`<h2>Compare Products</h2><div style="overflow:auto"><table><tr><th></th>${c.map(p=>`<th><img src="${p.img}" alt="${esc(p.name)}" style="height:110px;width:100%;object-fit:cover;border-radius:12px">${p.name}</th>`).join("")}</tr>
<tr><th>Price</th>${c.map(p=>`<td><b>${money(p.price)}</b>${p.old?" <s>"+money(p.old)+"</s>":""}</td>`).join("")}</tr>
<tr><th>Rating</th>${c.map(p=>`<td>${stars(p.rating,p.reviews)}</td>`).join("")}</tr>
<tr><th>Category</th>${c.map(p=>`<td>${p.cat}</td>`).join("")}</tr>
<tr><th>Stages</th>${c.map(p=>`<td>${p.stages.map(s=>STAGES[s]).join(", ")}</td>`).join("")}</tr>
<tr><th>Size / weight</th>${c.map(p=>`<td>${p.weight}</td>`).join("")}</tr>
<tr><th>Safety</th>${c.map(p=>`<td>${p.certs.join("<br>")}</td>`).join("")}</tr>
<tr><th></th>${c.map(p=>`<td><button class="btn small" onclick="addToCart(${p.id})">Add to Cart</button> <button class="linkbtn" onclick="toggleCompare(${p.id});showCompare()">Remove</button></td>`).join("")}</tr></table></div>`)}
function openModal(html){let m=$("#modal");m.innerHTML=`<div class="scrim on" onclick="closeModal()"></div><div class="box"><button class="iconbtn" style="position:absolute;top:14px;right:14px" onclick="closeModal()" aria-label="Close">✕</button>${html}</div>`;m.classList.add("on")}
function closeModal(){$("#modal").classList.remove("on");$("#modal").innerHTML=""}
function openDrawer(){$("#drawer").classList.add("open");$("#scrim").classList.add("on");renderDrawer()}
function closeDrawer(){$("#drawer").classList.remove("open");$("#scrim").classList.remove("on")}
function renderDrawer(){const c=cart();const el=$("#draweritems");if(!el)return;const sub=c.reduce((a,i)=>a+i.price*i.qty,0);
 el.innerHTML=c.length?c.map(i=>{const p=byId(i.id);return `<div class="citem"><img src="${p.img}" alt="${esc(p.name)}"><div style="flex:1"><b>${p.name}</b><div class="small muted">${i.size} · ${i.color}${i.sub?" · Subscribe & save 15%":""}</div><div class="row" style="margin-top:6px"><span class="qty"><button onclick="cartQty('${i.key}',-1)">−</button>${i.qty}<button onclick="cartQty('${i.key}',1)">+</button></span><b>${money(i.price*i.qty)}</b><button class="linkbtn" onclick="cartRemove('${i.key}')">Remove</button></div></div></div>`}).join(""):`<div class="empty"><div class="big">🧺</div><p>Your cart is empty — soft things await.</p><a class="btn" href="shop.html">Shop Bestsellers</a></div>`;
 $("#drawerfoot").innerHTML=c.length?`<div class="row"><span>Subtotal</span><span class="sp"></span><b>${money(sub)}</b></div><p class="small muted">${sub>=50?"You have unlocked free shipping.":"Add "+money(50-sub)+" more for free shipping."}</p><a class="btn block" href="checkout.html">Go to Checkout</a><button class="btn ghost block" style="margin-top:8px" onclick="closeDrawer()">Keep Shopping</button>`:""}
function cartQty(key,d){let c=cart();const i=c.find(x=>x.key===key);if(i){i.qty+=d;if(i.qty<1)c=c.filter(x=>x.key!==key)}saveCart(c)}
function cartRemove(key){saveCart(cart().filter(x=>x.key!==key));toast("Removed from cart")}
function fieldErr(id,msg){const e=$("#e_"+id);if(e){e.textContent=msg;e.classList.toggle("show",!!msg)}return !msg}
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function stageFromDate(d){if(!d)return null;const days=(Date.now()-new Date(d))/864e5;if(days<0)return"expecting";const m=days/30.44;return m<3?"newborn":m<12?"infant":m<36?"toddler":"bigkid"}
function sizeForWeight(lb){if(lb<10)return{nb:"Newborn",diaper:"Newborn",cloth:"0–3m"};if(lb<14)return{nb:"Size 1",diaper:"Size 1",cloth:"0–3m"};if(lb<18)return{nb:"Size 2",diaper:"Size 2",cloth:"3–6m"};if(lb<24)return{nb:"Size 3",diaper:"Size 3",cloth:"6–12m"};if(lb<28)return{nb:"Size 4",diaper:"Size 4",cloth:"12–18m"};if(lb<37)return{nb:"Size 5",diaper:"Size 5",cloth:"2T"};return{nb:"Size 6",diaper:"Size 6",cloth:"3T+"}}

function shell(main){
 const page=document.body.dataset.page, me=session();
 const nav=[["index","Home"],["shop","Shop"],["registry","Registry"],["subscriptions","Diaper Club"],["guides","Guides"],["about","About"],["contact","Contact"],["faq","FAQ"]];
 document.documentElement.dataset.theme=store.get("theme","light");
 $("#app").innerHTML=`
 <div class="topbar">Free shipping over $50 · 90-day returns · Registry completion discount 15%</div>
 <header class="site"><div class="wrap">
  <div class="nav"><a class="logo" href="index.html"><span class="nest">🪺</span><span>TinyNest<small>Baby essentials</small></span></a>
  <nav class="main">${nav.map(n=>`<a href="${n[0]}.html" class="${page===n[0]?"on":""}">${n[1]}</a>`).join("")}</nav>
  <div class="hicons">
   <button class="iconbtn" onclick="toggleTheme()" aria-label="Toggle theme" title="Dark / light theme">🌙</button>
   <a class="iconbtn" href="${me?"dashboard.html":"login.html"}" aria-label="Account" title="${me?"Hi, "+esc(me.name):"Sign in"}">👤</a>
   <a class="iconbtn" href="dashboard.html#wishlist" aria-label="Wishlist">♥<span class="count wishcount"></span></a>
   <button class="iconbtn" onclick="openDrawer()" aria-label="Cart">🧺<span class="count cartcount"></span></button>
  </div></div>
  <form class="searchrow" onsubmit="return goSearch(event)"><input id="globalsearch" type="search" aria-label="Search products"><button class="btn small sage" type="submit">Search</button></form>
 </div></header>
 <main>${main}</main>
 <footer class="site"><div class="wrap"><div class="fgrid">
  <div><a class="logo" href="index.html"><span class="nest">🪺</span><span>TinyNest</span></a>
  <p class="muted">Soft, safe essentials for every stage — from the first flutter to the first day of school. Designed by parents, tested by pediatric experts.</p>
  <p class="small muted">hello@tinynest.example · 1-800-TINY-NEST<br>Mon–Sat, 8am–8pm CT</p></div>
  <div><h4>Shop</h4>${CATS.map(c=>`<a href="shop.html?cat=${encodeURIComponent(c)}">${c}</a>`).join("")}<a href="shop.html?sale=1">Sale</a></div>
  <div><h4>For Parents</h4><a href="registry.html">Baby Registry</a><a href="subscriptions.html">Diaper & Essentials Club</a><a href="guides.html">Parenting Guides</a><a href="guides.html#sizes">Size Charts</a><a href="dashboard.html">My Account</a></div>
  <div><h4>Help</h4><a href="faq.html">FAQ</a><a href="contact.html">Contact & Stores</a><a href="about.html">About & Safety Standards</a><a href="checkout.html">Checkout</a><a href="${me?"dashboard.html":"login.html"}">${me?"My Dashboard":"Sign In"}</a></div>
 </div><div class="copy">© 2026 TinyNest Baby Co. · Safe sleep, safe materials, honest prices. · <a href="faq.html">Shipping & Returns</a></div></div></footer>
 <div class="scrim" id="scrim" onclick="closeDrawer()"></div>
 <aside class="drawer" id="drawer" aria-label="Shopping cart"><header><h3 style="margin:0">Your Cart</h3><button class="iconbtn" onclick="closeDrawer()" aria-label="Close cart">✕</button></header><div class="items" id="draweritems"></div><footer id="drawerfoot"></footer></aside>
 <div class="comparebar" id="comparebar"></div><div class="modal" id="modal"></div><div id="toasts"></div>`;
 paintCounts();paintCompare();renderDrawer();
}
function toggleTheme(){const t=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=t;store.set("theme",t);toast(t==="dark"?"Evening theme on — easy on tired eyes":"Daylight theme on")}
function goSearch(e){e.preventDefault();const q=$("#globalsearch").value.trim();location.href="shop.html"+(q?"?q="+encodeURIComponent(q):"");return false}
function newsletter(e){e.preventDefault();const v=$("#nl_email").value.trim();if(!emailOk(v)){fieldErr("nl","Please enter a valid email address.");return false}fieldErr("nl","");store.set("newsletter",v);toast("Welcome to the Nest Letter — 10% off code WELCOME10 is yours");e.target.reset();return false}

function pageHome(){
 const best=[...P].sort((a,b)=>b.reviews-a.reviews).slice(0,8);
 const stageCards=[["expecting","6941325","Registry & nursery prep"],["newborn","325690","0–3 months"],["infant","1648383","3–12 months"],["toddler","3661357","1–3 years"],["bigkid","3662667","3 years +"]];
 const catImgs={"Diapering":"7282339","Feeding":"7282322","Clothing":"5693891","Sleep":"7282328","Gear & Travel":"6393315","Bath & Care":"7282366","Play":"3662667"};
 shell(`<div class="wrap">
 <div class="hero"><div><span class="eyebrow">From first flutter to first day of school</span>
 <h1>Everything your little one needs, nested in one soft place.</h1>
 <p class="lead">Diapers that last the night, sleep sacks that help everyone rest, and gear that folds with one hand — because the other hand is holding someone wonderful.</p>
 <div class="pillrow"><span class="pill">★ 4.8 from 48,000+ parents</span><span class="pill">90-day returns</span><span class="pill">Free shipping over $50</span></div>
 <div class="row"><a class="btn" href="shop.html">Shop Bestsellers</a><a class="btn ghost" href="registry.html">Build a Registry</a></div></div>
 <div class="photo"><img src="images/7282329.jpg" alt="Parent holding baby by a bright window"><div class="floatcard"><b>New-parent favorite</b><br><span class="muted">CloudSoft Diapers — 2,314 five-star reviews</span><br><a href="product.html?id=1">Shop now →</a></div></div></div>

 <section class="block"><h2>Shop by stage</h2><p class="muted">Tell us where you are in the journey — we will size everything to match.</p>
 <div class="stagegrid">${stageCards.map(s=>`<a class="stagebubble" href="shop.html?stage=${s[0]}"><img src="images/${s[1]}.jpg" alt="${STAGES[s[0]]}"><b>${STAGES[s[0]]}</b><span>${s[2]}</span></a>`).join("")}</div></section>

 <section class="block"><h2>Shop by category</h2><div class="grid g4">
 ${CATS.slice(0,4).map(c=>`<a class="tile" href="shop.html?cat=${encodeURIComponent(c)}"><img src="images/${catImgs[c]}.jpg" alt="${c}"><span class="cap"><b>${c}</b><span>${P.filter(p=>p.cat===c).length} essentials →</span></span></a>`).join("")}
 </div><div class="grid g3" style="margin-top:18px">
 ${CATS.slice(4).map(c=>`<a class="tile" href="shop.html?cat=${encodeURIComponent(c)}"><img src="images/${catImgs[c]}.jpg" alt="${c}"><span class="cap"><b>${c}</b><span>${P.filter(p=>p.cat===c).length} essentials →</span></span></a>`).join("")}
 </div></section>

 <section class="block"><div class="row"><h2 style="margin:0">Bestsellers parents swear by</h2><span class="sp"></span><a class="btn small ghost" href="shop.html">Shop all 30 →</a></div>
 <div class="carousel" style="margin-top:18px">${best.map(pcard).join("")}</div></section>

 <section class="block"><div class="promo peach"><div><span class="eyebrow">Baby registry</span><h2>Your registry, ready in ten minutes</h2>
 <p>Answer a few questions and we build a stage-by-stage checklist. Share one code with family — guests see what is still needed and mark gifts purchased, so nothing arrives twice.</p>
 <div class="row"><a class="btn" href="registry.html">Create My Registry</a><a class="btn ghost" href="registry.html#guest">Find a Registry</a></div></div>
 <img src="images/7282366.jpg" alt="Basket of folded baby clothes"></div></section>

 <section class="block"><div class="promo sage"><img src="images/7282339.jpg" alt="Baby during a diaper change"><div><span class="eyebrow">Diaper & Essentials Club</span><h2>Never run out at 2 a.m. again</h2>
 <p>Diapers, wipes and cream on your schedule — every 2, 4 or 6 weeks — with <b>15% off every order</b>, size-up reminders as baby grows, and pause or skip anytime.</p>
 <a class="btn sage" href="subscriptions.html">Join the Club — Save 15%</a></div></div></section>

 <section class="block"><h2>Safety standards we never skip</h2><div class="strip">
 ${[["🛏️","Safe sleep first","Firm, flat sleep surfaces that meet ASTM and JPMA standards."],["🧪","Tested materials","OEKO-TEX and GOTS fabrics; no parabens, dyes or flame retardants."],["🚗","Crash-tested gear","Car seats meeting federal FMVSS 213 requirements."],["👩‍⚕️","Pediatric reviewed","Every care product reviewed with pediatric specialists."]].map(x=>`<div class="item"><div class="ic">${x[0]}</div><b>${x[1]}</b><p class="small muted">${x[2]}</p></div>`).join("")}
 </div></section>

 <section class="block"><h2>Loved by tired, happy parents</h2><div class="grid g3">
 ${REVIEWS.slice(0,3).map(r=>`<div class="review">${stars(r[2])}<p>“${r[3]}”</p><div class="who"><span class="avatar">${r[0][0]}</span><span><b>${r[0]}</b><br><span class="small muted">Parent of a ${STAGES[r[1]]}</span></span></div></div>`).join("")}
 </div></section>

 <section class="block"><div class="promo blue"><div><span class="eyebrow">Parenting guides</span><h2>Checklists, safe sleep & sizing — sorted</h2>
 <p>Newborn essentials you can tick off, a calm guide to safe sleep, feeding basics, and a weight-to-size finder so clothes and diapers fit first time.</p>
 <a class="btn blue" href="guides.html">Read the Guides</a></div><img src="images/4473788.jpg" alt="Family reading together in bed"></div></section>

 <section class="block"><div class="newsletter"><h2>The Nest Letter</h2><p class="muted">One gentle email a week: stage milestones, sizing reminders and parent-tested tips. Join for <b>10% off</b> with code <b>WELCOME10</b>.</p>
 <form onsubmit="return newsletter(event)" novalidate><div style="flex:1;text-align:left"><input id="nl_email" type="email" aria-label="Email address"><div class="err" id="e_nl"></div></div><button class="btn" type="submit">Join & Save 10%</button></form></div></section>
 </div>`);
}

function pageShop(){
 const q=new URLSearchParams(location.search);
 shell(`<div class="wrap"><section class="block"><span class="eyebrow">The TinyNest shop</span><h1>Shop baby essentials</h1>
 <p class="lead">30 parent-tested essentials across seven categories — filter by your baby's stage and find the right size first time.</p>
 <div class="shopwrap"><aside class="filters">
  <h4>Search</h4><input id="f_q" type="search" aria-label="Search products" value="${esc(q.get("q")||"")}" oninput="applyFilters()">
  <h4>Stage</h4>${Object.keys(STAGES).map(s=>`<label class="check"><input type="checkbox" class="f_stage" value="${s}" ${q.get("stage")===s?"checked":""} onchange="applyFilters()"> ${STAGES[s]}</label>`).join("")}
  <h4>Category</h4>${CATS.map(c=>`<label class="check"><input type="checkbox" class="f_cat" value="${c}" ${q.get("cat")===c?"checked":""} onchange="applyFilters()"> ${c}</label>`).join("")}
  <h4>Price</h4><label class="check"><input type="radio" name="f_price" value="0" checked onchange="applyFilters()"> Any price</label>
  <label class="check"><input type="radio" name="f_price" value="25" onchange="applyFilters()"> Under $25</label>
  <label class="check"><input type="radio" name="f_price" value="50" onchange="applyFilters()"> $25 – $50</label>
  <label class="check"><input type="radio" name="f_price" value="9999" onchange="applyFilters()"> Over $50</label>
  <h4>Rating</h4><select id="f_rating" onchange="applyFilters()" aria-label="Minimum rating"><option value="0">Any rating</option><option value="4.7">4.7 & up</option><option value="4.8">4.8 & up</option><option value="4.9">4.9 only</option></select>
  <label class="check" style="margin-top:12px"><input type="checkbox" id="f_sale" ${q.get("sale")?"checked":""} onchange="applyFilters()"> <b>On sale only</b></label>
  <button class="btn ghost block small" style="margin-top:14px" onclick="clearFilters()">Clear All Filters</button>
 </aside>
 <div><div class="toolbar"><b id="resultcount"></b><span class="sp"></span><label for="f_sort" style="margin:0">Sort</label>
 <select id="f_sort" onchange="applyFilters()"><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="rating">Top rated</option><option value="name">Name A–Z</option></select></div>
 <div class="grid g3" id="results"></div></div></div></section></div>`);
 applyFilters();
}
function clearFilters(){$$(".f_stage,.f_cat").forEach(x=>x.checked=false);$("#f_q").value="";$("#f_sale").checked=false;$("#f_rating").value="0";document.querySelector("input[name=f_price][value='0']").checked=true;applyFilters();toast("Filters cleared")}
function applyFilters(){
 const q=$("#f_q").value.trim().toLowerCase(), stages=$$(".f_stage:checked").map(x=>x.value), cats=$$(".f_cat:checked").map(x=>x.value);
 const price=+document.querySelector("input[name=f_price]:checked").value, rating=+$("#f_rating").value, sale=$("#f_sale").checked, sort=$("#f_sort").value;
 let list=P.filter(p=>(!q||(p.name+" "+p.cat+" "+p.desc).toLowerCase().includes(q))&&(!stages.length||p.stages.some(s=>stages.includes(s)))&&(!cats.length||cats.includes(p.cat))&&p.rating>=rating&&(!sale||p.old>p.price)&&
  (price===0||(price===25?p.price<25:price===50?(p.price>=25&&p.price<=50):p.price>50)));
 if(sort==="price-asc")list.sort((a,b)=>a.price-b.price);else if(sort==="price-desc")list.sort((a,b)=>b.price-a.price);
 else if(sort==="rating")list.sort((a,b)=>b.rating-a.rating||b.reviews-a.reviews);else if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
 else list.sort((a,b)=>b.reviews-a.reviews);
 $("#resultcount").textContent=list.length+" of 30 products";
 $("#results").innerHTML=list.length?list.map(pcard).join(""):`<div class="empty" style="grid-column:1/-1"><div class="big">🔍</div><p>No products match those filters yet.</p><button class="btn" onclick="clearFilters()">Clear Filters</button></div>`;
}

let pdp={};
function pageProduct(){
 const id=+new URLSearchParams(location.search).get("id")||1, p=byId(id)||P[0];
 pdp={id:p.id,size:p.sizes[0],color:p.colors[0],qty:1,sub:false,img:p.img};
 const gallery=[...new Set([p.img,...P.filter(x=>x.cat===p.cat&&x.id!==p.id).map(x=>x.img),"images/7282327.jpg","images/3662849.jpg"])].slice(0,4);
 const related=P.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(P.filter(x=>x.cat!==p.cat&&x.stages.some(s=>p.stages.includes(s)))).slice(0,4);
 const eta=new Date(Date.now()+4*864e5).toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
 document.title=p.name+" — TinyNest";
 shell(`<div class="wrap"><p class="small" style="padding-top:18px"><a href="index.html">Home</a> / <a href="shop.html?cat=${encodeURIComponent(p.cat)}">${p.cat}</a> / ${p.name}</p>
 <div class="pdp"><div class="gallery"><div class="main"><img id="pdpimg" src="${p.img}" alt="${esc(p.name)}"></div>
 <div class="thumbs">${gallery.map((g,i)=>`<img src="${g}" alt="${esc(p.name)} view ${i+1}" class="${i===0?"on":""}" onclick="pdpImg(this,'${g}')">`).join("")}</div></div>
 <div><span class="cat">${p.cat}</span><h1 style="font-size:2.1rem">${p.name}</h1>${stars(p.rating,p.reviews)}
 <div class="price" style="font-size:1.6rem;margin:8px 0"><span id="pdpprice">${money(p.price)}</span>${p.old?`<s>${money(p.old)}</s> <span class="pill">Save ${Math.round((1-p.price/p.old)*100)}%</span>`:""}</div>
 <p>${p.desc}</p>
 <div class="safety">
  <div class="s"><b>👶 Stage & age</b>${p.stages.map(s=>STAGES[s]).join(" · ")}</div>
  <div class="s"><b>⚖️ Weight guidance</b>${p.weight} — size up when baby reaches the top of the range.</div>
  ${p.certs.map(c=>`<div class="s"><b>✓ Safety</b>${c}</div>`).join("")}
 </div>
 <label>Size</label><div class="chips" id="pdpsizes">${p.sizes.map((s,i)=>`<button class="chip ${i===0?"on":""}" onclick="pdpPick('size','${s}',this)">${s}</button>`).join("")}</div>
 <label>Colour</label><div class="chips" id="pdpcolors">${p.colors.map((s,i)=>`<button class="chip ${i===0?"on":""}" onclick="pdpPick('color','${s}',this)">${s}</button>`).join("")}</div>
 <div class="toggle"><div><b>Subscribe & save 15%</b><div class="small muted">Delivered on your schedule. Pause, skip or cancel anytime in your account.</div></div>
 <button class="switch" id="pdpsub" onclick="pdpToggleSub()" aria-label="Subscribe and save"></button></div>
 <div class="row"><span class="qty"><button onclick="pdpQty(-1)" aria-label="Decrease quantity">−</button><span id="pdpqty">1</span><button onclick="pdpQty(1)" aria-label="Increase quantity">+</button></span>
 <button class="btn" style="flex:1" onclick="addToCart(pdp.id,pdp.qty,pdp.size,pdp.color,pdp.sub)">Add to Cart — <span id="pdpbtnprice">${money(p.price)}</span></button></div>
 <div class="row" style="margin-top:10px"><button class="btn ghost" style="flex:1" onclick="addToRegistry(${p.id})">🎁 Add to Registry</button>
 <button class="btn ghost" style="flex:1" onclick="toggleWish(${p.id})">♥ Wishlist</button></div>
 <p class="small muted" style="margin-top:14px">🚚 Order in the next 6 hours for delivery by <b>${eta}</b>. Free shipping over $50 · 90-day returns, even washed.</p>
 </div></div>

 <section class="block"><div class="grid g2"><div class="card"><h2>Specifications</h2><table>
 <tr><th>Category</th><td>${p.cat}</td></tr><tr><th>Stages</th><td>${p.stages.map(s=>STAGES[s]).join(", ")}</td></tr>
 <tr><th>Sizes</th><td>${p.sizes.join(", ")}</td></tr><tr><th>Colours</th><td>${p.colors.join(", ")}</td></tr>
 <tr><th>Weight range</th><td>${p.weight}</td></tr><tr><th>Care</th><td>${p.cat==="Clothing"?"Machine wash cold, tumble dry low":p.cat==="Feeding"?"Dishwasher safe, top rack":"Wipe clean; see care label"}</td></tr>
 <tr><th>Safety & certifications</th><td>${p.certs.join("<br>")}</td></tr></table></div>
 <div class="card"><h2>Parent reviews</h2><div class="row"><label for="revstage" style="margin:0">Child's stage</label>
 <select id="revstage" style="width:auto" onchange="renderReviews(${p.id})"><option value="">All stages</option>${Object.keys(STAGES).map(s=>`<option value="${s}">${STAGES[s]}</option>`).join("")}</select></div>
 <div id="revlist" style="margin-top:14px"></div></div></div></section>

 <section class="block"><h2>You may also need</h2><div class="grid g4">${related.map(pcard).join("")}</div></section></div>`);
 renderReviews(p.id);
}
function pdpImg(el,src){$("#pdpimg").src=src;$$(".thumbs img").forEach(x=>x.classList.remove("on"));el.classList.add("on")}
function pdpPick(k,v,el){pdp[k]=v;el.parentElement.querySelectorAll(".chip").forEach(x=>x.classList.remove("on"));el.classList.add("on");pdpPrice()}
function pdpQty(d){pdp.qty=Math.max(1,Math.min(20,pdp.qty+d));$("#pdpqty").textContent=pdp.qty;pdpPrice()}
function pdpToggleSub(){pdp.sub=!pdp.sub;$("#pdpsub").classList.toggle("on",pdp.sub);pdpPrice();toast(pdp.sub?"Subscribe & save on — 15% off every delivery":"Subscribe & save off")}
function pdpPrice(){const p=byId(pdp.id);const unit=p.price*(pdp.sub?.85:1);$("#pdpprice").textContent=money(unit);$("#pdpbtnprice").textContent=money(unit*pdp.qty)}
function renderReviews(id){const p=byId(id);const st=$("#revstage").value;
 const base=REVIEWS.map((r,i)=>({name:r[0],stage:r[1],stars:r[2],text:r[3]}));
 const extra=[{name:"Hannah W.",stage:p.stages[0],stars:5,text:"Exactly as described and the quality surprised me for the price. We have already ordered a second."},
 {name:"Omar F.",stage:p.stages[p.stages.length-1],stars:4,text:"Works beautifully day to day. Sizing guidance on this page was spot on for our little one."}];
 const list=base.concat(extra).filter(r=>!st||r.stage===st);
 $("#revlist").innerHTML=list.length?list.map(r=>`<div style="border-bottom:1px solid var(--line);padding:12px 0">${stars(r.stars)}<p style="margin:6px 0">“${r.text}”</p><span class="small muted"><b>${r.name}</b> · Verified buyer · Child: ${STAGES[r.stage]}</span></div>`).join(""):`<p class="muted">No reviews from this stage yet — be the first after your order arrives.</p>`}
function addToRegistry(id){const reg=store.get("registry",null);if(!reg){toast("Create your registry first — it takes a minute");setTimeout(()=>location.href="registry.html",700);return}
 const ex=reg.items.find(i=>i.id===id);if(ex)ex.wanted++;else reg.items.push({id,wanted:1,received:0});store.set("registry",reg);toast(byId(id).name+" added to your registry ("+reg.code+")")}

const CHECKLIST={expecting:[["Infant car seat",1],["Crib & firm mattress",1],["Stroller",1],["Diaper bag",0],["Nursing pillow",0]],newborn:[["Diapers, newborn + size 1",1],["Wipes (bulk)",1],["Onesies 0–3m (8)",1],["Swaddle blankets (4)",1],["Sleep sacks (2)",1],["Bottles (6)",0]],infant:[["High chair",1],["Silicone bibs",1],["Suction plates",0],["Activity gym",0],["Sleep sack 6–18m",1]],toddler:[["Convertible toddler bed rail",1],["Board books",0],["Stacking toys",0],["Play clothes 2T",1]],bigkid:[["Story books",0],["Building blocks",0],["Play dress / set",0]]};
function regCode(){return "NEST-"+Math.random().toString(36).slice(2,7).toUpperCase()}
function pageRegistry(){
 const reg=store.get("registry",null);
 shell(`<div class="wrap"><section class="block"><span class="eyebrow">Baby registry</span><h1>Build your baby registry</h1>
 <p class="lead">One shareable code for family and friends. Guests see what is still needed and mark gifts purchased — no duplicates, no guesswork.</p>
 <div class="grid g2" style="align-items:start">
 <div class="card"><h2>${reg?"Your registry":"Create your registry"}</h2><div id="regmain"></div></div>
 <div>
  <div class="card" id="guest"><h2>🎁 Guest view — find a registry</h2>
  <p class="muted">Enter the family's registry code (for example the code on their shower invitation) to see what is still needed.</p>
  <form onsubmit="return guestLookup(event)" novalidate><div class="field"><label for="guestcode">Registry code</label><input id="guestcode" aria-label="Registry code"><div class="err" id="e_guest"></div></div>
  <button class="btn sage block" type="submit">View Registry</button></form><div id="guestresult" style="margin-top:16px"></div></div>
  <div class="card" style="margin-top:18px"><h3>Registry perks</h3><ul><li><b>15% completion discount</b> on anything left after your due date</li><li>Free shipping on registry orders over $35</li><li>90-day returns, even without a receipt</li><li>Thank-you list that tracks who gave what</li></ul>
  <img src="images/3662849.jpg" alt="Parents holding their baby" style="border-radius:18px;height:220px;width:100%;object-fit:cover"></div>
 </div></div></section></div>`);
 renderRegistry();
 if(location.hash==="#guest")setTimeout(()=>$("#guestcode").focus(),100);
}
function renderRegistry(){
 const reg=store.get("registry",null), el=$("#regmain"); if(!el)return;
 if(!reg){el.innerHTML=`<form onsubmit="return createRegistry(event)" novalidate>
  <div class="field"><label for="r_p1">Parent name</label><input id="r_p1" autocomplete="name"><div class="err" id="e_rp1"></div></div>
  <div class="field"><label for="r_p2">Partner name (optional)</label><input id="r_p2"></div>
  <div class="field"><label for="r_baby">Baby's name or nickname (optional)</label><input id="r_baby"></div>
  <div class="field"><label for="r_due">Due date</label><input id="r_due" type="date"><div class="err" id="e_rdue"></div></div>
  <div class="field"><label for="r_stage">Start my checklist at</label><select id="r_stage">${Object.keys(STAGES).map(s=>`<option value="${s}">${STAGES[s]}</option>`).join("")}</select></div>
  <button class="btn block" type="submit">Create Registry & Checklist</button></form>`;return}
 const days=Math.ceil((new Date(reg.due)-Date.now())/864e5);
 const wanted=reg.items.reduce((a,i)=>a+i.wanted,0), received=reg.items.reduce((a,i)=>a+Math.min(i.received,i.wanted),0);
 const pct=wanted?Math.round(received/wanted*100):0;
 const checks=CHECKLIST[reg.stage]||[];
 el.innerHTML=`
 <div class="row"><div><b style="font-size:1.15rem">${esc(reg.p1)}${reg.p2?" & "+esc(reg.p2):""}${reg.baby?" — for "+esc(reg.baby):""}</b>
 <div class="muted small">Due ${new Date(reg.due).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})} · ${days>0?days+" days to go":days===0?"Due today — thinking of you":"Welcome, little one"}</div></div>
 <span class="sp"></span><span class="pill">Code: <b>${reg.code}</b></span>
 <button class="btn small ghost" onclick="copyCode('${reg.code}')">Copy Code</button></div>
 <div style="margin:16px 0"><div class="row small"><span><b>${received} of ${wanted}</b> gifts received</span><span class="sp"></span><span>${pct}% complete</span></div>
 <div class="progress"><i style="width:${pct}%"></i></div></div>
 <h3>Stage checklist — ${STAGES[reg.stage]}</h3>
 ${checks.map((c,i)=>`<label class="check"><input type="checkbox" ${reg.checks&&reg.checks[i]?"checked":""} onchange="regCheck(${i},this.checked)"> ${c[0]} <span class="pill" style="font-size:.72rem">${c[1]?"Must-have":"Nice-to-have"}</span></label>`).join("")}
 <h3 style="margin-top:20px">Registry items</h3>
 ${reg.items.length?reg.items.map(i=>{const p=byId(i.id);return `<div class="citem"><img src="${p.img}" alt="${esc(p.name)}"><div style="flex:1"><a href="product.html?id=${p.id}"><b>${p.name}</b></a><div class="small muted">${money(p.price)} · ${i.received} of ${i.wanted} received ${i.received>=i.wanted?"· ✓ Complete":""}</div>
 <div class="row small" style="margin-top:5px">Wanted <span class="qty"><button onclick="regQty(${i.id},'wanted',-1)">−</button>${i.wanted}<button onclick="regQty(${i.id},'wanted',1)">+</button></span>
 Received <span class="qty"><button onclick="regQty(${i.id},'received',-1)">−</button>${i.received}<button onclick="regQty(${i.id},'received',1)">+</button></span>
 <button class="linkbtn" onclick="regRemove(${i.id})">Remove</button></div></div></div>`}).join(""):`<p class="muted">No items yet — add from the picker below or any product page.</p>`}
 <h3 style="margin-top:20px">Add products</h3>
 <div class="field"><input id="regsearch" type="search" aria-label="Search products to add" oninput="regPicker()"></div>
 <div id="regpicker"></div>
 <div class="row" style="margin-top:18px"><button class="btn ghost small" onclick="if(confirm('Delete this registry?')){store.set('registry',null);renderRegistry();toast('Registry deleted')}">Delete Registry</button></div>`;
 regPicker();
}
function regPicker(){const el=$("#regpicker");if(!el)return;const q=($("#regsearch").value||"").toLowerCase();
 const list=P.filter(p=>!q||(p.name+" "+p.cat).toLowerCase().includes(q)).slice(0,6);
 el.innerHTML=list.map(p=>`<div class="row" style="padding:7px 0;border-bottom:1px solid var(--line)"><img src="${p.img}" alt="" style="width:46px;height:46px;object-fit:cover;border-radius:10px"><span style="flex:1"><b class="small">${p.name}</b><br><span class="small muted">${money(p.price)} · ${p.cat}</span></span><button class="btn small sage" onclick="addToRegistry(${p.id});renderRegistry()">Add</button></div>`).join("")||`<p class="muted small">No matches — try “diaper” or “sleep”.</p>`}
function createRegistry(e){e.preventDefault();const p1=$("#r_p1").value.trim(),due=$("#r_due").value;let ok=true;
 ok=fieldErr("rp1",p1?"":"Please add a parent name.")&&ok; ok=fieldErr("rdue",due?"":"Please choose your due date.")&&ok; if(!ok)return false;
 const stage=$("#r_stage").value;
 const starter=P.filter(p=>p.stages.includes(stage)).slice(0,4).map(p=>({id:p.id,wanted:1,received:0}));
 store.set("registry",{p1,p2:$("#r_p2").value.trim(),baby:$("#r_baby").value.trim(),due,stage,code:regCode(),items:starter,checks:{}});
 renderRegistry();toast("Your registry is ready — share your code with family");return false}
function copyCode(code){if(navigator.clipboard)navigator.clipboard.writeText(code);toast("Registry code "+code+" copied — share it with family and friends")}
function regCheck(i,v){const r=store.get("registry",null);r.checks=r.checks||{};r.checks[i]=v;store.set("registry",r);if(v)toast("Checked off — one less thing to think about")}
function regQty(id,k,d){const r=store.get("registry",null);const i=r.items.find(x=>x.id===id);i[k]=Math.max(0,i[k]+d);if(k==="wanted"&&i.wanted<1)i.wanted=1;store.set("registry",r);renderRegistry()}
function regRemove(id){const r=store.get("registry",null);r.items=r.items.filter(x=>x.id!==id);store.set("registry",r);renderRegistry();toast("Removed from registry")}
function guestLookup(e){e.preventDefault();const code=$("#guestcode").value.trim().toUpperCase();const reg=store.get("registry",null);
 if(!code){fieldErr("guest","Enter the registry code from the invitation.");return false}
 if(!reg||reg.code!==code){fieldErr("guest","We could not find a registry with that code. Check the invitation and try again.");$("#guestresult").innerHTML="";return false}
 fieldErr("guest","");renderGuest(reg);return false}
function renderGuest(reg){
 const needed=reg.items.filter(i=>i.received<i.wanted);
 $("#guestresult").innerHTML=`<div class="card" style="background:var(--soft2)"><b>${esc(reg.p1)}${reg.p2?" & "+esc(reg.p2):""}'s registry</b>
 <div class="small muted">Due ${new Date(reg.due).toLocaleDateString("en-US",{month:"long",day:"numeric"})} · Code ${reg.code}</div>
 ${needed.length?needed.map(i=>{const p=byId(i.id);return `<div class="citem"><img src="${p.img}" alt="${esc(p.name)}"><div style="flex:1"><b>${p.name}</b><div class="small muted">${money(p.price)} · ${i.wanted-i.received} still needed</div>
 <div class="row" style="margin-top:6px"><button class="btn small" onclick="addToCart(${p.id})">Buy This Gift</button>
 <button class="btn small sage" onclick="guestPurchased(${p.id})">Mark as Purchased</button></div></div></div>`}).join(""):`<p>🎉 Everything on this registry has been gifted. A NestPoints gift card is always welcome.</p>`}
 ${reg.items.some(i=>i.received>=i.wanted)?`<p class="small muted" style="margin-top:10px">Already gifted: ${reg.items.filter(i=>i.received>=i.wanted).map(i=>byId(i.id).name).join(", ")}</p>`:""}</div>`}
function guestPurchased(id){const reg=store.get("registry",null);const i=reg.items.find(x=>x.id===id);if(i&&i.received<i.wanted)i.received++;store.set("registry",reg);renderGuest(reg);renderRegistry();toast("Thank you — marked as purchased so nobody doubles up")}

function pageSubscriptions(){
 const subs=store.get("subs",[]);
 shell(`<div class="wrap"><section class="block"><span class="eyebrow">Diaper & Essentials Club</span><h1>Essentials on autopilot, 15% off</h1>
 <p class="lead">Choose a size and rhythm. We remind you before each box, suggest sizing up as baby grows, and you can pause, skip or cancel anytime.</p>
 <div class="grid g2" style="align-items:start"><div class="card"><h2>Build your box</h2>
 <div class="field"><label for="s_product">Product</label><select id="s_product" onchange="subCalc()">
 <option value="1">CloudSoft Diapers — $24.99</option><option value="2">PureWater Baby Wipes — $19.99</option><option value="25">Diaper Rash Cream — $9.99</option><option value="23">Gentle Foaming Wash — $12.99</option></select></div>
 <div class="field"><label>Diaper / pack size</label><div class="chips" id="s_sizes">${["Newborn","Size 1","Size 2","Size 3","Size 4","Size 5"].map((s,i)=>`<button type="button" class="chip ${i===1?"on":""}" onclick="subPick('size','${s}',this)">${s}</button>`).join("")}</div></div>
 <div class="field"><label>Delivery frequency</label><div class="chips" id="s_freq">${[2,4,6].map((w,i)=>`<button type="button" class="chip ${i===1?"on":""}" onclick="subPick('freq',${w},this)">Every ${w} weeks</button>`).join("")}</div></div>
 <div class="field"><label for="s_qty">Quantity per delivery</label><select id="s_qty" onchange="subCalc()"><option>1</option><option>2</option><option>3</option><option>4</option></select></div>
 <div class="field"><label for="s_weight">Baby's current weight (lb) — for size-up reminders</label><input id="s_weight" type="number" min="3" max="60" step="0.1" oninput="subCalc()"><div class="err" id="e_sweight"></div></div>
 <div id="subcalc" class="card" style="background:var(--soft)"></div>
 <button class="btn block" style="margin-top:14px" onclick="saveSub()">Start My Subscription</button>
 <p class="small muted">No commitment. We email 3 days before each box so you can adjust size or skip.</p></div>
 <div><img src="images/7282339.jpg" alt="Baby during a diaper change" style="border-radius:26px;height:300px;width:100%;object-fit:cover">
 <div class="card" style="margin-top:18px"><h2>Your subscriptions</h2><div id="sublist"></div></div></div>
 </div></section></div>`);
 window._sub={size:"Size 1",freq:4}; subCalc(); renderSubs();
}
function subPick(k,v,el){window._sub[k]=v;el.parentElement.querySelectorAll(".chip").forEach(x=>x.classList.remove("on"));el.classList.add("on");subCalc()}
function subCalc(){const p=byId(+$("#s_product").value)||P[0],qty=+$("#s_qty").value||1,w=parseFloat($("#s_weight").value);
 const base=p.price*qty, club=base*.85, next=new Date(Date.now()+window._sub.freq*7*864e5);
 let advice="Add baby's weight and we will watch for the right moment to size up.";
 if(w>0){const rec=sizeForWeight(w);advice=rec.diaper===window._sub.size?`At ${w} lb, <b>${rec.diaper}</b> is the right fit. We will nudge you before the next size.`:`At ${w} lb we recommend <b>${rec.diaper}</b> — you picked ${window._sub.size}. <button class="linkbtn" onclick="subUseSize('${rec.diaper}')">Use ${rec.diaper}</button>`}
 $("#subcalc").innerHTML=`<div class="row"><span>${p.name} × ${qty}</span><span class="sp"></span><s class="muted">${money(base)}</s></div>
 <div class="row"><span><b>Club price (15% off)</b></span><span class="sp"></span><b style="font-size:1.25rem">${money(club)}</b></div>
 <div class="row small muted"><span>Every ${window._sub.freq} weeks · ${window._sub.size}</span><span class="sp"></span><span>Next box ${next.toLocaleDateString("en-US",{month:"short",day:"numeric"})}</span></div>
 <p class="small" style="margin:10px 0 0">⚖️ ${advice}</p>`}
function subUseSize(s){window._sub.size=s;$$("#s_sizes .chip").forEach(c=>c.classList.toggle("on",c.textContent===s));subCalc();toast("Size updated to "+s)}
function saveSub(){const w=$("#s_weight").value;if(w&&(w<3||w>60)){fieldErr("sweight","Weight looks off — enter pounds between 3 and 60.");return}fieldErr("sweight","");
 const p=byId(+$("#s_product").value)||P[0];const subs=store.get("subs",[]);
 subs.push({id:Date.now(),pid:p.id,size:window._sub.size,freq:window._sub.freq,qty:+$("#s_qty").value,weight:w||null,status:"active",next:Date.now()+window._sub.freq*7*864e5});
 store.set("subs",subs);renderSubs();toast("Welcome to the club — first box is being prepared with 15% off")}
function renderSubs(){const el=$("#sublist");if(!el)return;const subs=store.get("subs",[]);
 el.innerHTML=subs.length?subs.map(s=>{const p=byId(s.pid);return `<div class="citem"><img src="${p.img}" alt="${esc(p.name)}"><div style="flex:1"><b>${p.name}</b>
 <div class="small muted">${s.size} · ×${s.qty} · every ${s.freq} weeks · ${money(p.price*s.qty*.85)} per box</div>
 <div class="small">${s.status==="active"?"🟢 Active — next box "+new Date(s.next).toLocaleDateString("en-US",{month:"long",day:"numeric"}):s.status==="paused"?"⏸️ Paused":"✕ Cancelled"}</div>
 <div class="row" style="margin-top:6px">${s.status==="active"?`<button class="btn small ghost" onclick="subAction(${s.id},'skip')">Skip Next</button><button class="btn small ghost" onclick="subAction(${s.id},'paused')">Pause</button>`:""}
 ${s.status==="paused"?`<button class="btn small sage" onclick="subAction(${s.id},'active')">Resume</button>`:""}
 ${s.status!=="cancelled"?`<button class="linkbtn" onclick="subAction(${s.id},'cancelled')">Cancel</button>`:`<button class="linkbtn" onclick="subAction(${s.id},'remove')">Remove</button>`}</div></div></div>`}).join("")
 :`<div class="empty"><div class="big">📦</div><p>No subscriptions yet. Your first box saves 15%.</p></div>`}
function subAction(id,act){let subs=store.get("subs",[]);const s=subs.find(x=>x.id===id);
 if(act==="remove")subs=subs.filter(x=>x.id!==id);else if(act==="skip"){s.next+=s.freq*7*864e5;toast("Next box skipped — see you the following cycle")}else{s.status=act;toast(act==="paused"?"Subscription paused — resume anytime":act==="active"?"Subscription resumed":"Subscription cancelled")}
 store.set("subs",subs);renderSubs()}

function pageGuides(){
 const items=["Diapers — newborn and size 1","Water-based wipes","Onesies 0–3m (8)","Footed sleepers (4)","Muslin swaddles (4)","Sleep sacks (2)","Bottles and slow-flow nipples (6)","Burp cloths (8)","Hooded towel and washcloths","Gentle wash and diaper cream","Infant car seat, installed and checked","Firm crib or bassinet with fitted sheets","Stroller or carrier","Changing pad and diaper bag","Digital thermometer","Board books for tummy time"];
 const done=store.get("checklist",{});
 const n=items.filter((_,i)=>done[i]).length;
 shell(`<div class="wrap"><section class="block"><span class="eyebrow">Parenting guides</span><h1>Guides for the first years</h1>
 <p class="lead">Calm, practical help — written with pediatric nurses and reviewed every season.</p>
 <div class="grid g2" style="align-items:start">
 <div class="card"><h2>✅ Newborn essentials checklist</h2>
 <div class="row small"><span><b id="checkcount">${n} of ${items.length}</b> ready</span><span class="sp"></span><span id="checkpct">${Math.round(n/items.length*100)}%</span></div>
 <div class="progress" style="margin:8px 0 14px"><i id="checkbar" style="width:${n/items.length*100}%"></i></div>
 ${items.map((t,i)=>`<label class="check"><input type="checkbox" ${done[i]?"checked":""} onchange="guideCheck(${i},this.checked,${items.length})"> ${t}</label>`).join("")}
 <div class="row" style="margin-top:14px"><a class="btn small" href="registry.html">Add These to a Registry</a><a class="btn small ghost" href="shop.html?stage=newborn">Shop Newborn</a></div></div>
 <div>
 <div class="card"><h2>🌙 Safe sleep, simply</h2><ul>
 <li><b>Back to sleep</b> for every nap and night until baby rolls both ways.</li>
 <li><b>Firm, flat surface</b> — crib, bassinet or play yard meeting current safety standards.</li>
 <li><b>Bare is best:</b> fitted sheet only. No pillows, bumpers, loose blankets or soft toys in the sleep space.</li>
 <li><b>Room-share, not bed-share,</b> for at least the first six months.</li>
 <li><b>Comfortable temperature:</b> dress baby in one more layer than you are wearing; a sleep sack replaces blankets.</li></ul>
 <a class="btn small sage" href="shop.html?cat=Sleep">Shop Safe Sleep</a></div>
 <div class="card" style="margin-top:18px"><h2>🍼 Feeding basics</h2><ul>
 <li>Newborns feed 8–12 times a day; watch hunger cues, not just the clock.</li>
 <li>Slow-flow nipples and paced bottle feeding protect breastfeeding rhythm.</li>
 <li>Expect 6+ wet diapers a day once milk is in — a reassuring sign of enough intake.</li>
 <li>Starting solids around 6 months: iron-rich first foods, one new food at a time.</li>
 <li>Call your pediatrician for poor weight gain, fewer wet diapers, or fever under 3 months.</li></ul>
 <a class="btn small" href="shop.html?cat=Feeding">Shop Feeding</a></div>
 </div></div>

 <section class="block" id="sizes"><h2>Size charts & weight finder</h2>
 <div class="grid g2" style="align-items:start"><div class="card"><h3>⚖️ Find baby's size by weight</h3>
 <div class="field"><label for="w_lb">Baby's weight (lb)</label><input id="w_lb" type="number" min="3" max="60" step="0.1" oninput="weightFinder()"></div>
 <div class="field"><label for="w_age">Baby's age (months, optional)</label><input id="w_age" type="number" min="0" max="72" oninput="weightFinder()"></div>
 <div id="w_result" class="card" style="background:var(--soft)">Enter a weight and we will recommend diaper and clothing sizes.</div></div>
 <div class="card"><h3>Clothing sizes</h3><table><tr><th>Size</th><th>Weight</th><th>Height</th></tr>
 ${[["Newborn","5–8 lb","up to 21 in"],["0–3m","8–12.5 lb","21–24 in"],["3–6m","12.5–16.5 lb","24–27 in"],["6–12m","16.5–22 lb","27–29 in"],["12–18m","22–27 lb","29–31 in"],["2T","27–30 lb","31–34 in"],["3T","30–33 lb","34–37 in"],["4T","33–38 lb","37–40 in"]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</table>
 <h3 style="margin-top:18px">Diaper sizes</h3><table><tr><th>Size</th><th>Weight</th></tr>
 ${[["Newborn","up to 10 lb"],["Size 1","8–14 lb"],["Size 2","12–18 lb"],["Size 3","16–28 lb"],["Size 4","22–37 lb"],["Size 5","27+ lb"],["Size 6","35+ lb"]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>
 <p class="small muted">Between sizes? Size up — a snug diaper leaks more than a roomy one.</p></div></div></section>

 <section class="block"><h2>More reading</h2><div class="grid g3">
 ${[["1257110","The fourth trimester","Why newborns want to be held, and how carriers and swaddles help everyone rest."],["3661357","Tummy time without tears","Five playful positions that build strength from week one."],["4473870","Sleep regressions, decoded","What is happening at 4, 8 and 12 months — and what actually helps."]].map(a=>`<div class="card"><img src="images/${a[0]}.jpg" alt="${a[1]}" style="border-radius:16px;height:180px;width:100%;object-fit:cover"><h3 style="margin-top:14px">${a[1]}</h3><p class="muted">${a[2]}</p><button class="btn small ghost" onclick="toast('Full guide sent to your Nest Letter reading list')">Save to Reading List</button></div>`).join("")}
 </div></section></section></div>`);
}
function guideCheck(i,v,total){const d=store.get("checklist",{});d[i]=v;store.set("checklist",d);
 const n=Object.values(d).filter(Boolean).length;$("#checkcount").textContent=n+" of "+total;$("#checkpct").textContent=Math.round(n/total*100)+"%";$("#checkbar").style.width=(n/total*100)+"%";
 if(v&&n===total)toast("Checklist complete — you are ready, parent")}
function weightFinder(){const w=parseFloat($("#w_lb").value),age=parseFloat($("#w_age").value);const el=$("#w_result");
 if(!w||w<3||w>60){el.innerHTML="Enter a weight between 3 and 60 lb and we will recommend diaper and clothing sizes.";return}
 const r=sizeForWeight(w);const stage=isNaN(age)?"":age<3?"newborn":age<12?"infant":age<36?"toddler":"bigkid";
 el.innerHTML=`<b>For ${w} lb${stage?" · "+STAGES[stage]:""}:</b><ul style="margin:8px 0"><li>Diaper size: <b>${r.diaper}</b></li><li>Clothing size: <b>${r.cloth}</b></li><li>Sleep sack: choose by weight range on the label, never by age alone.</li></ul>
 <div class="row"><a class="btn small" href="shop.html?cat=Diapering">Shop Diapers</a><a class="btn small ghost" href="shop.html?cat=Clothing">Shop Clothing</a></div>`}

let co={promo:null,gift:false};
function pageCheckout(){
 const c=cart();co={promo:null,gift:false};
 if(!c.length){shell(`<div class="wrap"><section class="block"><div class="empty"><div class="big">🧺</div><h1>Your cart is empty</h1><p>Add something soft, then come back to check out.</p><a class="btn" href="shop.html">Shop Bestsellers</a></div></section></div>`);return}
 const me=session();const min=new Date(Date.now()+2*864e5).toISOString().slice(0,10),def=new Date(Date.now()+4*864e5).toISOString().slice(0,10);
 shell(`<div class="wrap"><section class="block"><span class="eyebrow">Checkout</span><h1>Almost nested</h1>
 <div class="grid g2" style="align-items:start"><form id="coform" novalidate onsubmit="return placeOrder(event)">
 <div class="card"><h2>Delivery</h2>
 <div class="grid g2"><div class="field"><label for="c_name">Full name</label><input id="c_name" autocomplete="name" value="${me?esc(me.name):""}"><div class="err" id="e_cname"></div></div>
 <div class="field"><label for="c_email">Email</label><input id="c_email" type="email" autocomplete="email" value="${me?esc(me.email):""}"><div class="err" id="e_cemail"></div></div></div>
 <div class="field"><label for="c_addr">Street address</label><input id="c_addr" autocomplete="street-address"><div class="err" id="e_caddr"></div></div>
 <div class="grid g3"><div class="field"><label for="c_city">City</label><input id="c_city"><div class="err" id="e_ccity"></div></div>
 <div class="field"><label for="c_state">State</label><input id="c_state" maxlength="2"><div class="err" id="e_cstate"></div></div>
 <div class="field"><label for="c_zip">ZIP</label><input id="c_zip" inputmode="numeric"><div class="err" id="e_czip"></div></div></div>
 <div class="field"><label for="c_date">Preferred delivery date</label><input id="c_date" type="date" min="${min}" value="${def}"><div class="err" id="e_cdate"></div></div>
 <label class="check"><input type="checkbox" id="c_saveaddr" checked> Save this address to my account</label></div>

 <div class="card" style="margin-top:18px"><h2>🎁 Gift options</h2>
 <label class="check"><input type="checkbox" id="c_gift" onchange="co.gift=this.checked;coSummary()"> Add gift wrap (+$4.99) with a handwritten card</label>
 <div class="field" style="margin-top:10px"><label for="c_giftmsg">Gift message</label><textarea id="c_giftmsg" rows="2" maxlength="180"></textarea></div></div>

 <div class="card" style="margin-top:18px"><h2>Payment</h2>
 <div class="field"><label for="c_cardname">Name on card</label><input id="c_cardname" autocomplete="cc-name"><div class="err" id="e_ccardname"></div></div>
 <div class="field"><label for="c_card">Card number</label><input id="c_card" inputmode="numeric" autocomplete="cc-number" oninput="fmtCard(this)"><div class="err" id="e_ccard"></div></div>
 <div class="grid g2"><div class="field"><label for="c_exp">Expiry (MM/YY)</label><input id="c_exp" inputmode="numeric" oninput="fmtExp(this)"><div class="err" id="e_cexp"></div></div>
 <div class="field"><label for="c_cvc">Security code</label><input id="c_cvc" inputmode="numeric" maxlength="4"><div class="err" id="e_ccvc"></div></div></div>
 <p class="small muted">🔒 Card details are validated in your browser for this checkout and never stored by TinyNest.</p>
 <button class="btn block" type="submit" style="font-size:1.05rem;padding:15px">Place Order</button></div>
 </form>
 <div><div class="card"><h2>Order summary</h2><div id="coitems"></div>
 <form onsubmit="return applyPromo(event)" novalidate style="margin-top:14px"><div class="row"><input id="promo" aria-label="Promo code" style="flex:1"><button class="btn small sage" type="submit">Apply</button></div>
 <div class="err" id="e_promo"></div><p class="small muted">Try WELCOME10, NEST15 (orders $75+) or FREESHIP.</p></form>
 <div id="cosummary"></div></div>
 <div class="card" style="margin-top:18px"><h3>NestPoints</h3><p class="muted small">You earn 1 point per $1. 100 points = $5 off a future order. Balance updates in your dashboard after checkout.</p></div>
 </div></div></section></div>`);
 coSummary();
}
function fmtCard(el){el.value=el.value.replace(/\D/g,"").slice(0,19).replace(/(\d{4})(?=\d)/g,"$1 ")}
function fmtExp(el){let v=el.value.replace(/\D/g,"").slice(0,4);el.value=v.length>2?v.slice(0,2)+"/"+v.slice(2):v}
function luhn(num){let s=0,alt=false;for(let i=num.length-1;i>=0;i--){let d=+num[i];if(alt){d*=2;if(d>9)d-=9}s+=d;alt=!alt}return num.length>=13&&s%10===0}
function coTotals(){const c=cart();const sub=c.reduce((a,i)=>a+i.price*i.qty,0);
 let discount=0,ship=sub>=50?0:6.95;
 if(co.promo==="WELCOME10")discount=sub*.10;else if(co.promo==="NEST15")discount=sub*.15;else if(co.promo==="FREESHIP")ship=0;
 const gift=co.gift?4.99:0, tax=Math.max(0,sub-discount)*.07, total=Math.max(0,sub-discount)+ship+gift+tax;
 return{sub,discount,ship,gift,tax,total,points:Math.floor(total)}}
function coSummary(){const c=cart(),t=coTotals();
 $("#coitems").innerHTML=c.map(i=>{const p=byId(i.id);return `<div class="citem"><img src="${p.img}" alt="${esc(p.name)}"><div style="flex:1"><b>${p.name}</b><div class="small muted">${i.size} · ${i.color}${i.sub?" · Subscribe & save":""} × ${i.qty}</div></div><b>${money(i.price*i.qty)}</b></div>`}).join("");
 $("#cosummary").innerHTML=`<table style="margin-top:10px">
 <tr><td>Subtotal</td><td style="text-align:right">${money(t.sub)}</td></tr>
 ${t.discount?`<tr><td>Promo ${co.promo}</td><td style="text-align:right;color:var(--good)">−${money(t.discount)}</td></tr>`:""}
 <tr><td>Shipping</td><td style="text-align:right">${t.ship?money(t.ship):"Free"}</td></tr>
 ${t.gift?`<tr><td>Gift wrap & card</td><td style="text-align:right">${money(t.gift)}</td></tr>`:""}
 <tr><td>Estimated tax (7%)</td><td style="text-align:right">${money(t.tax)}</td></tr>
 <tr><th>Total</th><th style="text-align:right">${money(t.total)}</th></tr></table>
 <p class="small muted">You will earn <b>${t.points} NestPoints</b> with this order.</p>`}
function applyPromo(e){e.preventDefault();const code=$("#promo").value.trim().toUpperCase();const t=coTotals();
 if(!code){fieldErr("promo","Enter a promo code.");return false}
 if(code==="NEST15"&&t.sub<75){fieldErr("promo","NEST15 applies to orders of $75 or more — your subtotal is "+money(t.sub)+".");return false}
 if(!["WELCOME10","NEST15","FREESHIP"].includes(code)){fieldErr("promo","That code is not active. Check the spelling and try again.");return false}
 fieldErr("promo","");co.promo=code;coSummary();toast("Promo "+code+" applied");return false}
function placeOrder(e){e.preventDefault();let ok=true;const v=id=>$("#"+id).value.trim();
 ok=fieldErr("cname",v("c_name")?"":"Please add your full name.")&&ok;
 ok=fieldErr("cemail",emailOk(v("c_email"))?"":"Please enter a valid email for your receipt.")&&ok;
 ok=fieldErr("caddr",v("c_addr")?"":"Please add your street address.")&&ok;
 ok=fieldErr("ccity",v("c_city")?"":"City is required.")&&ok;
 ok=fieldErr("cstate",/^[A-Za-z]{2}$/.test(v("c_state"))?"":"Use the 2-letter state code.")&&ok;
 ok=fieldErr("czip",/^\d{5}(-\d{4})?$/.test(v("c_zip"))?"":"Enter a valid ZIP code.")&&ok;
 ok=fieldErr("cdate",v("c_date")?"":"Choose a delivery date.")&&ok;
 ok=fieldErr("ccardname",v("c_cardname")?"":"Name on card is required.")&&ok;
 const card=v("c_card").replace(/\s/g,"");
 ok=fieldErr("ccard",luhn(card)?"":"That card number does not look complete — check the digits.")&&ok;
 const exp=v("c_exp");let expOk=/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp);
 if(expOk){const[mm,yy]=exp.split("/").map(Number);expOk=new Date(2000+yy,mm,0)>new Date()}
 ok=fieldErr("cexp",expOk?"":"Enter a future expiry as MM/YY.")&&ok;
 ok=fieldErr("ccvc",/^\d{3,4}$/.test(v("c_cvc"))?"":"Enter the 3–4 digit security code.")&&ok;
 if(!ok){toast("A few fields need attention before we can place the order");return false}
 const t=coTotals(),c=cart();
 const order={no:"TN-"+Date.now().toString(36).toUpperCase(),date:Date.now(),items:c,total:t.total,points:t.points,promo:co.promo,
  gift:co.gift?{wrap:true,msg:v("c_giftmsg")}:null,delivery:v("c_date"),email:v("c_email"),name:v("c_name"),
  address:[v("c_addr"),v("c_city"),v("c_state").toUpperCase(),v("c_zip")].join(", "),status:"Preparing"};
 const orders=store.get("orders",[]);orders.unshift(order);store.set("orders",orders);
 store.set("points",store.get("points",0)+t.points);
 if($("#c_saveaddr").checked){const a=store.get("addresses",[]);if(!a.includes(order.address)){a.push(order.address);store.set("addresses",a)}}
 store.set("cart",[]);paintCounts();renderDrawer();
 shell(`<div class="wrap"><section class="block"><div class="card" style="max-width:720px;margin:0 auto;text-align:center">
 <div style="font-size:3.2rem">🪺</div><h1>Order confirmed — thank you, ${esc(order.name.split(" ")[0])}</h1>
 <p class="lead">Order <b>${order.no}</b> is being prepared with care.</p>
 <table style="text-align:left"><tr><th>Delivery estimate</th><td>${new Date(order.delivery+"T12:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})}</td></tr>
 <tr><th>Deliver to</th><td>${esc(order.address)}</td></tr>
 <tr><th>Receipt</th><td>${esc(order.email)}</td></tr>
 <tr><th>Total</th><td><b>${money(order.total)}</b></td></tr>
 <tr><th>NestPoints earned</th><td><b>${order.points} points</b> (balance ${store.get("points",0)})</td></tr>
 ${order.gift?`<tr><th>Gift</th><td>Wrapped with your card${order.gift.msg?": “"+esc(order.gift.msg)+"”":""}</td></tr>`:""}</table>
 <div style="text-align:left;margin-top:14px">${order.items.map(i=>`<div class="citem"><img src="${byId(i.id).img}" alt=""><div style="flex:1"><b>${byId(i.id).name}</b><div class="small muted">${i.size} · ${i.color} × ${i.qty}</div></div><b>${money(i.price*i.qty)}</b></div>`).join("")}</div>
 <div class="row" style="justify-content:center;margin-top:20px"><a class="btn" href="dashboard.html">View in My Account</a><a class="btn ghost" href="shop.html">Keep Shopping</a></div>
 </div></section></div>`);
 window.scrollTo(0,0);return false}

function authShell(title,sub,body){shell(`<div class="wrap"><div class="auth"><div class="card">
<div style="text-align:center"><span style="font-size:2.4rem">🪺</span><h1 style="font-size:2rem">${title}</h1><p class="muted">${sub}</p></div>${body}</div></div></div>`)}
function pageLogin(){const me=session();if(me){location.href="dashboard.html";return}
 authShell("Welcome back","Sign in for orders, registry, subscriptions and NestPoints.",`
 <form onsubmit="return doLogin(event)" novalidate>
 <div class="field"><label for="l_email">Email</label><input id="l_email" type="email" autocomplete="email"><div class="err" id="e_lemail"></div></div>
 <div class="field"><label for="l_pw">Password</label><input id="l_pw" type="password" autocomplete="current-password"><div class="err" id="e_lpw"></div></div>
 <button class="btn block" type="submit">Sign In</button></form>
 <p class="small" style="text-align:center;margin-top:14px"><a href="forgot.html">Forgot your password?</a> · New to TinyNest? <a href="signup.html">Create an account</a></p>`)}
function doLogin(e){e.preventDefault();const email=$("#l_email").value.trim().toLowerCase(),pw=$("#l_pw").value;let ok=true;
 ok=fieldErr("lemail",emailOk(email)?"":"Enter the email you signed up with.")&&ok;
 ok=fieldErr("lpw",pw?"":"Enter your password.")&&ok;if(!ok)return false;
 const u=users().find(x=>x.email===email);
 if(!u||u.hash!==hashPw(pw,u.salt)){fieldErr("lpw","Email or password does not match our records. Try again or reset your password.");return false}
 store.set("session",{name:u.name,email:u.email});toast("Welcome back, "+u.name.split(" ")[0]);location.href="dashboard.html";return false}
function pageSignup(){const me=session();if(me){location.href="dashboard.html";return}
 authShell("Join TinyNest","Stage-based sizing, registry tools and NestPoints from your first order.",`
 <form onsubmit="return doSignup(event)" novalidate>
 <div class="field"><label for="su_name">Full name</label><input id="su_name" autocomplete="name"><div class="err" id="e_suname"></div></div>
 <div class="field"><label for="su_email">Email</label><input id="su_email" type="email" autocomplete="email"><div class="err" id="e_suemail"></div></div>
 <div class="field"><label for="su_pw">Password (8+ characters)</label><input id="su_pw" type="password" autocomplete="new-password"><div class="err" id="e_supw"></div></div>
 <div class="field"><label for="su_child">Child's name or nickname (optional)</label><input id="su_child"></div>
 <div class="field"><label for="su_date">Baby's due date or birth date</label><input id="su_date" type="date"><div class="err" id="e_sudate"></div>
 <p class="small muted">We use this only to recommend the right stage, sizes and milestones.</p></div>
 <button class="btn block" type="submit">Create My Account</button></form>
 <p class="small" style="text-align:center;margin-top:14px">Already have an account? <a href="login.html">Sign in</a></p>`)}
function doSignup(e){e.preventDefault();const name=$("#su_name").value.trim(),email=$("#su_email").value.trim().toLowerCase(),pw=$("#su_pw").value,date=$("#su_date").value;let ok=true;
 ok=fieldErr("suname",name?"":"Please add your name.")&&ok;
 ok=fieldErr("suemail",emailOk(email)?"":"Please enter a valid email.")&&ok;
 ok=fieldErr("supw",pw.length>=8?"":"Password needs at least 8 characters.")&&ok;
 ok=fieldErr("sudate",date?"":"Add a due date or birth date so we can size recommendations.")&&ok;if(!ok)return false;
 const us=users();if(us.some(x=>x.email===email)){fieldErr("suemail","An account with this email already exists — sign in instead.");return false}
 const salt=Math.random().toString(36).slice(2,12);
 us.push({name,email,salt,hash:hashPw(pw,salt),child:$("#su_child").value.trim(),childDate:date,joined:Date.now()});
 store.set("users",us);store.set("session",{name,email});
 toast("Welcome to TinyNest, "+name.split(" ")[0]+" — 50 NestPoints added");store.set("points",store.get("points",0)+50);
 location.href="dashboard.html";return false}
let resetState=null;
function pageForgot(){authShell("Reset your password","We will show a reset code here to verify it is you.",`
 <div id="forgotbox"><form onsubmit="return forgotStep1(event)" novalidate>
 <div class="field"><label for="f_email">Account email</label><input id="f_email" type="email" autocomplete="email"><div class="err" id="e_femail"></div></div>
 <button class="btn block" type="submit">Send Reset Code</button></form>
 <p class="small" style="text-align:center;margin-top:14px"><a href="login.html">Back to sign in</a></p></div>`)}
function forgotStep1(e){e.preventDefault();const email=$("#f_email").value.trim().toLowerCase();
 if(!emailOk(email)){fieldErr("femail","Enter the email on your account.");return false}
 if(!users().some(x=>x.email===email)){fieldErr("femail","No account uses that email yet — check it or create an account.");return false}
 const code=String(Math.floor(100000+Math.random()*900000));resetState={email,code};
 toast("Your TinyNest reset code is "+code);
 $("#forgotbox").innerHTML=`<p class="muted">Enter the 6-digit code we just showed you, then choose a new password.</p>
 <form onsubmit="return forgotStep2(event)" novalidate>
 <div class="field"><label for="f_code">Reset code</label><input id="f_code" inputmode="numeric" maxlength="6"><div class="err" id="e_fcode"></div></div>
 <div class="field"><label for="f_pw">New password (8+ characters)</label><input id="f_pw" type="password" autocomplete="new-password"><div class="err" id="e_fpw"></div></div>
 <button class="btn block" type="submit">Set New Password</button></form>`;return false}
function forgotStep2(e){e.preventDefault();let ok=true;
 ok=fieldErr("fcode",$("#f_code").value.trim()===resetState.code?"":"That code does not match — check and try again.")&&ok;
 ok=fieldErr("fpw",$("#f_pw").value.length>=8?"":"Password needs at least 8 characters.")&&ok;if(!ok)return false;
 const us=users(),u=us.find(x=>x.email===resetState.email);
 u.salt=Math.random().toString(36).slice(2,12);u.hash=hashPw($("#f_pw").value,u.salt);store.set("users",us);
 toast("Password updated — sign in with your new password");location.href="login.html";return false}
function signOut(){store.set("session",null);toast("Signed out — see you soon");location.href="index.html"}

function pageDashboard(){
 const me=session();
 if(!me){shell(`<div class="wrap"><section class="block"><div class="empty"><div class="big">👤</div><h1>Sign in to your nest</h1>
 <p>Orders, registry, subscriptions, wishlist and NestPoints live here.</p>
 <div class="row" style="justify-content:center"><a class="btn" href="login.html">Sign In</a><a class="btn ghost" href="signup.html">Create Account</a></div>
 ${wish().length?`<h2 style="margin-top:34px">Your wishlist</h2><div class="grid g4" style="text-align:left">${wish().map(id=>pcard(byId(id))).join("")}</div>`:""}
 </div></section></div>`);return}
 const u=users().find(x=>x.email===me.email)||{name:me.name,email:me.email};
 const stage=stageFromDate(u.childDate), orders=store.get("orders",[]), reg=store.get("registry",null),
 subs=store.get("subs",[]).filter(s=>s.status!=="cancelled"), points=store.get("points",0), addrs=store.get("addresses",[]);
 const tier=points>=500?"Golden Nest":points>=200?"Cozy Nest":"Little Nest";
 const recs=stage?P.filter(p=>p.stages.includes(stage)).sort((a,b)=>b.rating-a.rating).slice(0,4):[];
 shell(`<div class="wrap"><section class="block"><span class="eyebrow">My account</span><h1>Hello, ${esc(u.name.split(" ")[0])}</h1>
 <div class="grid g4">
 <div class="stat"><b>${orders.length}</b>Orders placed</div>
 <div class="stat"><b>${points}</b>NestPoints · ${tier}</div>
 <div class="stat"><b>${wish().length}</b>Wishlist items</div>
 <div class="stat"><b>${subs.length}</b>Active subscriptions</div></div>

 <div class="grid g2" style="margin-top:20px;align-items:start">
 <div class="card"><h2>👶 Child profile</h2>
 ${u.childDate?`<p><b>${esc(u.child||"Your little one")}</b> · ${new Date(u.childDate)>new Date()?"Due":"Born"} ${new Date(u.childDate+"T12:00").toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}</p>
 <p>Current stage: <span class="pill"><b>${STAGES[stage]}</b></span></p>
 <p class="muted small">Size guidance for this stage: ${stage==="expecting"?"stock newborn + size 1 diapers and 0–3m clothing":stage==="newborn"?"diapers newborn–size 1 · clothing 0–3m":stage==="infant"?"diapers size 2–3 · clothing 3–12m":stage==="toddler"?"diapers size 4–5 · clothing 12m–3T":"clothing 3T+ · big-kid play and books"}.</p>`
 :`<p class="muted">Add your baby's due date or birth date for stage recommendations.</p>`}
 <form onsubmit="return saveChild(event)" novalidate><div class="grid g2">
 <div class="field"><label for="d_child">Child's name</label><input id="d_child" value="${esc(u.child||"")}"></div>
 <div class="field"><label for="d_date">Due / birth date</label><input id="d_date" type="date" value="${u.childDate||""}"><div class="err" id="e_ddate"></div></div></div>
 <button class="btn small sage" type="submit">Save Child Profile</button></form></div>

 <div class="card"><h2>⭐ NestPoints</h2><p><b style="font-size:1.6rem">${points} points</b> · ${tier} tier</p>
 <div class="progress"><i style="width:${Math.min(100,points/500*100)}%"></i></div>
 <p class="small muted">${points>=500?"Top tier — free express shipping and early access to new collections.":(500-points)+" points to Golden Nest: free express shipping and early access."}<br>100 points = $5 off. Earn 1 point per $1, double on Diaper Club boxes.</p>
 <h3 style="margin-top:16px">Profile</h3><p class="small"><b>${esc(u.name)}</b><br>${esc(u.email)}<br><span class="muted">Member since ${u.joined?new Date(u.joined).toLocaleDateString("en-US",{month:"long",year:"numeric"}):"2026"}</span></p>
 <button class="btn small ghost" onclick="signOut()">Sign Out</button></div></div>

 ${recs.length?`<section class="block"><h2>Recommended for ${STAGES[stage]}</h2><div class="grid g4">${recs.map(pcard).join("")}</div></section>`:""}

 <div class="grid g2" style="align-items:start">
 <div class="card"><h2>📦 Orders</h2>${orders.length?orders.map(o=>`<div style="border-bottom:1px solid var(--line);padding:12px 0">
 <div class="row"><b>${o.no}</b><span class="pill">${o.status}</span><span class="sp"></span><b>${money(o.total)}</b></div>
 <div class="small muted">${new Date(o.date).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})} · delivery ${o.delivery} · +${o.points} points</div>
 <div class="small">${o.items.map(i=>byId(i.id).name+" ×"+i.qty).join(", ")}</div>
 <button class="btn small ghost" style="margin-top:7px" onclick="reorder('${o.no}')">Reorder These Items</button></div>`).join("")
 :`<p class="muted">No orders yet.</p><a class="btn small" href="shop.html">Start Shopping</a>`}</div>

 <div>
 <div class="card"><h2>🎁 Registry</h2>${reg?`<p><b>${esc(reg.p1)}${reg.p2?" & "+esc(reg.p2):""}</b> · code <b>${reg.code}</b><br>
 <span class="muted small">${reg.items.reduce((a,i)=>a+Math.min(i.received,i.wanted),0)} of ${reg.items.reduce((a,i)=>a+i.wanted,0)} gifts received · due ${reg.due}</span></p>
 <a class="btn small" href="registry.html">Manage Registry</a>`:`<p class="muted">No registry yet — build one in ten minutes.</p><a class="btn small" href="registry.html">Create Registry</a>`}</div>
 <div class="card" style="margin-top:18px"><h2>📦 Subscriptions</h2>${subs.length?subs.map(s=>`<p class="small"><b>${byId(s.pid).name}</b> · ${s.size} · every ${s.freq} weeks · ${s.status}<br><span class="muted">Next box ${new Date(s.next).toLocaleDateString("en-US",{month:"long",day:"numeric"})}</span></p>`).join(""):`<p class="muted">No active subscriptions.</p>`}
 <a class="btn small sage" href="subscriptions.html">Manage Diaper Club</a></div>
 <div class="card" style="margin-top:18px"><h2>🏠 Saved addresses</h2>${addrs.length?addrs.map((a,i)=>`<div class="row small" style="padding:6px 0;border-bottom:1px solid var(--line)"><span style="flex:1">${esc(a)}</span><button class="linkbtn" onclick="removeAddr(${i})">Remove</button></div>`).join(""):`<p class="muted small">Addresses you save at checkout appear here.</p>`}</div>
 </div></div>

 <section class="block" id="wishlist"><h2>♥ Wishlist</h2>${wish().length?`<div class="grid g4">${wish().map(id=>pcard(byId(id))).join("")}</div>`:`<div class="empty"><div class="big">♥</div><p>Tap the heart on any product to save it here.</p><a class="btn" href="shop.html">Browse Products</a></div>`}</section>
 </section></div>`);
}
function saveChild(e){e.preventDefault();const d=$("#d_date").value;if(!d){fieldErr("ddate","Choose a due date or birth date.");return false}
 const us=users(),me=session(),u=us.find(x=>x.email===me.email);u.child=$("#d_child").value.trim();u.childDate=d;store.set("users",us);
 toast("Child profile saved — recommendations updated");pageDashboard();return false}
function reorder(no){const o=store.get("orders",[]).find(x=>x.no===no);if(!o)return;o.items.forEach(i=>{const c=cart();const ex=c.find(x=>x.key===i.key);if(ex)ex.qty+=i.qty;else c.push({...i});store.set("cart",c)});paintCounts();renderDrawer();toast("Order "+no+" added back to your cart");openDrawer()}
function removeAddr(i){const a=store.get("addresses",[]);a.splice(i,1);store.set("addresses",a);toast("Address removed");pageDashboard()}

function pageAbout(){shell(`<div class="wrap"><section class="block">
<div class="hero"><div><span class="eyebrow">About TinyNest</span><h1>Built by parents who have been up at 3 a.m. too</h1>
<p class="lead">TinyNest began in 2019 when our founder could not find a sleep sack that zipped both ways or diapers that survived the night. Today we design essentials for every stage — and test every one with real families before it reaches your nursery.</p>
<div class="pillrow"><span class="pill">48,000+ families</span><span class="pill">4.8 average rating</span><span class="pill">Carbon-neutral shipping</span></div>
<a class="btn" href="shop.html">Shop the Collection</a></div>
<div class="photo"><img src="images/3662849.jpg" alt="Parents smiling with their baby"></div></div>
<div class="grid g4">
${[["2019","Founded by two new parents"],["30","Stage-tested essentials"],["92%","Of parents reorder within 6 months"],["90 days","Returns, even washed"]].map(x=>`<div class="stat"><b>${x[0]}</b>${x[1]}</div>`).join("")}</div>
<section class="block"><h2>How we make things</h2><div class="grid g3">
${[["🧪","Safety before softness","Every product meets or exceeds ASTM, JPMA and federal standards where they apply, and care formulas are reviewed with pediatric specialists."],
["🌿","Materials we can trace","GOTS-certified organic cotton, FSC beechwood and OEKO-TEX fabrics — with supplier names published on each product page."],
["♻️","Made to hand down","Reinforced seams, replaceable parts and a take-back program that refurbishes gear for family shelters."]].map(x=>`<div class="card"><div style="font-size:2rem">${x[0]}</div><h3>${x[1]}</h3><p class="muted">${x[2]}</p></div>`).join("")}</div></section>
<section class="block"><div class="promo sage"><img src="images/4473870.jpg" alt="Family laughing together in bed"><div>
<h2>Our promise to tired parents</h2><p>If something does not work for your baby — wrong size, wrong fit, wrong week — return it within 90 days for a full refund. No receipts, no interrogation, no restocking fees. Parenting is hard enough.</p>
<div class="row"><a class="btn sage" href="faq.html">Shipping & Returns</a><a class="btn ghost" href="contact.html">Talk to Us</a></div></div></div></section>
</section></div>`)}
function pageContact(){shell(`<div class="wrap"><section class="block"><span class="eyebrow">Contact</span><h1>We are parents too — ask us anything</h1>
<div class="grid g2" style="align-items:start"><div class="card"><h2>Send a message</h2>
<form onsubmit="return contactSubmit(event)" novalidate>
<div class="field"><label for="ct_name">Your name</label><input id="ct_name" autocomplete="name"><div class="err" id="e_ctname"></div></div>
<div class="field"><label for="ct_email">Email</label><input id="ct_email" type="email" autocomplete="email"><div class="err" id="e_ctemail"></div></div>
<div class="field"><label for="ct_topic">Topic</label><select id="ct_topic"><option>Order help</option><option>Registry</option><option>Diaper Club subscription</option><option>Sizing advice</option><option>Returns</option><option>Something else</option></select></div>
<div class="field"><label for="ct_msg">Message</label><textarea id="ct_msg" rows="5"></textarea><div class="err" id="e_ctmsg"></div></div>
<button class="btn block" type="submit">Send Message</button>
<p class="small muted">We reply within one business day, usually much faster.</p></form></div>
<div><div class="card"><h2>Visit a TinyNest store</h2>
${[["Austin — South Lamar","1200 S Lamar Blvd, Austin, TX 78704","Mon–Sat 9–8 · Sun 10–6","Registry studio & car-seat checks Saturdays"],
["Chicago — Lincoln Park","2144 N Halsted St, Chicago, IL 60614","Mon–Sat 9–8 · Sun 10–6","Nursing lounge & stroller test track"],
["Seattle — Ballard","5319 Ballard Ave NW, Seattle, WA 98107","Mon–Sat 9–7 · Sun 10–6","New-parent classes every Thursday"]].map(s=>`<div style="border-bottom:1px solid var(--line);padding:12px 0"><b>${s[0]}</b><div class="small muted">${s[1]}<br>${s[2]}<br>${s[3]}</div>
<button class="linkbtn" onclick="toast('Directions to ${s[0]} sent — see you soon')">Get Directions</button></div>`).join("")}
<p style="margin-top:14px">📞 <a href="tel:+18008469637">1-800-TINY-NEST</a> · ✉️ <a href="mailto:hello@tinynest.example">hello@tinynest.example</a></p></div>
<img src="images/6393027.jpg" alt="Parent holding baby at home" style="border-radius:24px;height:260px;width:100%;object-fit:cover;margin-top:18px"></div>
</div></section></div>`)}
function contactSubmit(e){e.preventDefault();let ok=true;
 ok=fieldErr("ctname",$("#ct_name").value.trim()?"":"Please add your name.")&&ok;
 ok=fieldErr("ctemail",emailOk($("#ct_email").value.trim())?"":"Please enter a valid email so we can reply.")&&ok;
 ok=fieldErr("ctmsg",$("#ct_msg").value.trim().length>=10?"":"Tell us a little more (at least 10 characters).")&&ok;
 if(!ok)return false;
 const msgs=store.get("messages",[]);msgs.push({name:$("#ct_name").value.trim(),email:$("#ct_email").value.trim(),topic:$("#ct_topic").value,msg:$("#ct_msg").value.trim(),at:Date.now()});store.set("messages",msgs);
 toast("Message sent — we will reply within one business day");e.target.reset();return false}
function pageFaq(){
 const faqs=[["How fast is shipping, and what does it cost?","Orders placed by 2 p.m. CT ship the same business day. Standard delivery takes 2–4 business days and is free over $50 (otherwise $6.95). Registry orders ship free over $35, and Diaper Club boxes always ship free."],
 ["What is your return policy?","90 days, even washed or worn, with a full refund to your original payment method. Registry gifts can be returned without a receipt for store credit. Car seats involved in any crash should never be reused — contact us and we will help with replacement options."],
 ["How does the baby registry work?","Create a registry, pick a stage, and we generate a checklist plus starter items. Share your code (like NEST-AB123) with family. Guests enter the code in the guest view, see what is still needed, and mark gifts purchased so nothing arrives twice. After your due date you get 15% off anything remaining."],
 ["How does the Diaper & Essentials Club work?","Pick a product, size and frequency (every 2, 4 or 6 weeks) and save 15% on every box. We remind you 3 days before each shipment, suggest sizing up based on baby's weight, and you can pause, skip or cancel anytime from your account — no fees, no phone call required."],
 ["Which promo codes can I use?","WELCOME10 takes 10% off your first order, NEST15 takes 15% off orders of $75 or more, and FREESHIP removes shipping on any order. One code per order; codes do not stack with the registry completion discount."],
 ["How do NestPoints work?","Earn 1 point per $1 spent (double on Diaper Club boxes) and 50 points for creating an account. 100 points = $5 off. Tiers: Little Nest, Cozy Nest at 200 points, and Golden Nest at 500 points with free express shipping."],
 ["Are your materials safe for newborn skin?","Yes. Clothing uses GOTS-certified organic cotton and OEKO-TEX fabrics with no flame retardants. Care products are fragrance-free options reviewed with pediatric specialists, and sleep products meet ASTM and JPMA standards."],
 ["How do I choose the right diaper or clothing size?","Use the weight finder on our Guides page. If baby is between sizes, size up — a roomy diaper leaks less than a snug one, and clothing with a little growing room lasts the season."]];
 shell(`<div class="wrap"><section class="block" style="max-width:820px;margin:0 auto"><span class="eyebrow">Help center</span><h1>Frequently asked questions</h1>
 <div class="accordion">${faqs.map((f,i)=>`<div class="item ${i===0?"open":""}"><button class="q" onclick="this.parentElement.classList.toggle('open')">${f[0]}<span>▾</span></button><div class="a">${f[1]}</div></div>`).join("")}</div>
 <div class="card" style="text-align:center;margin-top:22px"><h3>Still wondering?</h3><p class="muted">Our parent support team replies within one business day.</p><a class="btn" href="contact.html">Contact Us</a></div>
 </section></div>`)}
const routes={index:pageHome,shop:pageShop,product:pageProduct,registry:pageRegistry,subscriptions:pageSubscriptions,guides:pageGuides,checkout:pageCheckout,login:pageLogin,signup:pageSignup,forgot:pageForgot,dashboard:pageDashboard,about:pageAbout,contact:pageContact,faq:pageFaq};
document.addEventListener("DOMContentLoaded",()=>{(routes[document.body.dataset.page]||pageHome)()});
