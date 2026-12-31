(() => {
  const CART_KEY = "duox_cart_v1";
  const CUSTOMER_KEY = "duox_customer_v1";

  const state = {
    category: "all",
    search: "",
    sort: "featured",
    activeColorByProduct: {},
    cart: loadJson(CART_KEY, []),
    modalProduct: null,
    modalColorIdx: 0,
    modalSize: null,
    modalQty: 1,
    orderRef: generateOrderRef(),
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const el = {
    header: $("site-header"),
    freeShippingBanner: $("free-shipping-banner"),
    mobileMenuBtn: $("mobile-menu-btn"),
    mainNav: $("main-nav"),
    searchToggleBtn: $("search-toggle-btn"),
    searchPanel: $("search-panel"),
    searchInput: $("search-input"),
    searchClearBtn: $("search-clear-btn"),
    categoryTabs: $("category-tabs"),
    sortSelect: $("sort-select"),
    resultsMeta: $("results-meta"),
    productGrid: $("product-grid"),
    emptyState: $("empty-state"),
    resetFiltersBtn: $("reset-filters-btn"),
    duoQuickViewBtn: $("duo-quick-view-btn"),
    cartOpenBtn: $("cart-open-btn"),
    cartBadge: $("cart-badge"),
    footerCartBtn: $("footer-cart-btn"),
    heroWaBtn: $("hero-whatsapp-btn"),
    footerWaBtn: $("footer-whatsapp-btn"),
    floatingWaBtn: $("floating-wa-btn"),
    footerPhone: $("footer-phone"),
    footerHours: $("footer-hours"),
    instagramLink: $("instagram-link"),
    tiktokLink: $("tiktok-link"),
    currentYear: $("current-year"),
    // Product Modal
    productModalBackdrop: $("product-modal-backdrop"),
    productModalClose: $("product-modal-close"),
    modalImage: $("modal-product-image"),
    modalBadge: $("modal-product-badge"),
    modalCategory: $("modal-product-category"),
    modalTitle: $("modal-product-title"),
    modalSubtitle: $("modal-product-subtitle"),
    modalPrice: $("modal-product-price"),
    modalOldPrice: $("modal-product-old-price"),
    modalDesc: $("modal-product-desc"),
    modalSelectedColor: $("modal-selected-color"),
    modalColorOptions: $("modal-color-options"),
    modalSizeOptions: $("modal-size-options"),
    sizeGuideToggle: $("size-guide-toggle"),
    sizeGuideBox: $("size-guide-box"),
    modalQtyDec: $("modal-qty-dec"),
    modalQtyInc: $("modal-qty-inc"),
    modalQtyValue: $("modal-qty-value"),
    modalWaOrderBtn: $("modal-whatsapp-order-btn"),
    modalAddToCartBtn: $("modal-add-to-cart-btn"),
    modalSpecFit: $("modal-spec-fit"),
    modalSpecFabric: $("modal-spec-fabric"),
    modalSpecCare: $("modal-spec-care"),
    // Cart Drawer
    cartDrawerBackdrop: $("cart-drawer-backdrop"),
    cartCloseBtn: $("cart-close-btn"),
    shippingProgress: $("shipping-progress"),
    shippingProgressText: $("shipping-progress-text"),
    shippingProgressFill: $("shipping-progress-fill"),
    cartEmpty: $("cart-empty"),
    cartFilled: $("cart-filled"),
    cartItems: $("cart-items"),
    browseFromCartBtn: $("browse-from-cart-btn"),
    orderForm: $("order-form"),
    customerName: $("customer-name"),
    customerPhone: $("customer-phone"),
    customerRegion: $("customer-region"),
    customerAddress: $("customer-address"),
    customerNotes: $("customer-notes"),
    formError: $("form-error"),
    summarySubtotal: $("summary-subtotal"),
    summaryShipping: $("summary-shipping"),
    summaryTotal: $("summary-total"),
    waPreviewText: $("wa-preview-text"),
    copyOrderBtn: $("copy-order-btn"),
    toast: $("toast"),
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  }

  function formatPrice(num) {
    return `${Number(num).toLocaleString("en-US")} ${DUOX_CONFIG.currency}`;
  }

  function generateOrderRef() {
    const code = Math.floor(1000 + Math.random() * 9000);
    return `DX-${code}`;
  }

  function buildWaUrl(message) {
    const phone = String(DUOX_CONFIG.whatsappNumber).replace(/\D/g, "");
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function getCategoryLabel(catId) {
    const found = CATEGORIES.find((c) => c.id === catId);
    return found ? found.label : "";
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2800);
  }

  // ---------- Init Static Config ----------
  function initConfigBindings() {
    el.freeShippingBanner.textContent = formatPrice(DUOX_CONFIG.freeShippingThreshold);
    el.footerPhone.textContent = DUOX_CONFIG.whatsappDisplay;
    el.footerHours.textContent = DUOX_CONFIG.workingHours;
    el.instagramLink.href = DUOX_CONFIG.social.instagram;
    el.tiktokLink.href = DUOX_CONFIG.social.tiktok;
    el.currentYear.textContent = String(new Date().getFullYear());

    const quickMsg = `مرحباً فريق ${DUOX_CONFIG.brandName}، عايز أستفسر عن الكولكشن والمقاسات المتاحة.`;
    const quickUrl = buildWaUrl(quickMsg);
    el.heroWaBtn.href = quickUrl;
    el.footerWaBtn.href = quickUrl;
    el.floatingWaBtn.href = quickUrl;

    // Populate shipping regions
    el.customerRegion.innerHTML = DUOX_CONFIG.shippingRates
      .map(
        (r) =>
          `<option value="${r.id}">${r.label} (${formatPrice(r.fee)})</option>`
      )
      .join("");

    // Restore customer draft
    const savedCustomer = loadJson(CUSTOMER_KEY, {});
    if (savedCustomer.name) el.customerName.value = savedCustomer.name;
    if (savedCustomer.phone) el.customerPhone.value = savedCustomer.phone;
    if (savedCustomer.region) el.customerRegion.value = savedCustomer.region;
    if (savedCustomer.address) el.customerAddress.value = savedCustomer.address;
    if (savedCustomer.notes) el.customerNotes.value = savedCustomer.notes;
  }

  // ---------- Categories & Products Rendering ----------
  function renderCategories() {
    el.categoryTabs.innerHTML = CATEGORIES.map(
      (cat) => `
        <button
          type="button"
          role="tab"
          aria-selected="${state.category === cat.id}"
          class="tab-btn ${state.category === cat.id ? "active" : ""}"
          data-category="${cat.id}"
        >${cat.label}</button>
      `
    ).join("");
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catOk = state.category === "all" || p.category === state.category;
      if (!catOk) return false;
      if (!q) return true;
      const haystack = `${p.name} ${p.subtitle} ${p.description} ${getCategoryLabel(p.category)} ${p.colors.map((c) => c.name).join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });

    if (state.sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }

  function renderProducts() {
    const list = getFilteredProducts();
    const countLabel =
      list.length === 1
        ? "قطعة واحدة"
        : list.length === 2
        ? "قطعتان"
        : `${list.length} قطع`;

    el.resultsMeta.textContent = state.search
      ? `نتائج البحث عن "${state.search}": ${countLabel}`
      : `عرض ${countLabel} من تشكيلة ${DUOX_CONFIG.brandName}`;

    if (list.length === 0) {
      el.productGrid.innerHTML = "";
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;
    el.productGrid.innerHTML = list
      .map((product) => {
        const colorIdx = state.activeColorByProduct[product.id] ?? 0;
        const activeColor = product.colors[colorIdx] || product.colors[0];

        const swatchesHtml =
          product.colors.length > 1
            ? `<div class="swatch-row" aria-label="الألوان المتاحة">
                ${product.colors
                  .map(
                    (c, idx) => `
                      <button
                        type="button"
                        class="swatch-dot ${idx === colorIdx ? "active" : ""}"
                        style="background-color:${c.hex}"
                        title="${c.name}"
                        aria-label="اختيار لون ${c.name}"
                        data-product-id="${product.id}"
                        data-color-idx="${idx}"
                      ></button>
                    `
                  )
                  .join("")}
              </div>`
            : `<div class="swatch-row" aria-label="اللون المتاح">
                <span class="swatch-dot active" style="background-color:${activeColor.hex}" title="${activeColor.name}"></span>
                <span style="font-size:0.76rem;color:var(--muted)">${activeColor.name}</span>
              </div>`;

        return `
          <article class="product-card" data-product-id="${product.id}">
            <div class="product-media" data-open-product="${product.id}">
              <img
                src="${activeColor.image}"
                alt="${product.name} - ${activeColor.name}"
                loading="lazy"
                width="720"
                height="960"
              />
              ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
              <div class="quick-view-bar">
                <button type="button" class="quick-btn" data-open-product="${product.id}">
                  عرض التفاصيل والمقاسات
                </button>
              </div>
            </div>

            <div class="product-info">
              <h3 class="product-title" data-open-product="${product.id}">${product.name}</h3>
              <p class="product-subtitle">${product.subtitle}</p>
              ${swatchesHtml}

              <div class="product-footer">
                <div class="price-group">
                  <span class="price">${formatPrice(product.price)}</span>
                  ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
                </div>
                <button
                  type="button"
                  class="card-order-btn"
                  data-open-product="${product.id}"
                  aria-label="اطلب ${product.name} عبر واتساب"
                >
                  اطلب واتساب
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // ---------- Product Detail Modal ----------
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.modalProduct = product;
    state.modalColorIdx = state.activeColorByProduct[product.id] ?? 0;
    state.modalSize = product.sizes.includes("L") ? "L" : product.sizes[0];
    state.modalQty = 1;

    el.modalCategory.textContent = getCategoryLabel(product.category);
    el.modalTitle.textContent = product.name;
    el.modalSubtitle.textContent = product.subtitle;
    el.modalPrice.textContent = formatPrice(product.price);
    if (product.oldPrice) {
      el.modalOldPrice.textContent = formatPrice(product.oldPrice);
      el.modalOldPrice.hidden = false;
    } else {
      el.modalOldPrice.hidden = true;
    }
    el.modalDesc.textContent = product.description;
    if (product.badge) {
      el.modalBadge.textContent = product.badge;
      el.modalBadge.hidden = false;
    } else {
      el.modalBadge.hidden = true;
    }
    el.modalSpecFit.textContent = product.fit;
    el.modalSpecFabric.textContent = product.fabric;
    el.modalSpecCare.textContent = product.care;
    el.sizeGuideBox.hidden = true;
    el.sizeGuideToggle.setAttribute("aria-expanded", "false");

    renderModalSelections();
    el.productModalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    el.productModalClose.focus();
  }

  function renderModalSelections() {
    const product = state.modalProduct;
    if (!product) return;
    const activeColor = product.colors[state.modalColorIdx] || product.colors[0];

    el.modalImage.src = activeColor.image;
    el.modalImage.alt = `${product.name} - ${activeColor.name}`;
    el.modalSelectedColor.textContent = activeColor.name;

    el.modalColorOptions.innerHTML = product.colors
      .map(
        (c, idx) => `
          <button
            type="button"
            class="color-chip ${idx === state.modalColorIdx ? "active" : ""}"
            data-modal-color-idx="${idx}"
          >
            <span class="chip-swatch" style="background-color:${c.hex}"></span>
            <span>${c.name}</span>
          </button>
        `
      )
      .join("");

    el.modalSizeOptions.innerHTML = product.sizes
      .map(
        (size) => `
          <button
            type="button"
            class="size-btn ${size === state.modalSize ? "active" : ""}"
            data-modal-size="${size}"
          >${size}</button>
        `
      )
      .join("");

    el.modalQtyValue.textContent = String(state.modalQty);
  }

  function closeProductModal() {
    el.productModalBackdrop.hidden = true;
    state.modalProduct = null;
    if (el.cartDrawerBackdrop.hidden) {
      document.body.style.overflow = "";
    }
  }

  function addCurrentSelectionToCart(openDrawerAfter = false) {
    const product = state.modalProduct;
    if (!product) return;
    const color = product.colors[state.modalColorIdx] || product.colors[0];
    const key = `${product.id}__${color.name}__${state.modalSize}`;
    const existing = state.cart.find((item) => item.key === key);

    if (existing) {
      existing.qty += state.modalQty;
    } else {
      state.cart.push({
        key,
        productId: product.id,
        name: product.name,
        price: product.price,
        color: color.name,
        image: color.image,
        size: state.modalSize,
        qty: state.modalQty,
      });
    }

    saveJson(CART_KEY, state.cart);
    updateCartBadge();
    renderCartDrawer();
    closeProductModal();

    if (openDrawerAfter) {
      openCartDrawer();
      el.customerName.focus();
    } else {
      showToast(`تمت إضافة "${product.name}" إلى سلة الطلب`);
    }
  }

  // ---------- Cart & Order Details Drawer ----------
  function getTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const regionObj =
      DUOX_CONFIG.shippingRates.find((r) => r.id === el.customerRegion.value) ||
      DUOX_CONFIG.shippingRates[0];
    const isFreeShipping =
      subtotal >= DUOX_CONFIG.freeShippingThreshold || subtotal === 0;
    const shipping = isFreeShipping ? 0 : regionObj.fee;
    return {
      subtotal,
      shipping,
      total: subtotal + shipping,
      regionLabel: regionObj.label,
      isFreeShipping,
    };
  }

  function updateCartBadge() {
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    el.cartBadge.textContent = String(count);
  }

  function buildOrderMessage() {
    const { subtotal, shipping, total, regionLabel, isFreeShipping } = getTotals();
    const name = el.customerName.value.trim() || "(لم يُكتب بعد)";
    const phone = el.customerPhone.value.trim() || "(لم يُكتب بعد)";
    const address = el.customerAddress.value.trim() || "(لم يُكتب بعد)";
    const notes = el.customerNotes.value.trim();

    const itemLines = state.cart.map(
      (item, i) =>
        `${i + 1}) ${item.name}\n   • اللون: ${item.color} | المقاس: ${item.size} | الكمية: ${item.qty}\n   • السعر: ${formatPrice(item.price * item.qty)}`
    );

    const lines = [
      `مرحباً ${DUOX_CONFIG.brandName}، أرغب في تأكيد طلب جديد:`,
      `━━━━━━━━━━━━━━`,
      `رقم الطلب: ${state.orderRef}`,
      ``,
      `المنتجات:`,
      ...itemLines,
      `━━━━━━━━━━━━━━`,
      `إجمالي المنتجات: ${formatPrice(subtotal)}`,
      `الشحن (${regionLabel}): ${isFreeShipping ? "مجاني" : formatPrice(shipping)}`,
      `الإجمالي النهائي: ${formatPrice(total)}`,
      `━━━━━━━━━━━━━━`,
      `بيانات التوصيل:`,
      `• الاسم: ${name}`,
      `• الموبايل: ${phone}`,
      `• المحافظة: ${regionLabel}`,
      `• العنوان: ${address}`,
    ];

    if (notes) {
      lines.push(`• ملاحظات: ${notes}`);
    }

    lines.push(``, `شكراً لك! بانتظار تأكيد موعد التوصيل.`);
    return lines.join("\n");
  }

  function updateOrderSummaryAndPreview() {
    const { subtotal, shipping, total, isFreeShipping } = getTotals();
    el.summarySubtotal.textContent = formatPrice(subtotal);
    el.summaryShipping.textContent =
      subtotal > 0 && isFreeShipping ? "مجاني 🎉" : formatPrice(shipping);
    el.summaryTotal.textContent = formatPrice(total);

    if (state.cart.length > 0) {
      const remaining = Math.max(0, DUOX_CONFIG.freeShippingThreshold - subtotal);
      const pct = Math.min(100, (subtotal / DUOX_CONFIG.freeShippingThreshold) * 100);
      el.shippingProgress.hidden = false;
      el.shippingProgressFill.style.width = `${pct}%`;
      el.shippingProgressText.textContent =
        remaining === 0
          ? "مبروك! طلبك مؤهّل للشحن المجاني لجميع المحافظات"
          : `أضف ${formatPrice(remaining)} كمان واحصل على شحن مجاني!`;
      el.waPreviewText.textContent = buildOrderMessage();
    } else {
      el.shippingProgress.hidden = true;
    }
  }

  function renderCartDrawer() {
    updateCartBadge();

    if (state.cart.length === 0) {
      el.cartEmpty.hidden = false;
      el.cartFilled.hidden = true;
      el.shippingProgress.hidden = true;
      return;
    }

    el.cartEmpty.hidden = true;
    el.cartFilled.hidden = false;

    el.cartItems.innerHTML = state.cart
      .map(
        (item) => `
          <div class="cart-item" data-cart-key="${item.key}">
            <img src="${item.image}" alt="${item.name}" />
            <div class="cart-item-body">
              <div class="cart-item-top">
                <h4 class="cart-item-title">${item.name}</h4>
                <button type="button" class="cart-item-remove" data-remove-key="${item.key}" aria-label="حذف المنتج">
                  حذف
                </button>
              </div>
              <span class="cart-item-meta">اللون: ${item.color} • المقاس: ${item.size}</span>
              <div class="cart-item-bottom">
                <div class="mini-qty">
                  <button type="button" data-qty-change="-1" data-item-key="${item.key}" aria-label="تقليل الكمية">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-change="1" data-item-key="${item.key}" aria-label="زيادة الكمية">+</button>
                </div>
                <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    updateOrderSummaryAndPreview();
  }

  function openCartDrawer() {
    renderCartDrawer();
    el.cartDrawerBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    el.cartDrawerBackdrop.hidden = true;
    if (el.productModalBackdrop.hidden) {
      document.body.style.overflow = "";
    }
  }

  function saveCustomerDraft() {
    saveJson(CUSTOMER_KEY, {
      name: el.customerName.value.trim(),
      phone: el.customerPhone.value.trim(),
      region: el.customerRegion.value,
      address: el.customerAddress.value.trim(),
      notes: el.customerNotes.value.trim(),
    });
  }

  function validateOrderForm() {
    const name = el.customerName.value.trim();
    const phone = el.customerPhone.value.replace(/\s+/g, "").trim();
    const address = el.customerAddress.value.trim();

    if (name.length < 3) {
      return "من فضلك اكتب الاسم بالكامل (3 حروف على الأقل).";
    }
    if (!/^(\+?20|0)?1[0125]\d{8}$/.test(phone) && !/^\d{8,15}$/.test(phone.replace("+", ""))) {
      return "من فضلك أدخل رقم موبايل صحيح للتواصل على واتساب.";
    }
    if (address.length < 6) {
      return "من فضلك اكتب العنوان بالتفصيل (المنطقة والشارع).";
    }
    return null;
  }

  // ---------- Event Listeners ----------
  function bindEvents() {
    window.addEventListener("scroll", () => {
      el.header.classList.toggle("scrolled", window.scrollY > 12);
    });

    el.mobileMenuBtn.addEventListener("click", () => {
      const isOpen = el.mainNav.classList.toggle("open");
      el.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    el.mainNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        el.mainNav.classList.remove("open");
        el.mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });

    el.searchToggleBtn.addEventListener("click", () => {
      const willOpen = el.searchPanel.hidden;
      el.searchPanel.hidden = !willOpen;
      el.searchToggleBtn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) el.searchInput.focus();
    });

    el.searchInput.addEventListener("input", () => {
      state.search = el.searchInput.value;
      el.searchClearBtn.hidden = !state.search;
      renderProducts();
    });

    el.searchClearBtn.addEventListener("click", () => {
      state.search = "";
      el.searchInput.value = "";
      el.searchClearBtn.hidden = true;
      renderProducts();
      el.searchInput.focus();
    });

    el.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.dataset.category;
      renderCategories();
      renderProducts();
    });

    el.sortSelect.addEventListener("change", () => {
      state.sort = el.sortSelect.value;
      renderProducts();
    });

    el.resetFiltersBtn.addEventListener("click", () => {
      state.category = "all";
      state.search = "";
      state.sort = "featured";
      el.searchInput.value = "";
      el.sortSelect.value = "featured";
      el.searchClearBtn.hidden = true;
      renderCategories();
      renderProducts();
    });

    el.productGrid.addEventListener("click", (e) => {
      const swatch = e.target.closest("[data-color-idx]");
      if (swatch) {
        const pid = swatch.dataset.productId;
        state.activeColorByProduct[pid] = Number(swatch.dataset.colorIdx);
        renderProducts();
        return;
      }

      const openTrigger = e.target.closest("[data-open-product]");
      if (openTrigger) {
        openProductModal(openTrigger.dataset.openProduct);
      }
    });

    el.duoQuickViewBtn.addEventListener("click", () => {
      openProductModal("dx-duo-set-signature");
    });

    // Modal controls
    el.productModalClose.addEventListener("click", closeProductModal);
    el.productModalBackdrop.addEventListener("click", (e) => {
      if (e.target === el.productModalBackdrop) closeProductModal();
    });

    el.modalColorOptions.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-modal-color-idx]");
      if (!btn) return;
      state.modalColorIdx = Number(btn.dataset.modalColorIdx);
      renderModalSelections();
    });

    el.modalSizeOptions.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-modal-size]");
      if (!btn) return;
      state.modalSize = btn.dataset.modalSize;
      renderModalSelections();
    });

    el.sizeGuideToggle.addEventListener("click", () => {
      const open = el.sizeGuideBox.hidden;
      el.sizeGuideBox.hidden = !open;
      el.sizeGuideToggle.setAttribute("aria-expanded", String(open));
    });

    el.modalQtyDec.addEventListener("click", () => {
      state.modalQty = Math.max(1, state.modalQty - 1);
      el.modalQtyValue.textContent = String(state.modalQty);
    });

    el.modalQtyInc.addEventListener("click", () => {
      state.modalQty = Math.min(20, state.modalQty + 1);
      el.modalQtyValue.textContent = String(state.modalQty);
    });

    el.modalAddToCartBtn.addEventListener("click", () => {
      addCurrentSelectionToCart(false);
    });

    el.modalWaOrderBtn.addEventListener("click", () => {
      addCurrentSelectionToCart(true);
    });

    // Cart Drawer controls
    el.cartOpenBtn.addEventListener("click", openCartDrawer);
    el.footerCartBtn.addEventListener("click", openCartDrawer);
    el.cartCloseBtn.addEventListener("click", closeCartDrawer);
    el.cartDrawerBackdrop.addEventListener("click", (e) => {
      if (e.target === el.cartDrawerBackdrop) closeCartDrawer();
    });

    el.browseFromCartBtn.addEventListener("click", () => {
      closeCartDrawer();
      $("collection").scrollIntoView({ behavior: "smooth" });
    });

    el.cartItems.addEventListener("click", (e) => {
      const removeBtn = e.target.closest("[data-remove-key]");
      if (removeBtn) {
        const key = removeBtn.dataset.removeKey;
        state.cart = state.cart.filter((i) => i.key !== key);
        saveJson(CART_KEY, state.cart);
        renderCartDrawer();
        return;
      }

      const qtyBtn = e.target.closest("[data-qty-change]");
      if (qtyBtn) {
        const key = qtyBtn.dataset.itemKey;
        const delta = Number(qtyBtn.dataset.qtyChange);
        const item = state.cart.find((i) => i.key === key);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
          state.cart = state.cart.filter((i) => i.key !== key);
        }
        saveJson(CART_KEY, state.cart);
        renderCartDrawer();
      }
    });

    [el.customerName, el.customerPhone, el.customerRegion, el.customerAddress, el.customerNotes].forEach((input) => {
      input.addEventListener("input", () => {
        el.formError.hidden = true;
        saveCustomerDraft();
        updateOrderSummaryAndPreview();
      });
      input.addEventListener("change", () => {
        el.formError.hidden = true;
        saveCustomerDraft();
        updateOrderSummaryAndPreview();
      });
    });

    el.orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (state.cart.length === 0) return;

      const err = validateOrderForm();
      if (err) {
        el.formError.textContent = err;
        el.formError.hidden = false;
        return;
      }

      el.formError.hidden = true;
      saveCustomerDraft();
      const message = buildOrderMessage();
      const url = buildWaUrl(message);
      window.open(url, "_blank", "noopener,noreferrer");
      showToast("جاري فتح واتساب وإرسال تفاصيل طلبك...");
      state.orderRef = generateOrderRef();
      updateOrderSummaryAndPreview();
    });

    el.copyOrderBtn.addEventListener("click", async () => {
      if (state.cart.length === 0) return;
      const msg = buildOrderMessage();
      try {
        await navigator.clipboard.writeText(msg);
        showToast("تم نسخ تفاصيل الطلب بنجاح");
      } catch {
        showToast("تعذّر النسخ التلقائي — افتح معاينة الرسالة وانسخها يدوياً");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.productModalBackdrop.hidden) closeProductModal();
        else if (!el.cartDrawerBackdrop.hidden) closeCartDrawer();
      }
    });
  }

  // Boot
  initConfigBindings();
  renderCategories();
  renderProducts();
  updateCartBadge();
  bindEvents();
})();
