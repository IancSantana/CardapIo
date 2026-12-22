const STORAGE_KEYS = { orders:"cardapiozap_orders_v1", stats:"cardapiozap_item_stats_v1", overrides:"cardapiozap_product_overrides_v1" };
function formatMoney(v) { return Number(v || 0).toLocaleString("pt-BR", { style:"currency", currency:"BRL" }); }
function readJson(k, f) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : f; } catch { return f; } }
function writeJson(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
function getItemOrderCount(id) { return Number(readJson(STORAGE_KEYS.stats, {})[id] || 0); }
function showToast(msg) {
const el = document.getElementById("toast");
if (!el) return;
el.textContent = msg;
el.classList.remove("hidden");
clearTimeout(window.__t);
window.__t = setTimeout(() => el.classList.add("hidden"), 2200);
}
async function loadStoreConfig() {
const res = await fetch("./config/store.json", { cache:"no-store" });
if (!res.ok) throw new Error("config/store.json");
const data = await res.json();
const ov = readJson(STORAGE_KEYS.overrides, {});
data.products = data.products.map((p) => ov[p.id] ? { ...p, ...ov[p.id] } : p);
return data;
}
async function registerOrder(store, order) {
if (!store.panelEnabled) return;
const orders = readJson(STORAGE_KEYS.orders, []);
orders.unshift(order);
writeJson(STORAGE_KEYS.orders, orders.slice(0, 200));
const stats = readJson(STORAGE_KEYS.stats, {});
order.items.forEach((i) => { stats[i.id] = Number(stats[i.id] || 0) + Number(i.qty || 1); });
writeJson(STORAGE_KEYS.stats, stats);
if (store.apiEndpoint) {
const c = new AbortController();
const id = setTimeout(() => c.abort(), 2500);
try { await fetch(store.apiEndpoint, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(order), signal:c.signal }); } catch {} finally { clearTimeout(id); }
}
}
