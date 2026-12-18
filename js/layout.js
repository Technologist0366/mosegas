// Shared navbar and footer for every page.
const wa = text => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`;
const here = location.pathname.split("/").pop() || "index.html";
const links = [
  ["shop.html", "Shop"],
  ["shop.html?category=refills", "Gas Refills"],
  ["cylinders", "Cylinders"],
  ["shop.html?category=accessories", "Accessories"],
  ["cart.html", "Cart"]
];
const nav = links.map(([url, label]) => {
  const href = url === "cylinders" ? "#" : url;
  const current = url === here;
  const cylinderAction = url === "cylinders" ? ' data-wa="Hello Moseh Gas, do you have empty or filled gas cylinders available?"' : "";
  const cartIcon = url === "cart.html" ? '<svg class="cart-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l.5 2H5V5zM6 5v2h2V5zm3 0v2h2V5zm3 0v2h1.36l.5-2zm1.11 3H12v2h.61zM11 8H9v2h2zM8 8H6v2h2zM5 8H3.89l.5 2H5zm0 5a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0"/></svg> ' : "";
  const cartContents = url === "cart.html" ? '<span class="sr-only">Cart</span><b id="count">0</b>' : label;
  const cartLink = url === "cart.html" ? ' id="cart-link"' : "";
  return `<a href="${href}"${cartLink}${current ? ' aria-current="page"' : ""}${cylinderAction}>${cartIcon}${cartContents}</a>`;
}).join("");

document.getElementById("site-header").outerHTML = `
<header><div class="wrap bar"><a class="logo" href="index.html"><img src="assets/Moseh%20Gas%20Supplier%20Logo%20Showcasing%20LPG%20Cylinder.svg" alt="Moseh Gas"></a><nav>${nav}</nav></div></header>`;

document.getElementById("site-footer").outerHTML = `
<footer><div class="wrap cols">
  <div><b>Moseh Gas</b><p>EPRA licensed LPG delivery in Nyeri. Digital scale verified.</p></div>
  <div><b>Contact &amp; delivery</b><p><a href="tel:+254713047798">0713 047 798</a><br><a data-wa="Hello Moseh Gas, I have a question.">Chat on WhatsApp</a><br><a href="contact.html#delivery">Delivery areas and times</a><br>6:30 AM to 9:30 PM daily</p></div>
  <div><b>Pay by M-Pesa</b><p>Paybill ${CFG.paybill}, account ${CFG.account}<br>Check the safety seal before use.</p></div>
</div><p class="wrap">© ${new Date().getFullYear()} Moseh Gas. Prices subject to change.</p></footer>
`;

document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
