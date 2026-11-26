/* ============================================================================
   XCM STORE - MAIN APP CONTROLLER (Router, Cart, Auth, Notifications)
   ============================================================================ */

window.XCMApp = (function () {
  let currentRoute = "home";
  let currentParam = null;

  function toast(message) {
    const el = document.getElementById("toast");
    el.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4 text-amber-400"></i><span>${message}</span>`;
    el.classList.remove("hidden");
    lucide.createIcons();
    clearTimeout(window._xcmToastTimer);
    window._xcmToastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function syncHeaderUI() {
    const s = XCMStore.state.siteSettings;
    document.getElementById("announcement-text").textContent = s.announcementText;

    const totalQty = XCMStore.state.cart.reduce((sum, i) => sum + i.qty, 0);
    const badge = document.getElementById("cart-badge");
    badge.textContent = totalQty;
    badge.classList.toggle("hidden", totalQty === 0);

    const authBtn = document.getElementById("auth-nav-btn");
    if (XCMStore.state.currentUser) {
      authBtn.innerHTML = `<i data-lucide="user-check" class="w-4 h-4 text-emerald-400"></i><span class="hidden sm:inline">${XCMStore.state.currentUser.name}</span>`;
    } else {
      authBtn.innerHTML = `<i data-lucide="log-in" class="w-4 h-4 text-amber-400"></i><span class="hidden sm:inline">Sign In</span>`;
    }
    lucide.createIcons();
  }

  function navigate(route, param = null) {
    currentRoute = route;
    currentParam = param;
    const root = document.getElementById("app-root");

    const routes = {
      home: () => XCMPages.HomePage(),
      catalog: () => XCMPages.CatalogPage(),
      product: () => XCMPages.ProductDetailsPage(param),
      checkout: () => XCMPages.CheckoutPage(),
      confirm: () => XCMPages.OrderConfirmationPage(param),
      track: () => XCMPages.OrderTrackingPage(param),
      dashboard: () => XCMPages.CustomerDashboard(),
      seller: () => XCMPages.SellerDashboard(),
      admin: () => XCMPages.AdminPanel(),
      support: () => XCMPages.SupportPage(),
      legal: () => XCMPages.LegalPage()
    };

    root.innerHTML = (routes[route] || routes.home)();
    window.scrollTo({ top: 0, behavior: "smooth" });
    syncHeaderUI();
    lucide.createIcons();
  }

  function openCategory(catId) {
    XCMStore.state.selectedCategory = catId;
    navigate("catalog");
  }

  function setCategory(catId) {
    XCMStore.state.selectedCategory = catId;
    navigate("catalog");
  }

  function setSearch(val) {
    XCMStore.state.searchQuery = val;
    navigate("catalog");
    const inp = document.querySelector('#app-root input[placeholder="Search products..."]');
    if (inp) { inp.focus(); inp.setSelectionRange(val.length, val.length); }
  }

  // CART
  function toggleCart(open) {
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-overlay");
    if (open) {
      drawer.classList.remove("translate-x-full");
      overlay.classList.remove("hidden");
      renderCartDrawer();
    } else {
      drawer.classList.add("translate-x-full");
      overlay.classList.add("hidden");
    }
  }

  function addToCart(productId) {
    const p = XCMStore.state.products.find(x => x.id === productId);
    if (!p) return;
    const item = XCMStore.state.cart.find(i => i.id === productId);
    if (item) item.qty += 1;
    else XCMStore.state.cart.push({ id: p.id, name: p.name, price: Number(p.discountPrice), qty: 1 });
    XCMStore.persistAll();
    syncHeaderUI();
    renderCartDrawer();
    toast(`Added "${p.name}" to cart`);
  }

  function updateCartQty(productId, delta) {
    const item = XCMStore.state.cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) XCMStore.state.cart = XCMStore.state.cart.filter(i => i.id !== productId);
    XCMStore.persistAll();
    syncHeaderUI();
    renderCartDrawer();
  }

  function applyCoupon() {
    const code = (document.getElementById("coupon-input").value || "").trim().toUpperCase();
    const coupon = XCMStore.state.coupons.find(c => c.code === code && c.active);
    const msg = document.getElementById("coupon-msg");
    if (coupon) {
      XCMStore.state.appliedCoupon = coupon;
      msg.textContent = `Promo code ${coupon.code} applied!`;
      msg.className = "text-xs text-emerald-400";
    } else {
      XCMStore.state.appliedCoupon = null;
      msg.textContent = "Invalid code. Try XCM10 or WELCOME5.";
      msg.className = "text-xs text-rose-400";
    }
    msg.classList.remove("hidden");
    renderCartDrawer();
  }

  function renderCartDrawer() {
    const list = document.getElementById("cart-items");
    const cart = XCMStore.state.cart;
    if (!cart.length) {
      list.innerHTML = `<div class="text-center py-16 text-neutral-500 text-sm">Your cart is empty.</div>`;
    } else {
      list.innerHTML = cart.map(i => `
        <div class="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between gap-3">
          <div class="min-w-0">
            <div class="text-sm font-semibold text-white truncate">${i.name}</div>
            <div class="text-xs text-amber-400 font-bold mt-0.5">$${(i.price * i.qty).toFixed(2)}</div>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="XCMApp.updateCartQty('${i.id}', -1)" class="w-7 h-7 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white font-bold">-</button>
            <span class="text-xs font-bold w-5 text-center">${i.qty}</span>
            <button onclick="XCMApp.updateCartQty('${i.id}', 1)" class="w-7 h-7 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white font-bold">+</button>
          </div>
        </div>
      `).join("");
    }
    const { subtotal, discount, total } = XCMStore.getCartTotals();
    document.getElementById("cart-subtotal").textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById("cart-discount").textContent = `-$${discount.toFixed(2)}`;
    document.getElementById("cart-discount-row").classList.toggle("hidden", discount === 0);
    document.getElementById("cart-total").textContent = `$${total.toFixed(2)}`;
    document.getElementById("cart-checkout-btn").disabled = cart.length === 0;
  }

  // ORDERS
  function placeOrder(e) {
    e.preventDefault();
    const { subtotal, discount, total } = XCMStore.getCartTotals();
    const code = XCMStore.generateOrderCode();
    const order = {
      id: "ord-" + Date.now(),
      orderCode: code,
      customerName: document.getElementById("co-name").value.trim(),
      customerEmail: document.getElementById("co-email").value.trim(),
      discordUsername: document.getElementById("co-discord").value.trim(),
      items: [...XCMStore.state.cart],
      originalPrice: subtotal,
      discountAmount: discount,
      finalPrice: total,
      status: "Pending Payment",
      paymentSlipName: null,
      createdAt: new Date().toLocaleString()
    };
    XCMStore.state.orders.unshift(order);
    XCMStore.state.cart = [];
    XCMStore.state.appliedCoupon = null;
    XCMStore.persistAll();
    XCMStore.addAuditLog("CREATE_ORDER", "order", code, `Order placed for $${total.toFixed(2)}`);
    toast(`Order #${code} created!`);
    navigate("confirm", code);
  }

  function uploadSlip(e, orderCode) {
    const file = e.target.files[0];
    if (!file) return;
    const order = XCMStore.state.orders.find(o => o.orderCode === orderCode);
    if (order) {
      order.status = "Slip Uploaded";
      order.paymentSlipName = file.name;
      XCMStore.persistAll();
      toast("Payment slip uploaded!");
      navigate("confirm", orderCode);
    }
  }

  function updateOrderStatus(orderCode, newStatus) {
    const order = XCMStore.state.orders.find(o => o.orderCode === orderCode);
    if (order) {
      order.status = newStatus;
      XCMStore.persistAll();
      XCMStore.addAuditLog("UPDATE_ORDER_STATUS", "order", orderCode, `Changed status to ${newStatus}`);
      toast(`Order #${orderCode} -> ${newStatus}`);
      navigate("admin");
    }
  }

  // REVIEWS
  function submitReview(e, productId) {
    e.preventDefault();
    XCMStore.state.reviews.unshift({
      id: "rev-" + Date.now(),
      productId,
      userName: document.getElementById("rev-name").value.trim(),
      rating: Number(document.getElementById("rev-rating").value),
      comment: document.getElementById("rev-comment").value.trim(),
      status: "approved",
      createdAt: new Date().toISOString().slice(0, 10)
    });
    XCMStore.persistAll();
    toast("Review published!");
    navigate("product", productId);
  }

  // SELLER / ADMIN PRODUCT ADD
  function addProduct(e, isMarketplace) {
    e.preventDefault();
    const catId = document.getElementById("sp-cat").value;
    const cat = window.XCM_CONFIG.categories.find(c => c.id === catId);
    XCMStore.state.products.unshift({
      id: "prod-" + Date.now(),
      name: document.getElementById("sp-name").value.trim(),
      categoryId: catId,
      categoryName: cat ? cat.name : "General",
      productType: "digital_key",
      originalPrice: Number(document.getElementById("sp-orig").value),
      discountPrice: Number(document.getElementById("sp-price").value),
      stockQuantity: 10,
      rating: 5.0,
      featured: true,
      status: "active",
      sellerName: XCMStore.state.currentUser ? XCMStore.state.currentUser.name : "Marketplace Seller",
      isMarketplace,
      warranty: "14-Day Standard Warranty",
      deliveryEstimate: "15 - 30 Minutes via Discord",
      customerRequirements: "Provide Discord username at checkout.",
      image: "",
      fallbackGradient: "from-amber-600/30 via-orange-900/40 to-neutral-950",
      fallbackIcon: "package",
      description: document.getElementById("sp-desc").value.trim()
    });
    XCMStore.persistAll();
    toast("Product published to catalog!");
    navigate("catalog");
  }

  // SETTINGS
  function saveSettings(e) {
    e.preventDefault();
    XCMStore.state.bankDetails.bankName = document.getElementById("adm-bank").value;
    XCMStore.state.bankDetails.accountHolder = document.getElementById("adm-holder").value;
    XCMStore.state.bankDetails.accountNumber = document.getElementById("adm-acc").value;
    XCMStore.state.bankDetails.branch = document.getElementById("adm-branch").value;
    XCMStore.state.siteSettings.discordInviteUrl = document.getElementById("adm-discord").value;
    XCMStore.state.siteSettings.supportEmail = document.getElementById("adm-email").value;
    XCMStore.state.siteSettings.announcementText = document.getElementById("adm-ann").value;
    XCMStore.persistAll();
    syncHeaderUI();
    toast("Store & Bank settings updated!");
  }

  // AUTH MODAL
  function openAuthModal() {
    const m = document.getElementById("auth-modal");
    m.classList.remove("hidden");
    m.classList.add("flex");
  }

  function closeAuthModal() {
    const m = document.getElementById("auth-modal");
    m.classList.add("hidden");
    m.classList.remove("flex");
  }

  function handleAuthSubmit(e) {
    e.preventDefault();
    const name = document.getElementById("auth-name").value.trim();
    const email = document.getElementById("auth-email").value.trim().toLowerCase();
    const discordTag = document.getElementById("auth-discord").value.trim();
    const isAdmin = window.XCM_CONFIG.adminEmails.includes(email);

    XCMStore.state.currentUser = {
      name,
      email,
      discordTag,
      role: isAdmin ? "Admin" : "Customer"
    };
    XCMStore.persistAll();
    closeAuthModal();
    syncHeaderUI();
    toast(`Welcome, ${name}!`);
    navigate(currentRoute, currentParam);
  }

  function signOut() {
    XCMStore.state.currentUser = null;
    XCMStore.persistAll();
    closeAuthModal();
    syncHeaderUI();
    toast("Signed out");
    navigate("home");
  }

  function init() {
    document.getElementById("year").textContent = new Date().getFullYear();
    navigate("home");
  }

  return {
    init,
    navigate,
    openCategory,
    setCategory,
    setSearch,
    toggleCart,
    addToCart,
    updateCartQty,
    applyCoupon,
    placeOrder,
    uploadSlip,
    updateOrderStatus,
    submitReview,
    addProduct,
    saveSettings,
    openAuthModal,
    closeAuthModal,
    handleAuthSubmit,
    signOut,
    toast
  };
})();

document.addEventListener("DOMContentLoaded", () => XCMApp.init());
