let cfg = null;
function setStatus(id, st) {
const orders = readJson(STORAGE_KEYS.orders, []);
const o = orders.find((x) => x.id === id);
if (o) { o.status = st; writeJson(STORAGE_KEYS.orders, orders); render(); }
}
function render() {
const orders = readJson(STORAGE_KEYS.orders, []);
document.getElementById("stat-orders").textContent = String(orders.length);
document.getElementById("stat-revenue").textContent = formatMoney(orders.reduce((s,o)=>s+Number(o.total||0),0));
document.getElementById("orders-list").innerHTML = orders.length ? orders.map((o)=>`<div class="order-card"><strong>#${o.id} • ${formatMoney(o.total)}</strong><div class="section-subtitle">${o.status} • ${o.payment}</div><div style="margin-top:8px;display:flex;gap:6px"><button class="ghost-btn" onclick="setStatus('${o.id}','novo')">Novo</button><button class="ghost-btn" onclick="setStatus('${o.id}','preparando')">Preparar</button><button class="ghost-btn" onclick="setStatus('${o.id}','pronto')">Pronto</button></div></div>`).join("") : `<div class="section-subtitle">Nenhum pedido local ainda.</div>`;
}
(async function init(){
cfg = await loadStoreConfig();
render();
document.getElementById("clear-orders-btn").onclick = () => { writeJson(STORAGE_KEYS.orders,[]); writeJson(STORAGE_KEYS.stats,{}); render(); };
})();
