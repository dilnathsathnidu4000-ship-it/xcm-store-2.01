/* ============================================================================
   XCM STORE - ALL 11 PAGES (Modular & Easy to Edit)
   Pages: Home, Catalog, ProductDetails, Checkout, OrderConfirmation,
          OrderTracking, CustomerDashboard, SellerDashboard, AdminPanel,
          Support, Legal
   ============================================================================ */

window.XCMPages = (function () {
  const esc = (str) => String(str || "").replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));

  // Reusable Product Card Component
  function renderProductCard(p) {
    const discountPct = p.originalPrice > p.discountPrice
      ? Math.round(((p.originalPrice - p.discountPrice) / p.originalPrice) * 100)
      : 0;

    return `
      <div class="card-hover rounded-2xl bg-neutral-900/75 border border-neutral-800 overflow-hidden flex flex-col">
        <div class="relative h-44 bg-gradient-to-br ${p.fallbackGradient || 'from-amber-600/20 to-neutral-950'} overflow-hidden border-b border-neutral-800/80 cursor-pointer" onclick="XCMApp.navigate('product', '${p.id}')">
          <img src="${esc(p.image)}" alt="${esc(p.name)}"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            class="w-full h-full object-cover opacity-85 hover:scale-105 transition duration-500" />
          <div style="display:none" class="w-full h-full items-center justify-center">
            <div class="w-16 h-16 rounded-2xl bg-neutral-950/75 border border-neutral-800 flex items-center justify-center text-amber-400">
              <i data-lucide="${esc(p.fallbackIcon || 'package')}" class="w-8 h-8"></i>
            </div>
          </div>
          <div class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-neutral-950/80 backdrop-blur border border-neutral-800 text-[11px] font-semibold text-neutral-200">
            ${esc(p.categoryName)}
          </div>
          ${discountPct > 0 ? `<div class="absolute top-3 right-3 px-2 py-1 rounded-lg bg-amber-500 text-neutral-950 text-[11px] font-extrabold">-${discountPct}%</div>` : ''}
          <div class="absolute bottom-3 right-3 px-2 py-1 rounded-lg bg-neutral-950/80 backdrop-blur text-xs font-semibold text-amber-400 flex items-center gap-1">
            <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400"></i> ${Number(p.rating || 5).toFixed(1)}
          </div>
        </div>

        <div class="p-5 flex-1 flex flex-col">
          <div class="text-[11px] text-neutral-500 mb-1">${esc(p.sellerName || 'XCM Official')} • ${esc(p.productType)}</div>
          <h3 onclick="XCMApp.navigate('product', '${p.id}')" class="font-display font-bold text-lg text-white leading-snug hover:text-amber-400 cursor-pointer transition">
            ${esc(p.name)}
          </h3>
          <p class="text-xs text-neutral-400 mt-2 line-clamp-2 flex-1">${esc(p.description)}</p>

          <div class="mt-4 pt-4 border-t border-neutral-800/80 flex items-center justify-between gap-2">
            <div>
              <div class="flex items-baseline gap-2">
                <span class="font-display text-xl font-extrabold text-white">$${Number(p.discountPrice).toFixed(2)}</span>
                ${p.originalPrice > p.discountPrice ? `<span class="text-xs text-neutral-500 line-through">$${Number(p.originalPrice).toFixed(2)}</span>` : ''}
              </div>
              <div class="text-[11px] ${p.stockQuantity > 0 ? 'text-emerald-400' : 'text-rose-400'}">
                ${p.stockQuantity > 0 ? `${p.stockQuantity} in stock` : 'Out of stock'}
              </div>
            </div>
            <div class="flex gap-2">
              <button onclick="XCMApp.navigate('product', '${p.id}')" class="px-3 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs font-semibold text-neutral-200 transition">View</button>
              <button onclick="XCMApp.addToCart('${p.id}')" ${p.stockQuantity <= 0 ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-neutral-950 text-xs font-bold transition">Add</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // 1. HOME PAGE
  function HomePage() {
    const { products } = XCMStore.state;
    const featured = products.filter(p => p.status === "active" && p.featured).slice(0, 6);
    const categories = window.XCM_CONFIG.categories;

    return `
      <div class="page-fade">
        <!-- Hero -->
        <section class="relative overflow-hidden border-b border-neutral-900">
          <div class="absolute inset-0 pointer-events-none">
            <div class="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-amber-500/15 blur-[120px] rounded-full"></div>
          </div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div class="max-w-3xl">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-semibold mb-6">
                <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                Official Digital Marketplace by XCM Network
              </div>
              <h1 class="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                Gaming Accounts, Discord &amp; <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-500 to-orange-500">Digital Services</span>
              </h1>
              <p class="mt-5 text-base sm:text-lg text-neutral-400 max-w-2xl leading-relaxed">
                Verified Minecraft &amp; GTA V accounts, Discord Nitro, and professional server setups. Secured with 8-digit order verification codes, manual bank escrow, and Discord ticket support.
              </p>
              <div class="mt-8 flex flex-wrap gap-3">
                <button onclick="XCMApp.navigate('catalog')" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm transition glow-amber">
                  <i data-lucide="sparkles" class="w-4 h-4"></i> Explore Catalog
                </button>
                <button onclick="XCMApp.navigate('track')" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-100 font-semibold text-sm transition">
                  <i data-lucide="search" class="w-4 h-4 text-amber-400"></i> Track Order
                </button>
              </div>
            </div>

            <!-- Categories Strip -->
            <div class="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
              ${categories.map(c => `
                <button onclick="XCMApp.openCategory('${c.id}')" class="text-left p-5 rounded-2xl bg-neutral-900/70 hover:bg-neutral-900 border border-neutral-800 hover:border-amber-500/40 flex items-center gap-4 transition">
                  <div class="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                    <i data-lucide="${esc(c.icon)}" class="w-6 h-6"></i>
                  </div>
                  <div>
                    <div class="font-display font-bold text-base text-white">${esc(c.name)}</div>
                    <div class="text-xs text-neutral-400 mt-0.5">${esc(c.description)}</div>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- Featured Products -->
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div class="flex items-end justify-between gap-4 mb-8">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-amber-400">Top Picks</span>
              <h2 class="font-display text-3xl font-bold text-white mt-1">Featured Products</h2>
            </div>
            <button onclick="XCMApp.navigate('catalog')" class="text-sm font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1">
              View All <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${featured.map(renderProductCard).join('')}
          </div>
        </section>
      </div>
    `;
  }

  // 2. CATALOG PAGE
  function CatalogPage() {
    const { products, selectedCategory, searchQuery } = XCMStore.state;
    const categories = window.XCM_CONFIG.categories;
    const q = (searchQuery || "").toLowerCase();

    const filtered = products.filter(p => {
      if (p.status !== "active") return false;
      const matchCat = selectedCategory === "all" || p.categoryId === selectedCategory;
      const matchQ = p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.categoryName.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    return `
      <section class="page-fade max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <h1 class="font-display text-3xl font-bold text-white">Marketplace Catalog</h1>
            <p class="text-sm text-neutral-400 mt-1">Browse all verified accounts, subscriptions, and services.</p>
          </div>
          <div class="relative w-full lg:w-80">
            <i data-lucide="search" class="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
            <input type="text" value="${esc(searchQuery)}" placeholder="Search products..."
              oninput="XCMApp.setSearch(this.value)"
              class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500" />
          </div>
        </div>

        <div class="flex flex-wrap gap-2 mb-8">
          <button onclick="XCMApp.setCategory('all')" class="px-4 py-2 rounded-xl text-xs font-bold border transition ${selectedCategory === 'all' ? 'bg-amber-500 text-neutral-950 border-amber-500' : 'bg-neutral-900 text-neutral-300 border-neutral-800'}">All Items</button>
          ${categories.map(c => `
            <button onclick="XCMApp.setCategory('${c.id}')" class="px-4 py-2 rounded-xl text-xs font-bold border transition ${selectedCategory === c.id ? 'bg-amber-500 text-neutral-950 border-amber-500' : 'bg-neutral-900 text-neutral-300 border-neutral-800'}">${esc(c.name)}</button>
          `).join('')}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${filtered.length ? filtered.map(renderProductCard).join('') : '<div class="col-span-full text-center py-16 text-neutral-500">No products match your filter.</div>'}
        </div>
      </section>
    `;
  }

  // 3. PRODUCT DETAILS PAGE
  function ProductDetailsPage(productId) {
    const p = XCMStore.state.products.find(x => x.id === productId);
    if (!p) return `<div class="max-w-4xl mx-auto p-12 text-center text-neutral-400">Product not found. <button onclick="XCMApp.navigate('catalog')" class="text-amber-400 underline ml-2">Back to Catalog</button></div>`;

    const reviews = XCMStore.state.reviews.filter(r => r.productId === p.id && r.status === "approved");

    return `
      <section class="page-fade max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button onclick="XCMApp.navigate('catalog')" class="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-400 hover:text-amber-400 mb-6">
          <i data-lucide="arrow-left" class="w-4 h-4"></i> Back to Catalog
        </button>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Image Box -->
          <div class="rounded-2xl bg-gradient-to-br ${p.fallbackGradient || 'from-amber-600/20 to-neutral-950'} border border-neutral-800 overflow-hidden min-h-[300px] flex items-center justify-center relative">
            <img src="${esc(p.image)}" alt="${esc(p.name)}"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
              class="w-full h-full object-cover" />
            <div style="display:none" class="w-full h-full items-center justify-center p-12">
              <div class="w-24 h-24 rounded-3xl bg-neutral-950/80 border border-neutral-800 flex items-center justify-center text-amber-400">
                <i data-lucide="${esc(p.fallbackIcon || 'package')}" class="w-12 h-12"></i>
              </div>
            </div>
          </div>

          <!-- Info Box -->
          <div class="space-y-5">
            <div>
              <span class="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">${esc(p.categoryName)}</span>
              <h1 class="font-display text-3xl font-extrabold text-white mt-3">${esc(p.name)}</h1>
              <div class="text-xs text-neutral-400 mt-1">Seller: <strong class="text-neutral-200">${esc(p.sellerName)}</strong> • Stock: <strong class="text-emerald-400">${p.stockQuantity}</strong></div>
            </div>

            <div class="flex items-baseline gap-3">
              <span class="font-display text-4xl font-extrabold text-white">$${Number(p.discountPrice).toFixed(2)}</span>
              ${p.originalPrice > p.discountPrice ? `<span class="text-lg text-neutral-500 line-through">$${Number(p.originalPrice).toFixed(2)}</span>` : ''}
            </div>

            <p class="text-sm text-neutral-300 leading-relaxed">${esc(p.description)}</p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div class="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800">
                <div class="text-neutral-500">Warranty</div>
                <div class="text-white font-semibold mt-0.5">${esc(p.warranty)}</div>
              </div>
              <div class="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800">
                <div class="text-neutral-500">Estimated Delivery</div>
                <div class="text-white font-semibold mt-0.5">${esc(p.deliveryEstimate)}</div>
              </div>
            </div>

            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200">
              <strong>Customer Requirements:</strong> ${esc(p.customerRequirements)}
            </div>

            <div class="flex gap-3 pt-2">
              <button onclick="XCMApp.addToCart('${p.id}')" class="flex-1 py-3.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-sm transition">
                Add to Cart
              </button>
              <button onclick="XCMApp.addToCart('${p.id}'); XCMApp.navigate('checkout');" class="flex-1 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm transition glow-amber">
                Buy Now
              </button>
            </div>
          </div>
        </div>

        <!-- Reviews -->
        <div class="mt-14 pt-10 border-t border-neutral-900">
          <h2 class="font-display text-2xl font-bold text-white mb-6">Verified Reviews (${reviews.length})</h2>
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2 space-y-3">
              ${reviews.length ? reviews.map(r => `
                <div class="p-4 rounded-2xl bg-neutral-900/70 border border-neutral-800">
                  <div class="flex justify-between items-center text-xs mb-2">
                    <strong class="text-white text-sm">${esc(r.userName)}</strong>
                    <span class="text-amber-400">${'★'.repeat(r.rating)} <span class="text-neutral-500 ml-2">${esc(r.createdAt)}</span></span>
                  </div>
                  <p class="text-sm text-neutral-300">${esc(r.comment)}</p>
                </div>
              `).join('') : '<div class="text-sm text-neutral-500">No reviews yet. Be the first to share your feedback!</div>'}
            </div>

            <form onsubmit="XCMApp.submitReview(event, '${p.id}')" class="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3 h-fit">
              <h3 class="font-display font-bold text-base text-white">Write a Review</h3>
              <input id="rev-name" required placeholder="Your Name" value="${esc(XCMStore.state.currentUser?.name || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white" />
              <select id="rev-rating" class="w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-amber-400">
                <option value="5">5 Stars — Excellent</option>
                <option value="4">4 Stars — Good</option>
                <option value="3">3 Stars — Average</option>
              </select>
              <textarea id="rev-comment" required rows="3" placeholder="How was your experience?" class="w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white"></textarea>
              <button type="submit" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs transition">Submit Review</button>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  // 4. CHECKOUT PAGE
  function CheckoutPage() {
    const { cart, currentUser } = XCMStore.state;
    const { subtotal, discount, total } = XCMStore.getCartTotals();

    if (!cart.length) {
      return `
        <section class="page-fade max-w-xl mx-auto px-4 py-20 text-center">
          <h1 class="font-display text-2xl font-bold text-white">Your Cart is Empty</h1>
          <p class="text-sm text-neutral-400 mt-2">Add a gaming account or service before checking out.</p>
          <button onclick="XCMApp.navigate('catalog')" class="mt-6 px-6 py-3 rounded-xl bg-amber-500 text-neutral-950 font-bold text-sm">Browse Catalog</button>
        </section>
      `;
    }

    return `
      <section class="page-fade max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 class="font-display text-3xl font-bold text-white mb-8">Secure Escrow Checkout</h1>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form onsubmit="XCMApp.placeOrder(event)" class="lg:col-span-2 p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-4">
            <h2 class="font-display font-bold text-lg text-white">Customer &amp; Delivery Details</h2>
            <div>
              <label class="block text-xs text-neutral-400 mb-1">Full Name</label>
              <input id="co-name" required value="${esc(currentUser?.name || '')}" placeholder="e.g. Kasun Perera" class="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-sm text-white" />
            </div>
            <div>
              <label class="block text-xs text-neutral-400 mb-1">Email Address</label>
              <input id="co-email" type="email" required value="${esc(currentUser?.email || '')}" placeholder="you@example.com" class="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-sm text-white" />
            </div>
            <div>
              <label class="block text-xs text-neutral-400 mb-1">Discord Username (Required for Ticket Verification)</label>
              <input id="co-discord" required value="${esc(currentUser?.discordTag || '')}" placeholder="e.g. mr.prince" class="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-sm text-white" />
            </div>
            <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200">
              Payment Method: <strong>Manual Bank Transfer + 8-Digit Verification Code</strong>. Bank details will be displayed immediately after confirming.
            </div>
            <button type="submit" class="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm transition glow-amber">
              Confirm Order ($${total.toFixed(2)})
            </button>
          </form>

          <div class="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 h-fit space-y-4">
            <h2 class="font-display font-bold text-lg text-white">Order Summary</h2>
            <div class="space-y-3 text-xs">
              ${cart.map(i => `
                <div class="flex justify-between gap-2 text-neutral-300">
                  <span>${esc(i.name)} ×${i.qty}</span>
                  <span class="font-bold text-white">$${(i.price * i.qty).toFixed(2)}</span>
                </div>
              `).join('')}
            </div>
            <div class="border-t border-neutral-800 pt-3 space-y-1.5 text-sm">
              <div class="flex justify-between text-neutral-400"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
              ${discount > 0 ? `<div class="flex justify-between text-emerald-400"><span>Discount</span><span>-$${discount.toFixed(2)}</span></div>` : ''}
              <div class="flex justify-between text-white font-bold text-base pt-2 border-t border-neutral-800"><span>Total Due</span><span class="text-amber-400">$${total.toFixed(2)}</span></div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // 5. ORDER CONFIRMATION PAGE
  function OrderConfirmationPage(orderCode) {
    const order = XCMStore.state.orders.find(o => o.orderCode === orderCode);
    const bank = XCMStore.state.bankDetails;
    const settings = XCMStore.state.siteSettings;
    if (!order) return `<div class="max-w-xl mx-auto p-12 text-center text-neutral-400">Order not found.</div>`;

    return `
      <section class="page-fade max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div class="p-6 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center">
          <div class="text-xs font-bold uppercase tracking-widest text-amber-300">8-Digit Order Verification Code</div>
          <div class="font-mono text-4xl font-extrabold tracking-[0.2em] text-white mt-2">${esc(order.orderCode)}</div>
          <button onclick="navigator.clipboard.writeText('${esc(order.orderCode)}'); XCMApp.toast('Order code copied!')" class="mt-3 px-4 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-bold">Copy Code</button>
        </div>

        <div class="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3 text-sm">
          <h2 class="font-display font-bold text-lg text-white">Bank Deposit Instructions</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3 rounded-xl bg-neutral-950 border border-neutral-800"><span class="text-neutral-500 block">Bank Name</span><strong class="text-white">${esc(bank.bankName)}</strong></div>
            <div class="p-3 rounded-xl bg-neutral-950 border border-neutral-800"><span class="text-neutral-500 block">Account Holder</span><strong class="text-white">${esc(bank.accountHolder)}</strong></div>
            <div class="p-3 rounded-xl bg-neutral-950 border border-neutral-800"><span class="text-neutral-500 block">Account Number</span><strong class="text-amber-400 font-mono text-sm">${esc(bank.accountNumber)}</strong></div>
            <div class="p-3 rounded-xl bg-neutral-950 border border-neutral-800"><span class="text-neutral-500 block">Amount to Deposit</span><strong class="text-emerald-400 text-sm">$${Number(order.finalPrice).toFixed(2)}</strong></div>
          </div>
          <p class="text-xs text-neutral-400 pt-2">${esc(bank.paymentInstructions)}</p>
        </div>

        <div class="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3">
          <h3 class="font-display font-bold text-base text-white">Upload Payment Receipt Slip</h3>
          <input type="file" accept="image/*,.pdf" onchange="XCMApp.uploadSlip(event, '${esc(order.orderCode)}')"
            class="block w-full text-xs text-neutral-400 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-amber-500 file:text-neutral-950 hover:file:bg-amber-400" />
          <div class="text-xs text-neutral-400">
            Current Status: <strong class="text-amber-400">${esc(order.status)}</strong>
            ${order.paymentSlipName ? ` • Attached: <span class="text-emerald-400">${esc(order.paymentSlipName)}</span>` : ''}
          </div>
        </div>

        <div class="flex flex-wrap gap-3">
          <a href="${esc(settings.discordInviteUrl)}" target="_blank" class="flex-1 text-center py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition">Open Discord Ticket</a>
          <button onclick="XCMApp.navigate('track', '${esc(order.orderCode)}')" class="flex-1 py-3.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-sm transition">Track Order Live</button>
        </div>
      </section>
    `;
  }

  // 6. ORDER TRACKING PAGE
  function OrderTrackingPage(prefillCode) {
    const code = prefillCode || "";
    const order = code ? XCMStore.state.orders.find(o => o.orderCode === code) : null;
    const recent = XCMStore.state.orders.slice(0, 5);
    const steps = ["Pending Payment", "Slip Uploaded", "Payment Verified", "Processing", "Completed"];

    return `
      <section class="page-fade max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="text-center mb-8">
          <h1 class="font-display text-3xl font-bold text-white">Track Your Order</h1>
          <p class="text-sm text-neutral-400 mt-1">Enter your 8-digit verification code to view real-time status.</p>
        </div>

        <div class="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-4">
          <form onsubmit="event.preventDefault(); XCMApp.navigate('track', document.getElementById('track-code-input').value.trim())" class="flex flex-col sm:flex-row gap-3">
            <input id="track-code-input" value="${esc(code)}" maxlength="8" placeholder="Enter 8-digit code..." class="flex-1 px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 font-mono tracking-widest text-sm text-white" />
            <button type="submit" class="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm">Check Status</button>
          </form>

          ${recent.length ? `
            <div class="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
              <span>Recent orders:</span>
              ${recent.map(o => `<button onclick="XCMApp.navigate('track', '${esc(o.orderCode)}')" class="px-2.5 py-1 rounded-lg bg-neutral-950 border border-neutral-800 hover:border-amber-500 font-mono text-amber-400">${esc(o.orderCode)}</button>`).join('')}
            </div>
          ` : ''}

          ${code && !order ? `<div class="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-sm text-rose-300">Order #${esc(code)} not found.</div>` : ''}

          ${order ? `
            <div class="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-5 mt-4">
              <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-neutral-800">
                <div>
                  <div class="text-xs text-neutral-500">Order Code</div>
                  <div class="font-mono text-2xl font-extrabold text-amber-400">${esc(order.orderCode)}</div>
                </div>
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">${esc(order.status)}</span>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
                ${steps.map((s, idx) => {
                  const active = idx <= steps.indexOf(order.status);
                  return `<div class="p-2.5 rounded-xl border text-center text-[11px] font-semibold ${active ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' : 'bg-neutral-900 border-neutral-800 text-neutral-500'}">${s}</div>`;
                }).join('')}
              </div>

              <div class="text-xs text-neutral-300 space-y-1.5">
                <div><span class="text-neutral-500">Customer:</span> ${esc(order.customerName)} (${esc(order.discordUsername)})</div>
                <div><span class="text-neutral-500">Items:</span> ${order.items.map(i => `${esc(i.name)} ×${i.qty}`).join(', ')}</div>
                <div><span class="text-neutral-500">Total:</span> <strong class="text-white">$${Number(order.finalPrice).toFixed(2)}</strong></div>
                <div><span class="text-neutral-500">Created:</span> ${esc(order.createdAt)}</div>
              </div>
            </div>
          ` : ''}
        </div>
      </section>
    `;
  }

  // 7. CUSTOMER DASHBOARD
  function CustomerDashboard() {
    const { currentUser, orders } = XCMStore.state;
    const myOrders = currentUser ? orders.filter(o => o.customerEmail === currentUser.email) : orders;

    return `
      <section class="page-fade max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 class="font-display text-3xl font-bold text-white">Customer Dashboard</h1>
            <p class="text-sm text-neutral-400">${currentUser ? `Signed in as ${esc(currentUser.name)} (${esc(currentUser.email)})` : 'Showing orders placed in this browser'}</p>
          </div>
          ${!currentUser ? `<button onclick="XCMApp.openAuthModal()" class="px-4 py-2 rounded-xl bg-amber-500 text-neutral-950 font-bold text-xs">Sign In / Register</button>` : ''}
        </div>

        <div class="space-y-3">
          ${myOrders.length ? myOrders.map(o => `
            <div class="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div class="font-mono font-bold text-amber-400">#${esc(o.orderCode)} <span class="text-neutral-500 text-xs font-sans ml-2">${esc(o.createdAt)}</span></div>
                <div class="text-sm text-white mt-1">${o.items.map(i => `${esc(i.name)} ×${i.qty}`).join(', ')}</div>
                <div class="text-xs text-neutral-400 mt-0.5">Total: $${Number(o.finalPrice).toFixed(2)} • Status: <strong class="text-emerald-400">${esc(o.status)}</strong></div>
              </div>
              <div class="flex gap-2">
                <button onclick="XCMApp.navigate('confirm', '${esc(o.orderCode)}')" class="px-3.5 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs font-semibold text-white">Bank / Slip</button>
                <button onclick="XCMApp.navigate('track', '${esc(o.orderCode)}')" class="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold">Track</button>
              </div>
            </div>
          `).join('') : '<div class="p-10 rounded-2xl bg-neutral-900 border border-neutral-800 text-center text-sm text-neutral-500">No orders yet.</div>'}
        </div>
      </section>
    `;
  }

  // 8. SELLER DASHBOARD
  function SellerDashboard() {
    const sellerProducts = XCMStore.state.products.filter(p => p.isMarketplace);
    return `
      <section class="page-fade max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div>
          <h1 class="font-display text-3xl font-bold text-white">Seller Marketplace Dashboard</h1>
          <p class="text-sm text-neutral-400 mt-1">List your own gaming accounts or digital services (Commission: ${XCMStore.state.siteSettings.marketplaceCommissionPercent}%).</p>
        </div>

        <form onsubmit="XCMApp.addProduct(event, true)" class="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div class="sm:col-span-2 font-display font-bold text-base text-white">Create New Marketplace Listing</div>
          <div><label class="text-neutral-400">Product Title</label><input id="sp-name" required class="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white" /></div>
          <div>
            <label class="text-neutral-400">Category</label>
            <select id="sp-cat" class="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white">
              ${window.XCM_CONFIG.categories.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
            </select>
          </div>
          <div><label class="text-neutral-400">Original Price ($)</label><input id="sp-orig" type="number" step="0.01" required value="29.99" class="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white" /></div>
          <div><label class="text-neutral-400">Sale Price ($)</label><input id="sp-price" type="number" step="0.01" required value="19.99" class="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white" /></div>
          <div class="sm:col-span-2"><label class="text-neutral-400">Description</label><textarea id="sp-desc" required rows="3" class="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white"></textarea></div>
          <div class="sm:col-span-2"><button type="submit" class="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold">Publish Listing</button></div>
        </form>

        <div>
          <h2 class="font-display font-bold text-xl text-white mb-4">Active Marketplace Listings (${sellerProducts.length})</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${sellerProducts.map(renderProductCard).join('')}
          </div>
        </div>
      </section>
    `;
  }

  // 9. ADMIN PANEL
  function AdminPanel() {
    const { orders, products, bankDetails, siteSettings, auditLogs } = XCMStore.state;
    const totalRev = orders.filter(o => o.status === "Completed" || o.status === "Payment Verified").reduce((s, o) => s + Number(o.finalPrice), 0);

    return `
      <section class="page-fade max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 class="font-display text-3xl font-bold text-white flex items-center gap-2">
              <i data-lucide="shield-check" class="w-7 h-7 text-amber-400"></i> XCM Admin Panel
            </h1>
            <p class="text-sm text-neutral-400 mt-1">Manage orders, products, bank details, and store settings.</p>
          </div>
          <button onclick="XCMStore.resetDemoData()" class="px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-bold">Reset Default Data</button>
        </div>

        <!-- KPI Cards -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="p-4 rounded-2xl bg-neutral-900 border border-neutral-800"><div class="text-xs text-neutral-500">Total Orders</div><div class="font-display text-2xl font-extrabold text-white mt-1">${orders.length}</div></div>
          <div class="p-4 rounded-2xl bg-neutral-900 border border-neutral-800"><div class="text-xs text-neutral-500">Verified Revenue</div><div class="font-display text-2xl font-extrabold text-emerald-400 mt-1">$${totalRev.toFixed(2)}</div></div>
          <div class="p-4 rounded-2xl bg-neutral-900 border border-neutral-800"><div class="text-xs text-neutral-500">Active Products</div><div class="font-display text-2xl font-extrabold text-amber-400 mt-1">${products.length}</div></div>
          <div class="p-4 rounded-2xl bg-neutral-900 border border-neutral-800"><div class="text-xs text-neutral-500">Audit Entries</div><div class="font-display text-2xl font-extrabold text-indigo-400 mt-1">${auditLogs.length}</div></div>
        </div>

        <!-- Orders Management -->
        <div class="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-4">
          <h2 class="font-display font-bold text-lg text-white">Order Verification Queue</h2>
          ${orders.length ? orders.map(o => `
            <div class="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <div class="font-mono font-bold text-amber-400 text-sm">#${esc(o.orderCode)} — $${Number(o.finalPrice).toFixed(2)}</div>
                <div class="text-neutral-300 mt-0.5">${esc(o.customerName)} (${esc(o.customerEmail)}) • Discord: ${esc(o.discordUsername)}</div>
                <div class="text-neutral-500 mt-0.5">${o.items.map(i => `${esc(i.name)} ×${i.qty}`).join(', ')} ${o.paymentSlipName ? `• Slip: ${esc(o.paymentSlipName)}` : ''}</div>
              </div>
              <select onchange="XCMApp.updateOrderStatus('${esc(o.orderCode)}', this.value)" class="px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-700 text-white font-semibold">
                ${["Pending Payment", "Slip Uploaded", "Under Review", "Payment Verified", "Discord Verification", "Processing", "Completed", "Rejected", "Refunded"].map(st =>
                  `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`
                ).join('')}
              </select>
            </div>
          `).join('') : '<div class="text-sm text-neutral-500">No orders placed yet.</div>'}
        </div>

        <!-- Bank & Store Settings -->
        <form onsubmit="XCMApp.saveSettings(event)" class="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div class="sm:col-span-2 font-display font-bold text-lg text-white">Bank Escrow &amp; Store Settings</div>
          <div><label class="text-neutral-400">Bank Name</label><input id="adm-bank" value="${esc(bankDetails.bankName)}" class="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white" /></div>
          <div><label class="text-neutral-400">Account Holder</label><input id="adm-holder" value="${esc(bankDetails.accountHolder)}" class="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white" /></div>
          <div><label class="text-neutral-400">Account Number</label><input id="adm-acc" value="${esc(bankDetails.accountNumber)}" class="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white" /></div>
          <div><label class="text-neutral-400">Branch</label><input id="adm-branch" value="${esc(bankDetails.branch)}" class="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white" /></div>
          <div><label class="text-neutral-400">Discord Invite URL</label><input id="adm-discord" value="${esc(siteSettings.discordInviteUrl)}" class="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white" /></div>
          <div><label class="text-neutral-400">Support Email</label><input id="adm-email" value="${esc(siteSettings.supportEmail)}" class="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white" /></div>
          <div class="sm:col-span-2"><label class="text-neutral-400">Announcement Bar Text</label><input id="adm-ann" value="${esc(siteSettings.announcementText)}" class="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white" /></div>
          <div class="sm:col-span-2"><button type="submit" class="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold">Save All Settings</button></div>
        </form>
      </section>
    `;
  }

  // 10. SUPPORT PAGE
  function SupportPage() {
    const s = XCMStore.state.siteSettings;
    return `
      <section class="page-fade max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div class="text-center">
          <h1 class="font-display text-3xl font-bold text-white">Support &amp; Escrow Guide</h1>
          <p class="text-sm text-neutral-400 mt-1">Need help with an order or payment verification?</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
            <div class="text-amber-400 font-display font-bold text-lg mb-2">1. Checkout</div>
            <p class="text-xs text-neutral-400 leading-relaxed">Place your order and save your unique 8-digit verification code.</p>
          </div>
          <div class="p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
            <div class="text-amber-400 font-display font-bold text-lg mb-2">2. Bank Transfer</div>
            <p class="text-xs text-neutral-400 leading-relaxed">Deposit the exact amount and upload your receipt slip on the confirmation page.</p>
          </div>
          <div class="p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
            <div class="text-amber-400 font-display font-bold text-lg mb-2">3. Discord Delivery</div>
            <p class="text-xs text-neutral-400 leading-relaxed">Open a ticket on Discord with your 8-digit code for fast staff delivery.</p>
          </div>
        </div>

        <div class="p-6 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-neutral-900 to-amber-950/40 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 class="font-display font-bold text-lg text-white">Direct Contact</h2>
            <p class="text-xs text-neutral-400 mt-1">Email: <span class="text-amber-400">${esc(s.supportEmail)}</span></p>
          </div>
          <a href="${esc(s.discordInviteUrl)}" target="_blank" class="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs">Join XCM Discord</a>
        </div>
      </section>
    `;
  }

  // 11. LEGAL PAGE
  function LegalPage() {
    return `
      <section class="page-fade max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 text-sm text-neutral-300 leading-relaxed">
        <h1 class="font-display text-3xl font-bold text-white">Terms of Service &amp; Refund Policy</h1>
        <div class="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-4">
          <h2 class="font-display font-bold text-lg text-amber-400">1. Digital Goods &amp; Verification</h2>
          <p>All orders on XCM Store are processed through manual bank transfer escrow and verified via an 8-digit cryptographic order code. Credentials are delivered exclusively through official Discord tickets.</p>
          <h2 class="font-display font-bold text-lg text-amber-400">2. Warranty &amp; Replacements</h2>
          <p>Each product carries its specified warranty duration. If an account or subscription fails within the warranty period due to a non-buyer issue, a free replacement or store refund will be issued.</p>
          <h2 class="font-display font-bold text-lg text-amber-400">3. Privacy</h2>
          <p>Customer email addresses, Discord usernames, and payment slips are used solely for order verification and support.</p>
        </div>
      </section>
    `;
  }

  return {
    HomePage,
    CatalogPage,
    ProductDetailsPage,
    CheckoutPage,
    OrderConfirmationPage,
    OrderTrackingPage,
    CustomerDashboard,
    SellerDashboard,
    AdminPanel,
    SupportPage,
    LegalPage
  };
})();
