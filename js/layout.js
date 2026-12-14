// Shared navbar and footer for every page.
const wa = text => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`;
const here = location.pathname.split("/").pop() || "index.html";
const links = [["index.html", "Home"], ["shop.html", "Shop"], ["contact.html", "Delivery & pay"], ["orders.html", "My orders"], ["cart.html", "Cart"]];
const nav = links.map(([url, label]) =>
  `<a href="${url}" ${url === here ? 'aria-current="page"' : ""}>${label}${url === "cart.html" ? ' <b id="count">0</b>' : ""}</a>`).join("");

document.getElementById("site-header").outerHTML = `
<header><div class="wrap bar"><a class="logo" href="index.html">Moseh Gas</a><nav>${nav}</nav></div></header>`;

document.getElementById("site-footer").outerHTML = `
<footer><div class="wrap cols">
  <div><b>Moseh Gas</b><p>EPRA licensed LPG delivery in Nyeri. Digital scale verified.</p></div>
  <div><b>Contact</b><p><a href="tel:+254713047798">0713 047 798</a><br>6:30 AM to 9:30 PM daily</p></div>
  <div><b>Pay by M-Pesa</b><p>Paybill ${CFG.paybill}, account ${CFG.account}<br>Check the safety seal before use.</p></div>
</div><p class="wrap">© ${new Date().getFullYear()} Moseh Gas. Prices subject to change.</p></footer>
<details class="aixa"><summary>Ask Aixa</summary>
  <a href="shop.html">See gas prices</a>
  <a data-wa="Hi Moseh Gas, I need a bulk LPG quote.">Bulk quote</a>
  <a data-wa="Hi Moseh Gas, I'd like to talk to a person.">Talk to a person</a>
</details>`;

document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
