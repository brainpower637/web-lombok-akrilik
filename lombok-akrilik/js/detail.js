/** HALAMAN DETAIL PRODUK (detail.html?p=slug-produk) */
(function () {
  "use strict";

  var App = window.App;
  var PRODUCTS = window.PRODUCTS;

  var slug = App.params.get("p");
  var product = PRODUCTS.filter(function (p) {
    return p.slug === slug;
  })[0] || PRODUCTS[0];

  document.title = product.name + " | Lombok Akrilik";

  var specs = product.specs.map(function (s) {
    return "<li>" + s + "</li>";
  }).join("");

  var message = "Halo Lombok Akrilik, saya tertarik dengan " + product.name + ". Bisa minta penawaran?";

  App.$("#detail").innerHTML =
    '<div class="breadcrumb">' +
    '  <a href="index.html">Beranda</a> / ' +
    '  <a href="' + App.categoryUrl(product.category) + '">' + product.category + "</a> / " + product.name +
    "</div>" +
    '<div class="detail">' +
    '  <div class="detail__image"><img src="' + App.productImage(product) + '" alt="' + product.name + '"></div>' +
    '  <div class="detail__info">' +
    '    <span class="tag">' + product.category + "</span>" +
    "    <h1>" + product.name + "</h1>" +
    '    <p class="detail__price">Harga sesuai ukuran &amp; bahan</p>' +
    "    <p>" + product.description + "</p>" +
    '    <ul class="specs">' + specs + "</ul>" +
    '    <div class="actions">' +
    '      <a class="btn btn--wa" target="_blank" rel="noopener" href="' + App.waLink(message) + '">Pesan via WhatsApp</a>' +
    '      <a class="btn btn--outline" href="' + App.categoryUrl(product.category) + '">Lihat kategori</a>' +
    "    </div>" +
    '    <p class="note">Gratis konsultasi custom. Kirim ukuran, referensi, atau logo kamu lewat WhatsApp.</p>' +
    "  </div>" +
    "</div>";

  // Produk terkait: sekategori dulu, lalu produk lain
  var related = PRODUCTS.filter(function (p) {
    return p.category === product.category && p.slug !== product.slug;
  }).concat(
    PRODUCTS.filter(function (p) {
      return p.category !== product.category;
    })
  ).slice(0, 4);

  App.$("#related").innerHTML = related.map(App.productCard).join("");
})();
