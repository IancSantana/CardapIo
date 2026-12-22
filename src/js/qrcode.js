function drawQr(url) {
const box = document.getElementById("qrcode-box");
box.innerHTML = "";
new QRCode(box, { text:url, width:230, height:230, correctLevel:QRCode.CorrectLevel.H });
}
(async function init(){
const input = document.getElementById("qr-url");
const base = "https://iancsantana.github.io/CardapIo/";
input.value = base;
try { const cfg = await loadStoreConfig(); document.getElementById("qr-store-name").textContent = cfg.store.name; } catch {}
drawQr(base);
document.getElementById("generate-qr-btn").onclick = () => { if (input.value.trim()) drawQr(input.value.trim()); };
document.getElementById("download-qr-btn").onclick = () => {
const c = document.querySelector("#qrcode-box canvas");
if (!c) return;
const a = document.createElement("a"); a.href = c.toDataURL("image/png"); a.download = "qrcode-cardapio.png"; a.click();
};
})();
