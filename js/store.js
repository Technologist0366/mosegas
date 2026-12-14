const $ = s => document.querySelector(s);
const kes = n => "KES " + n.toLocaleString("en-KE");
const keys = Object.keys(CFG.sizes);

let cart = {};
try { cart = JSON.parse(localStorage.getItem("moseh-cart")) || {}; } catch {}

// Cart ids look like "K-Gas|6kg". Prices always come from config.js.
function item(id) {
  const [brand, size] = id.split("|");
  const b = CFG.brands[brand], s = CFG.sizes[size];
  return b && s && { name: `${brand} ${s.name}`, price: s.price + (size === "acc" ? 0 : b.extra) };
}
function setQty(id, qty) {
  if (qty > 0) cart[id] = qty; else delete cart[id];
  try { localStorage.setItem("moseh-cart", JSON.stringify(cart)); } catch {}
  renderCart();
}

function card(id) {
  const [brand, size] = id.split("|"), p = item(id), photo = CFG.brands[brand].photos[keys.indexOf(size)];
  const link = "product.html?id=" + encodeURIComponent(id);
  return `<article class="card">
    <a class="photo" href="${link}">${photo ? `<img src="${IMG + photo}" alt="${p.name}" loading="lazy" onerror="this.replaceWith('${brand}')">` : brand}</a>
    <h3><a href="${link}">${p.name}</a></h3><p class="price">${kes(p.price)}</p>
    <button class="btn navy" data-add="${id}">Add to cart</button></article>`;
}
const allIds = Object.keys(CFG.brands).flatMap(b => keys.map(k => `${b}|${k}`));

function renderCart() {
  const ids = Object.keys(cart).filter(item);
  if ($("#count")) $("#count").textContent = ids.reduce((n, id) => n + cart[id], 0);
  if (!$("#cart")) return;
  $("#checkout").hidden = !ids.length;
  const total = ids.reduce((n, id) => n + item(id).price * cart[id], 0);
  $("#cart").innerHTML = ids.length ? ids.map(id => `<div class="row"><span>${item(id).name}<br><b>${kes(item(id).price)}</b></span>
    <span><button data-qty="${id}" data-step="-1" aria-label="Remove one">−</button> ${cart[id]} <button data-qty="${id}" data-step="1" aria-label="Add one">+</button></span></div>`).join("")
    + `<h2>Total: ${kes(total)}</h2>` : `<p>Your cart is empty. <a href="shop.html">Choose a cylinder</a>.</p>`;
}

document.addEventListener("click", e => {
  const { add, qty, step, again } = e.target.dataset;
  if (add) { setQty(add, (cart[add] || 0) + 1); e.target.textContent = "Added. Add another"; }
  if (qty) setQty(qty, (cart[qty] || 0) + Number(step));
  if (again) {
    const old = orders.find(o => o.ref === again);
    Object.entries(old.items).forEach(([id, n]) => setQty(id, n));
    location.href = "cart.html";
  }
});

let orders = [];
try { orders = JSON.parse(localStorage.getItem("moseh-orders")) || []; } catch {}

const filters = $("#filters");
function showShop() {
  const { q, brand, size, sort } = Object.fromEntries(new FormData(filters));
  const found = allIds.filter(id => {
    const [b, k] = id.split("|");
    return (!brand || b === brand) && (!size || k === size) && item(id).name.toLowerCase().includes(q.trim().toLowerCase());
  });
  if (sort) found.sort((a, b) => (item(a).price - item(b).price) * (sort === "low" ? 1 : -1));
  $("#products").innerHTML = found.map(card).join("") || "<p>No products match. Try another brand or size.</p>";
}
if (filters) {
  Object.keys(CFG.brands).forEach(b => filters.brand.add(new Option(b, b)));
  keys.forEach(k => filters.size.add(new Option(CFG.sizes[k].name, k)));
  filters.addEventListener("input", showShop);
  filters.addEventListener("submit", e => e.preventDefault());
  showShop();
} else if ($("#products")) {
  const { brand, sizes } = $("#products").dataset;
  $("#products").innerHTML = sizes.split(",").map(k => card(`${brand}|${k}`)).join("");
}

if ($("#product")) {
  const id = new URLSearchParams(location.search).get("id");
  $("#product").innerHTML = allIds.includes(id)
    ? `<p><a href="shop.html">Back to shop</a></p><div class="grid">${card(id)}
       <div class="box"><h2>Delivery and safety</h2><p>Delivery in Nyeri town is usually 10–15 minutes. Check the safety seal before use.</p></div></div>
       <h2>Same size, other brands</h2><div class="grid">${allIds.filter(x => x !== id && x.split("|")[1] === id.split("|")[1]).map(card).join("")}</div>`
    : `<p>Product not found. <a href="shop.html">Go to the shop</a>.</p>`;
}

if ($("#orders")) $("#orders").innerHTML = orders.map(o => `<div class="box"><b>${o.ref}</b>, ${o.date}<br>
  ${Object.entries(o.items).filter(([id]) => item(id)).map(([id, n]) => `${n} x ${item(id).name}`).join("<br>")}
  <p>${kes(o.total)}</p><button class="btn navy" data-again="${o.ref}">Order again</button></div>`).join("")
  || `<p>No orders yet. <a href="shop.html">Start shopping</a>.</p>`;

if ($("#checkout")) {
  const form = $("#checkout");
  form.estate.innerHTML = '<option value="">Select estate</option>' + [...Object.keys(CFG.zones), "Other"].map(z => `<option>${z}</option>`).join("");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const ids = Object.keys(cart).filter(item);
    if (!ids.length) return;
    const lines = ids.map(id => `${cart[id]} x ${item(id).name}`);
    const total = ids.reduce((n, id) => n + item(id).price * cart[id], 0);
    const ref = "MG-" + Date.now().toString(36).toUpperCase();
    orders.unshift({ ref, date: new Date().toLocaleDateString("en-KE"), items: { ...cart }, total });
    try { localStorage.setItem("moseh-orders", JSON.stringify(orders.slice(0, 10))); } catch {}
    window.open(wa(`GAS ORDER ${ref}\n${lines.join("\n")}\nTotal: ${kes(total)}\nEstate: ${form.estate.value}\nPhone: ${form.phone.value}\nPayment: ${form.code.value ? "M-Pesa code " + form.code.value.toUpperCase() + " (please confirm)" : "Not paid yet"}`), "_blank");
  });
}
if ($("#zones")) $("#zones").innerHTML = Object.entries(CFG.zones).map(([z, t]) => `<li class="row"><span>${z}</span><b>${t}</b></li>`).join("");
if ($("#copy")) $("#copy").onclick = async e => {
  try { await navigator.clipboard.writeText(`Paybill: ${CFG.paybill}, Account: ${CFG.account}`); e.target.textContent = "Copied"; }
  catch { e.target.textContent = "Copy failed, please type the numbers"; }
};
renderCart();
