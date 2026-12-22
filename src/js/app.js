let config = null, cat = "all", query = "", cart = [], current = null;
const subtotal = () => cart.reduce((s, i) => s + i.price * i.qty, 0);
function totalOrder() {
const t = document.getElementById("order-type").value;
return subtotal() + (t === "delivery" ? Number(config.store.deliveryFee || 0) : 0);
}
function renderHeader() {
document.title = `${config.store.name} • Cardápio`;
document.getElementById("store-name").textContent = config.store.name;
document.getElementById("top-brand").textContent = config.store.name; document.getElementById("store-tagline").textContent = config.store.tagline || ""; document.getElementById("store-hours").textContent = config.store.openHours || ""; document.getElementById("store-address").textContent = config.store.address || ""; if (config.store.heroImage) document.getElementById("hero-bg").src = config.store.heroImage;
if (!config.store.panelEnabled) document.getElementById("panel-link").classList.add("hidden");
}
function renderChips() {
const box = document.getElementById("category-chips");
box.innerHTML = `<button class="chip ${cat==="all"?"active":""}" data-cat="all">Todos</button>` +
config.categories.map((c) => `<button class="chip ${cat===c.id?"active":""}" data-cat="${c.id}">${c.label}</button>`).join("");
box.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => { cat = b.dataset.cat; renderChips(); renderProducts(); }));
}
function renderFeatured() {
const top = [...config.products].filter((p) => p.available).map((p) => ({ p, s: getItemOrderCount(p.id) * 10 + (p.featured ? 5 : 0) }))
.filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 4).map((x) => x.p);
const sec = document.getElementById("featured-section");
if (!top.length || query.trim()) { sec.classList.add("hidden"); return; }
sec.classList.remove("hidden");
const list = document.getElementById("featured-list");
list.innerHTML = top.map((p) => `<article class="featured-card" data-id="${p.id}"><img src="${p.image}" alt="${p.name}"><div class="featured-body"><span class="badge">${getItemOrderCount(p.id) ? getItemOrderCount(p.id)+" pedido(s)" : "Mais pedido"}</span><div><strong>${p.name}</strong></div><div style="color:var(--accent);font-weight:700;margin-top:4px;">${formatMoney(p.price)}</div></div></article>`).join("");
list.querySelectorAll(".featured-card").forEach((el) => el.addEventListener("click", () => openModal(el.dataset.id)));
}
function renderProducts() {
const q = query.trim().toLowerCase();
const list = config.products.filter((p) => (cat === "all" || p.category === cat) && (!q || p.name.toLowerCase().includes(q) || p.ingredients.toLowerCase().includes(q)));
const grid = document.getElementById("product-grid");
grid.innerHTML = list.map((p) => `<article class="product-card ${p.available?"":"unavailable"}" data-id="${p.id}"><img src="${p.image}" alt="${p.name}"><div style="flex:1"><div><strong>${p.name}</strong></div><div class="product-desc">${p.ingredients}</div><div class="product-bottom"><strong>${formatMoney(p.price)}</strong><button class="add-btn" type="button" data-add="${p.id}">${p.available?"Adicionar":"Esgotado"}</button></div></div></article>`).join("");
grid.querySelectorAll(".product-card").forEach((el) => el.addEventListener("click", (e) => {
if (e.target.dataset.add) { e.stopPropagation(); addCart(e.target.dataset.add, ""); return; }
openModal(el.dataset.id);
}));
}
function openModal(id) {
current = config.products.find((p) => p.id === id);
if (!current) return;
document.getElementById("modal-img").src = current.image;
document.getElementById("modal-name").textContent = current.name;
document.getElementById("modal-price").textContent = formatMoney(current.price);
document.getElementById("modal-ingredients").textContent = current.ingredients;
document.getElementById("modal-note").value = "";
document.getElementById("product-modal").classList.remove("hidden");
}
function addCart(id, note) {
const p = config.products.find((x) => x.id === id);
if (!p || !p.available) return;
const n = note.trim();
const ex = cart.find((i) => i.id === p.id && i.note === n);
if (ex) ex.qty += 1; else cart.push({ id:p.id, name:p.name, price:p.price, qty:1, note:n });
updateBar(); showToast(`${p.name} adicionado`);
}
function updateBar() {
const qty = cart.reduce((s, i) => s + i.qty, 0);
const bar = document.getElementById("cart-bar");
if (!qty) { bar.classList.add("hidden"); return; }
bar.classList.remove("hidden");
document.getElementById("cart-count").textContent = `${qty} item(ns)`;
document.getElementById("cart-bar-total").textContent = formatMoney(subtotal());
}
function renderCart() {
const box = document.getElementById("cart-items");
box.innerHTML = cart.length ? cart.map((i, idx) => `<div class="cart-item"><div><strong>${i.name}</strong>${i.note?`<div class="section-subtitle">Obs: ${i.note}</div>`:""}</div><div style="display:flex;gap:6px;align-items:center"><button class="qty-btn" data-d="${idx}">-</button><span>${i.qty}</span><button class="qty-btn" data-i="${idx}">+</button></div></div>`).join("") : `<div class="section-subtitle">Carrinho vazio.</div>`;
box.querySelectorAll("[data-d]").forEach((b) => b.onclick = () => { cart[b.dataset.d].qty -= 1; if (!cart[b.dataset.d].qty) cart.splice(b.dataset.d,1); updateBar(); renderCart(); });
box.querySelectorAll("[data-i]").forEach((b) => b.onclick = () => { cart[b.dataset.i].qty += 1; updateBar(); renderCart(); });
const t = document.getElementById("order-type").value;
document.getElementById("address-group").classList.toggle("hidden", t === "retirada");
document.getElementById("address-label").textContent = t === "mesa" ? "Número da mesa" : "Endereço de entrega";
document.getElementById("fee-row").classList.toggle("hidden", t !== "delivery");
const pay = document.getElementById("payment-method").value;
document.getElementById("pix-box").classList.toggle("hidden", pay !== "Pix");
document.getElementById("pix-key-text").textContent = config.store.pixKey;
document.getElementById("summary-subtotal").textContent = formatMoney(subtotal());
document.getElementById("summary-fee").textContent = formatMoney(config.store.deliveryFee);
document.getElementById("summary-total").textContent = formatMoney(totalOrder());
}
async function finishOrder() {
if (!cart.length) return;
const t = document.getElementById("order-type").value;
const loc = document.getElementById("customer-location").value.trim();
if (t === "delivery" && !loc) { showToast("Informe o endereço"); return; }
const fee = t === "delivery" ? Number(config.store.deliveryFee || 0) : 0;
const order = { id:String(Math.floor(1000+Math.random()*9000)), createdAt:new Date().toISOString(), status:"novo", type:t, location:loc, customerName:document.getElementById("customer-name").value.trim(), payment:document.getElementById("payment-method").value, fee, total:subtotal()+fee, items:cart.map((x)=>({...x})) };
await registerOrder(config.store, order);
renderFeatured();
const msg = [`*Pedido #${order.id} — ${config.store.name}*`, ...order.items.map((i)=>`• ${i.qty}x ${i.name}${i.note?` (${i.note})`:""}`), `Tipo: ${t}`, loc?`Local/Mesa: ${loc}`:"", `Pagamento: ${order.payment}`, `*Total: ${formatMoney(order.total)}*`].filter(Boolean).join("\n");
window.open(`https://wa.me/${config.store.whatsapp.replace(/\D/g,"")}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
cart = []; updateBar(); document.getElementById("cart-modal").classList.add("hidden");
}
(async function init(){
config = await loadStoreConfig();
renderHeader(); renderChips(); renderFeatured(); renderProducts();
document.getElementById("search-input").oninput = (e) => { query = e.target.value; renderFeatured(); renderProducts(); };
document.getElementById("close-product-modal").onclick = () => document.getElementById("product-modal").classList.add("hidden");
document.getElementById("modal-add-btn").onclick = () => { if (current) { addCart(current.id, document.getElementById("modal-note").value); document.getElementById("product-modal").classList.add("hidden"); } };
document.getElementById("cart-bar").onclick = () => { renderCart(); document.getElementById("cart-modal").classList.remove("hidden"); };
document.getElementById("close-cart-modal").onclick = () => document.getElementById("cart-modal").classList.add("hidden");
document.getElementById("order-type").onchange = renderCart;
document.getElementById("payment-method").onchange = renderCart;
document.getElementById("copy-pix-btn").onclick = async () => { await navigator.clipboard.writeText(config.store.pixKey); showToast("Pix copiado"); };
document.getElementById("finish-order-btn").onclick = finishOrder;
})();

window.addEventListener("scroll", () => {
  const bar = document.getElementById("topbar");
  if (bar) bar.classList.toggle("scrolled", window.scrollY > 36);
}, { passive: true });

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

function bindReveal() {
  document.querySelectorAll(".reveal-item, .product-card, .featured-card").forEach((el, idx) => {
    if (!el.classList.contains("reveal-item")) el.classList.add("reveal-item");
    el.style.transitionDelay = `${Math.min(idx % 6, 4) * 45}ms`;
    revealObserver.observe(el);
  });
}

setTimeout(bindReveal, 120);
const gridEl = document.getElementById("product-grid");
if (gridEl) new MutationObserver(() => bindReveal()).observe(gridEl, { childList: true });
