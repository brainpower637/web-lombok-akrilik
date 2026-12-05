/** HALAMAN BERANDA: slider hero, slider produk, grid kategori */
(function () {
  "use strict";

  var App = window.App;
  var PRODUCTS = window.PRODUCTS;
  var CATEGORIES = window.CATEGORIES;

  // ---------- Slider banner (otomatis ganti tiap 4 detik) ----------
  var slides = App.$all(".slide");
  if (slides.length) {
    var current = 0;
    setInterval(function () {
      slides[current].classList.remove("is-active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("is-active");
    }, 4000);
  }

  // ---------- Slider produk "Yang paling dicari" ----------
  var track = App.$("#track");
  if (track) {
    track.innerHTML = PRODUCTS.map(App.productCard).join("");

    var counter = App.$("#counter");
    var totalPages = Math.ceil(PRODUCTS.length / 4);

    function updateCounter() {
      var page = Math.round(track.scrollLeft / track.clientWidth) + 1;
      page = Math.min(Math.max(page, 1), totalPages);
      counter.innerHTML =
        "<b>" + String(page).padStart(2, "0") + "</b> / " + String(totalPages).padStart(2, "0");
    }

    track.addEventListener("scroll", updateCounter);
    App.$("#prev").addEventListener("click", function () {
      track.scrollBy({ left: -track.clientWidth, behavior: "smooth" });
    });
    App.$("#next").addEventListener("click", function () {
      track.scrollBy({ left: track.clientWidth, behavior: "smooth" });
    });
    updateCounter();
  }

  // ---------- Grid kategori ----------
  var grid = App.$("#category-grid");
  if (grid) {
    grid.innerHTML = CATEGORIES.map(function (name, i) {
      var total = PRODUCTS.filter(function (p) {
        return p.category === name;
      }).length;
      return (
        '<a class="cat-card" href="' + App.categoryUrl(name) + '">' +
        "  <span>0" + (i + 1) + "</span>" +
        "  <strong>" + name + "</strong>" +
        "  <em>" + total + " produk</em>" +
        "  <i>&rarr;</i>" +
        "</a>"
      );
    }).join("");
  }
})();
