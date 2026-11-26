/* ============================================================================
   XCM STORE - STATE & DATA MANAGER (LocalStorage Persistence)
   ============================================================================ */

window.XCMStore = (function () {
  const KEYS = {
    products: "xcm_v2_products",
    settings: "xcm_v2_settings",
    bank: "xcm_v2_bank",
    orders: "xcm_v2_orders",
    reviews: "xcm_v2_reviews",
    coupons: "xcm_v2_coupons",
    cart: "xcm_v2_cart",
    user: "xcm_v2_user",
    auditLogs: "xcm_v2_audit"
  };

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  const state = {
    products: load(KEYS.products, window.XCM_CONFIG.products),
    siteSettings: load(KEYS.settings, window.XCM_CONFIG.siteSettings),
    bankDetails: load(KEYS.bank, window.XCM_CONFIG.bankDetails),
    coupons: load(KEYS.coupons, window.XCM_CONFIG.coupons),
    orders: load(KEYS.orders, []),
    reviews: load(KEYS.reviews, [
      {
        id: "rev-1",
        productId: "prod-mc-01",
        userName: "Kaveesha",
        rating: 5,
        comment: "Fast delivery on Discord, full access account works without any issues!",
        status: "approved",
        createdAt: "2026-11-18"
      },
      {
        id: "rev-2",
        productId: "prod-nitro-03",
        userName: "Mr.Prince",
        rating: 5,
        comment: "Bank slip verified in 10 minutes and got my Nitro gift link immediately.",
        status: "approved",
        createdAt: "2026-11-20"
      }
    ]),
    cart: load(KEYS.cart, []),
    currentUser: load(KEYS.user, null),
    auditLogs: load(KEYS.auditLogs, []),
    appliedCoupon: null,
    selectedCategory: "all",
    searchQuery: ""
  };

  function persistAll() {
    save(KEYS.products, state.products);
    save(KEYS.settings, state.siteSettings);
    save(KEYS.bank, state.bankDetails);
    save(KEYS.coupons, state.coupons);
    save(KEYS.orders, state.orders);
    save(KEYS.reviews, state.reviews);
    save(KEYS.cart, state.cart);
    save(KEYS.user, state.currentUser);
    save(KEYS.auditLogs, state.auditLogs);
  }

  function addAuditLog(action, targetType, targetId, details) {
    state.auditLogs.unshift({
      id: "log-" + Date.now(),
      timestamp: new Date().toLocaleString(),
      actorEmail: state.currentUser ? state.currentUser.email : "guest@local",
      actorRole: state.currentUser ? state.currentUser.role : "Guest",
      action,
      targetType,
      targetId,
      details
    });
    if (state.auditLogs.length > 50) state.auditLogs.pop();
    persistAll();
  }

  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    let discount = 0;
    if (state.appliedCoupon) {
      const c = state.appliedCoupon;
      if (subtotal >= (c.minPurchase || 0)) {
        discount = c.type === "percentage" ? (subtotal * c.value) / 100 : Math.min(subtotal, c.value);
      }
    }
    return {
      subtotal,
      discount,
      total: Math.max(0, subtotal - discount)
    };
  }

  function generateOrderCode() {
    return String(Math.floor(10000000 + Math.random() * 90000000));
  }

  function resetDemoData() {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
    location.reload();
  }

  return {
    state,
    persistAll,
    addAuditLog,
    getCartTotals,
    generateOrderCode,
    resetDemoData
  };
})();
