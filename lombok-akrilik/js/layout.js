/**
 * HEADER & FOOTER (satu kali tulis, tampil di semua halaman)
 * Untuk mengubah isi header atau footer, edit file ini saja.
 */
(function () {
  "use strict";

  var SITE = window.SITE;
  var App = window.App;
  var CATEGORIES = window.CATEGORIES;

  // ---------- Header ----------
  var categoryLinks = CATEGORIES.map(function (c) {
    return '<a href="' + App.categoryUrl(c) + '">' + c + "</a>";
  }).join("");

  var headerHTML =
    '<div class="container header__bar">' +
    '  <a class="brand" href="index.html">' +
    '    <img src="images/logo.png" alt="Logo ' + SITE.nama + '">' +
    "    <span>" + SITE.nama + "</span>" +
    "  </a>" +
    '  <form class="search" action="produk.html" method="get">' +
    '    <input name="q" type="search" placeholder="Cari produk..." value="' + "" + '">' +
    '    <button type="submit" aria-label="Cari">&#8981;</button>' +
    "  </form>" +
    '  <a class="btn btn--small" data-wa href="#">Konsultasi WhatsApp &#8599;</a>' +
    "</div>" +
    '<div class="catbar"><div class="container"><nav class="catbar__nav">' +
    '  <a class="catbar__all" href="produk.html">&#9776; Semua Produk</a>' +
    categoryLinks +
    '  <a href="index.html#toko">Tentang Kami</a>' +
    '  <a href="index.html#kontak">Kontak</a>' +
    "</nav></div></div>";

  // ---------- Footer ----------
  var footerHTML =
    '<div class="container">' +
    '  <div class="footer__grid">' +
    "    <div>" +
    '      <img class="footer__logo" src="images/logo.png" alt="' + SITE.nama + '">' +
    "      <h4>" + SITE.nama + "</h4>" +
    "      <p>Cutting akrilik, grafir, neon box, plakat, nomor rumah, huruf timbul, papan nama, decal &amp; sticker, dan lain-lain.</p>" +
    '      <div class="social">' +
    '        <a data-facebook href="#">Facebook</a>' +
    '        <a data-instagram href="#">Instagram</a>' +
    '        <a data-tiktok href="#">TikTok</a>' +
    '        <a data-wa href="#">WhatsApp</a>' +
    "      </div>" +
    "    </div>" +
    "    <div>" +
    "      <h4>Jasa Custom</h4>" +
    "      <ul>" +
    '        <li><a href="' + App.categoryUrl("Akrilik & Grafir") + '">Cutting &amp; Grafir Akrilik</a></li>' +
    '        <li><a href="' + App.categoryUrl("Neon Box & Plank") + '">Neon Box &amp; Plank</a></li>' +
    '        <li><a href="' + App.categoryUrl("Huruf Timbul") + '">Huruf Timbul</a></li>' +
    '        <li><a href="' + App.categoryUrl("Plakat & Papan Nama") + '">Plakat &amp; Papan Nama</a></li>' +
    '        <li><a href="' + App.categoryUrl("Decal & Sticker") + '">Decal &amp; Sticker</a></li>' +
    "      </ul>" +
    "    </div>" +
    "    <div>" +
    "      <h4>Workshop &amp; Toko</h4>" +
    "      <p>Kunjungi toko kami di Lombok.</p>" +
    '      <p><a class="link-accent" data-maps href="#">Lihat lokasi di Google Maps</a></p>' +
    "    </div>" +
    "    <div>" +
    "      <h4>Customer Service</h4>" +
    "      <ul>" +
    '        <li>WhatsApp: <a data-phone href="#"></a></li>' +
    '        <li>Email: <a data-email href="#"></a></li>' +
    "      </ul>" +
    "    </div>" +
    "  </div>" +
    '  <p class="footer__copy">&copy; <span data-year></span> ' + SITE.nama + ". All rights reserved.</p>" +
    "</div>";

  // ---------- Pasang ke halaman ----------
  var header = App.$("#site-header");
  var footer = App.$("#site-footer");

  if (header) {
    header.insertAdjacentHTML("beforebegin", '<div class="topbar">' + SITE.topbar + "</div>");
    header.innerHTML = headerHTML;
    var q = App.params.get("q");
    if (q) App.$(".search input").value = q;
  }

  if (footer) {
    footer.innerHTML = footerHTML;
  }
  document.body.insertAdjacentHTML(
    "beforeend",
    '<a class="whatsapp-float" data-wa href="#">WhatsApp</a>'
  );

  // ---------- Isi semua link kontak dari config.js ----------
  function setLink(selector, href, text) {
    App.$all(selector).forEach(function (el) {
      el.href = href;
      if (href.indexOf("http") === 0) {
        el.target = "_blank";
        el.rel = "noopener";
      }
      if (text) el.textContent = text;
    });
  }

  App.$all("[data-wa]").forEach(function (el) {
    el.href = App.waLink(el.getAttribute("data-wa") || undefined);
    el.target = "_blank";
    el.rel = "noopener";
  });
  setLink("[data-maps]", SITE.maps);
  setLink("[data-facebook]", SITE.facebook);
  setLink("[data-instagram]", SITE.instagram);
  setLink("[data-tiktok]", SITE.tiktok);
  setLink("[data-email]", "mailto:" + SITE.email, SITE.email);
  setLink("[data-phone]", "tel:+" + SITE.wa, SITE.telpTampil);
  App.$all("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
