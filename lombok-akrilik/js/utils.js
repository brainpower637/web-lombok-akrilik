/**
 * FUNGSI BANTU (dipakai oleh semua halaman)
 * Tersedia lewat objek global: window.App
 */
(function () {
  "use strict";

  var SITE = window.SITE;

  /** Ambil satu elemen (seperti document.querySelector) */
  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  /** Ambil banyak elemen sebagai array */
  function $all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  /** Link WhatsApp dengan pesan otomatis */
  function waLink(message) {
    var text = message || "Halo Lombok Akrilik, saya ingin konsultasi.";
    return "https://wa.me/" + SITE.wa + "?text=" + encodeURIComponent(text);
  }

  function productImage(product) {
    return "images/produk/" + product.slug + ".jpg";
  }

  function productUrl(product) {
    return "detail.html?p=" + encodeURIComponent(product.slug);
  }

  function categoryUrl(category) {
    return "produk.html?kategori=" + encodeURIComponent(category);
  }

  /** HTML kartu produk (dipakai di beranda, daftar produk, dan detail) */
  function productCard(product) {
    return (
      '<article class="card">' +
      '  <a class="card__thumb" href="' + productUrl(product) + '">' +
      '    <img loading="lazy" src="' + productImage(product) + '" alt="' + product.name + '">' +
      '    <span class="card__go">&#8599;</span>' +
      "  </a>" +
      '  <div class="card__info">' +
      '    <span class="tag">' + product.category + "</span>" +
      '    <h3><a href="' + productUrl(product) + '">' + product.name + "</a></h3>" +
      "  </div>" +
      "</article>"
    );
  }

  window.App = {
    $: $,
    $all: $all,
    waLink: waLink,
    productImage: productImage,
    productUrl: productUrl,
    categoryUrl: categoryUrl,
    productCard: productCard,
    params: new URLSearchParams(window.location.search),
  };
})();
