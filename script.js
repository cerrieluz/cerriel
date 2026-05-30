/**
 * Cerriel — two-tab showcase: Home & Styles
 */
(function () {
  const STORAGE_FAV = "cerriel_favorites";

  const state = {
    view: "home",
    productId: null,
    sort: "featured",
    favorites: loadJson(STORAGE_FAV, []),
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const els = {
    header: $(".site-header"),
    views: {
      home: $("#view-home"),
      styles: $("#view-styles"),
      unavailable: $("#view-unavailable"),
      product: $("#view-product"),
    },
    shopGrid: $("#shop-grid"),
    productRoot: $("#product-root"),
    toast: $("#toast"),
    sortSelect: $("#sort-select"),
  };

  const SUMMER26 = [
    "styles/summer26/Summer Old Money Outfit for Women 2026_ Earth tones and fluid silhouettes.jpg",
    "styles/summer26/Без названия (83).jpg",
    "styles/summer26/Без названия (84).jpg",
    "styles/summer26/Без названия (85).jpg",
    "styles/summer26/Без названия (86).jpg",
  ];

  const TOTAL_BLACK = [
    "styles/total black/Trendy Summer Outfits You'll Want to Wear All Season.jpg",
    "styles/total black/Без названия (87).jpg",
    "styles/total black/Без названия (88).jpg",
  ];

  function assetUrl(path) {
    if (!path || /^https?:\/\//i.test(path)) return path;
    return encodeURI(path);
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }

  function saveFavorites() { localStorage.setItem(STORAGE_FAV, JSON.stringify(state.favorites)); }

  function formatPrice(n) {
    return n.toLocaleString("uz-UZ") + " UZS";
  }

  function getProduct(id) { return CERRIEL_CATALOG.find((p) => p.id === id); }

  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => els.toast.classList.remove("is-visible"), 2800);
  }

  function setView(view, productId = null) {
    state.view = view;
    state.productId = productId;

    Object.entries(els.views).forEach(([name, el]) => {
      if (el) el.classList.toggle("is-active", name === view);
    });

    document.body.className = `view-${view}`;
    els.header?.classList.toggle("is-solid", view !== "home");

    $$("[data-nav]").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-nav") === view);
    });

    if (view === "home") renderCatalog();
    if (view === "styles") renderStyles();
    if (view === "unavailable") {
      $("#unavailable-back")?.addEventListener("click", () => setView("styles"));
    }
    if (view === "product" && productId) renderProduct(productId);

    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState({ view, productId }, "", view === "product" ? `#product/${productId}` : `#${view}`);
  }

  function parseRoute() {
    const hash = location.hash.slice(1) || "home";
    if (hash.startsWith("product/")) {
      const id = hash.split("/")[1];
      if (getProduct(id)) return setView("product", id);
    }
    const view = ["home", "styles"].includes(hash) ? hash : "home";
    setView(view);
  }

  function productCardHtml(p) {
    const saved = state.favorites.includes(p.id);
    const tag = p.tag ? `<span class="product-card__tag">${p.tag}</span>` : "";
    return `
      <article class="product-card group" data-id="${p.id}" role="link" tabindex="0">
        <div class="product-card__wrap relative overflow-hidden mb-4">
          <div class="product-card__img">
            <img src="${assetUrl(p.image)}" alt="${p.name}" loading="lazy" />
          </div>
          ${tag}
        </div>
        <p class="text-[12px] font-semibold tracking-[0.1em] uppercase text-primary">${p.brand}</p>
        <p class="text-base text-on-surface-variant">${p.name}</p>
        <p class="text-base text-primary mt-1">${formatPrice(p.price)}</p>
      </article>`;
  }

  function bindProductCards(root) {
    root.querySelectorAll(".product-card").forEach((card) => {
      const id = card.dataset.id;
      card.addEventListener("click", (e) => { if (!e.target.closest("[data-fav]")) setView("product", id); });
      card.addEventListener("keydown", (e) => { if (e.key === "Enter") setView("product", id); });
    });

  }

  function renderHomeArrivals() {
    const root = $("#home-arrivals");
    if (!root) return;
    const ids = typeof CERRIEL_NEW_ARRIVAL_IDS !== "undefined"
      ? CERRIEL_NEW_ARRIVAL_IDS
      : CERRIEL_CATALOG.slice(0, 4).map((p) => p.id);
    const picks = CERRIEL_CATALOG.filter((p) => ids.includes(p.id));
    root.innerHTML = picks.map((p) => `<div class="scroll-row__item">${productCardHtml(p)}</div>`).join("");
    bindProductCards(root);
  }

  function renderCatalog() {
    if (!els.shopGrid) return;
    let list = [...CERRIEL_CATALOG];
    switch (state.sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "name": list.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    els.shopGrid.innerHTML = list.map(productCardHtml).join("");
    bindProductCards(els.shopGrid);
  }

  function styleCardHtml(src, label, index) {
    return `
      <div class="style-card">
        <img src="${assetUrl(src)}" alt="${label}" loading="lazy" />
        <div class="style-card__caption">
          <span class="style-card__num">${String(index + 1).padStart(2, "0")}</span>
          <span class="style-card__label">${label}</span>
          <button class="style-card__btn" aria-label="Explore ${label}">&#8599;</button>
        </div>
      </div>`;
  }

  function renderStyles() {
    const summer = $("#summer26-grid");
    const black = $("#totalblack-grid");
    if (summer && !summer.dataset.rendered) {
      summer.innerHTML = SUMMER26.map((src, i) => styleCardHtml(src, "Summer '26", i)).join("");
      summer.querySelectorAll(".style-card__btn").forEach((btn) =>
        btn.addEventListener("click", () => setView("unavailable"))
      );
      summer.dataset.rendered = "1";
    }
    if (black && !black.dataset.rendered) {
      black.innerHTML = TOTAL_BLACK.map((src, i) => styleCardHtml(src, "Total Black", i)).join("");
      black.querySelectorAll(".style-card__btn").forEach((btn) =>
        btn.addEventListener("click", () => setView("unavailable"))
      );
      black.dataset.rendered = "1";
    }
  }

  function renderProduct(id) {
    const p = getProduct(id);
    if (!p || !els.productRoot) return;

    const skuEntry = getSku(id);
    const skuCode = skuEntry ? skuEntry.sku : "—";
    const available = skuEntry ? skuEntry.available : false;

    const gallery = (p.gallery || [p.image])
      .map((src, i) => `<div class="pdp-gallery__slide"><img src="${assetUrl(src)}" alt="${p.name} ${i + 1}" /></div>`)
      .join("");

    const related = CERRIEL_CATALOG.filter((x) => x.id !== id).slice(0, 3).map(productCardHtml).join("");

    els.productRoot.innerHTML = `
      <section class="w-full">
        <div class="pdp-gallery md:bg-outline-variant">${gallery}</div>
      </section>
      <section class="px-margin-mobile md:px-margin-desktop mt-12 max-w-screen-xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          <div class="lg:col-span-6">
            <span class="text-[12px] font-semibold tracking-[0.2em] uppercase text-on-surface-variant block mb-4">${p.brand}</span>
            <h1 class="font-display text-3xl md:text-[40px] font-medium mb-4">${p.name}</h1>
            <p class="text-base text-on-surface-variant max-w-xl leading-relaxed">${p.description}</p>
            <div class="space-y-3 mt-12">
              <div class="flex gap-3 w-full">
                <button type="button" id="pdp-check" class="btn btn--outline flex-1 text-[10px] px-3 py-3 justify-center">
                  ${available
                    ? '<span class="material-symbols-outlined text-[16px] mr-2" style="vertical-align:-3px">check_circle</span>В наличии'
                    : '<span class="material-symbols-outlined text-[16px] mr-2" style="vertical-align:-3px">schedule</span>Проверить наличие'}
                </button>
                <button type="button" id="pdp-sku" class="btn btn--outline flex-1 text-[10px] px-3 py-3 justify-center">
                  <span class="material-symbols-outlined text-[16px] mr-2" style="vertical-align:-3px">content_copy</span>Артикул
                </button>
              </div>
              <p class="text-[10px] tracking-widest text-on-surface-variant uppercase text-center">SKU: ${skuCode}</p>
            </div>
          </div>
        </div>
      </section>
      <section class="mt-section-gap px-margin-mobile md:px-margin-desktop max-w-screen-xl mx-auto pb-24">
        <h2 class="font-display text-2xl md:text-3xl mb-12 uppercase tracking-widest text-center">Complete the Look</h2>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-gutter" id="pdp-related">${related}</div>
      </section>`;

    $("#pdp-check", els.productRoot)?.addEventListener("click", () => {
      showToast(available ? "Товар есть в наличии" : "Нет в наличии — скоро появится");
    });

    $("#pdp-sku", els.productRoot)?.addEventListener("click", () => {
      navigator.clipboard.writeText(skuCode).then(
        () => showToast(`Артикул ${skuCode} скопирован`),
        () => showToast(skuCode)
      );
    });

    bindProductCards($("#pdp-related", els.productRoot));
  }

  function init() {
    renderHomeArrivals();
    renderCatalog();

    document.addEventListener("click", (e) => {
      const nav = e.target.closest("[data-nav]");
      if (nav) {
        e.preventDefault();
        const v = nav.getAttribute("data-nav");
        if (v !== "product") setView(v);
      }
    });

    els.sortSelect?.addEventListener("change", () => {
      state.sort = els.sortSelect.value;
      renderCatalog();
    });

    window.addEventListener("hashchange", parseRoute);
    window.addEventListener("popstate", parseRoute);
    parseRoute();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
