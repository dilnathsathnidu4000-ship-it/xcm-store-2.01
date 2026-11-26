/* ============================================================================
   XCM STORE - MAIN CONFIGURATION FILE (EDIT YOUR STORE HERE!)
   Change store name, bank details, Discord link, coupons, and products below.
   ============================================================================ */

window.XCM_CONFIG = {
  // 1. Store & Support Settings
  siteSettings: {
    storeName: "XCM STORE",
    tagline: "Digital Marketplace",
    announcementText: "Official XCM Network Store — Use code XCM10 for 10% OFF your order!",
    discordInviteUrl: "https://discord.gg/xcmnetwork",
    supportEmail: "support@xcmnetwork.com",
    storeUrl: "https://store.xcmnetwork.com",
    marketplaceCommissionPercent: 10,
    maintenanceMode: false,
    logoImage: "assets/images/Fiery_Crystalline_XCM_Logo_c4bba4c4.png"
  },

  // 2. Manual Bank Escrow Details (Edit with your real bank account)
  bankDetails: {
    bankName: "Commercial Bank of Ceylon / HNB",
    accountHolder: "XCM Network Digital Services",
    accountNumber: "8001-2345-6789",
    branch: "Colombo Main Branch",
    paymentDeadlineHours: 24,
    paymentInstructions: "Transfer the exact total amount and enter your 8-digit Order Code in the bank reference/remarks. Then upload your receipt screenshot and open a Discord ticket."
  },

  // 3. Default Admin Login (For quick testing / demo)
  adminEmails: [
    "owner@xcmnetwork.com",
    "dilnathsathnidu750@gmail.com",
    "admin@xcm.com"
  ],

  // 4. Categories
  categories: [
    { id: "gaming-accounts", name: "Gaming Accounts", icon: "gamepad-2", description: "Verified full-access PC gaming accounts" },
    { id: "discord-products", name: "Discord Products", icon: "zap", description: "Nitro subscriptions, boosts & server perks" },
    { id: "digital-services", name: "Digital Services", icon: "server", description: "Custom Minecraft/Discord server setups & GFX" }
  ],

  // 5. Promo Coupons
  coupons: [
    { id: "cp-1", code: "XCM10", type: "percentage", value: 10, minPurchase: 0, active: true },
    { id: "cp-2", code: "WELCOME5", type: "fixed", value: 5, minPurchase: 15, active: true }
  ],

  // 6. Products Catalog (Add, edit, or delete products here)
  products: [
    {
      id: "prod-mc-01",
      name: "Minecraft Java & Bedrock Full Access Account",
      categoryId: "gaming-accounts",
      categoryName: "Gaming Accounts",
      productType: "account",
      originalPrice: 34.99,
      discountPrice: 24.99,
      stockQuantity: 14,
      rating: 4.9,
      featured: true,
      status: "active",
      sellerName: "XCM Official",
      isMarketplace: false,
      warranty: "30-Day Replacement Warranty",
      deliveryEstimate: "10 - 30 Minutes via Discord",
      customerRequirements: "Provide your active Discord username at checkout for credential handover.",
      revisionPolicy: "Instant replacement if login fails on first delivery.",
      image: "assets/images/product_minecraft_account_1794043365430.jpg",
      fallbackGradient: "from-emerald-600/30 via-green-900/40 to-neutral-950",
      fallbackIcon: "gamepad-2",
      description: "Clean Full Access Minecraft Java + Bedrock Edition account. Change email, password, skin, and username freely. Hypixel unbanned and ready to play."
    },
    {
      id: "prod-gtav-02",
      name: "GTA V Premium Edition (PC Account)",
      categoryId: "gaming-accounts",
      categoryName: "Gaming Accounts",
      productType: "account",
      originalPrice: 29.99,
      discountPrice: 18.50,
      stockQuantity: 9,
      rating: 4.8,
      featured: true,
      status: "active",
      sellerName: "XCM Official",
      isMarketplace: false,
      warranty: "14-Day Account Security Warranty",
      deliveryEstimate: "15 - 45 Minutes via Discord",
      customerRequirements: "Ensure your PC has no active FiveM HWID ban.",
      revisionPolicy: "One-time replacement within warranty period.",
      image: "assets/images/product_gta_v_account_1794043367273.jpg",
      fallbackGradient: "from-amber-600/30 via-orange-900/40 to-neutral-950",
      fallbackIcon: "car",
      description: "Full access Rockstar / Epic Games PC account with GTA V Premium Online Edition. Ready for GTA Online and FiveM RP servers."
    },
    {
      id: "prod-nitro-03",
      name: "Discord Nitro Boost (1 Month Gift)",
      categoryId: "discord-products",
      categoryName: "Discord Products",
      productType: "subscription",
      originalPrice: 9.99,
      discountPrice: 6.99,
      stockQuantity: 32,
      rating: 5.0,
      featured: true,
      status: "active",
      sellerName: "XCM Official",
      isMarketplace: false,
      warranty: "Full 30-Day Duration Warranty",
      deliveryEstimate: "5 - 15 Minutes via Discord",
      customerRequirements: "Provide your Discord username to receive the official gift link.",
      revisionPolicy: "Full refund if gift link cannot be claimed.",
      image: "assets/images/product_discord_nitro_1794043366446.jpg",
      fallbackGradient: "from-indigo-600/30 via-purple-900/40 to-neutral-950",
      fallbackIcon: "zap",
      description: "Legitimate Discord Nitro with 2 Server Boosts, HD streaming, custom emoji everywhere, and 500MB upload limit. No password required."
    },
    {
      id: "prod-setup-04",
      name: "Custom Minecraft / Discord Server Setup",
      categoryId: "digital-services",
      categoryName: "Digital Services",
      productType: "service",
      originalPrice: 49.99,
      discountPrice: 35.00,
      stockQuantity: 5,
      rating: 4.9,
      featured: true,
      status: "active",
      sellerName: "XCM Dev Team",
      isMarketplace: true,
      warranty: "7-Day Post-Delivery Bug Support",
      deliveryEstimate: "2 - 4 Days",
      customerRequirements: "Share your server theme, Paper/Purpur/Forge version, and plugin list in your Discord ticket.",
      revisionPolicy: "Up to 2 free configuration revisions included.",
      image: "assets/images/product_server_setup_service_1794043367242.jpg",
      fallbackGradient: "from-cyan-600/30 via-sky-900/40 to-neutral-950",
      fallbackIcon: "server",
      description: "Professional server configuration including lag optimization, LuckPerms roles, custom menus, economy plugins, or full Discord community automation."
    },
    {
      id: "prod-boost-05",
      name: "14x Discord Server Boosts (Level 3 - 1 Month)",
      categoryId: "discord-products",
      categoryName: "Discord Products",
      productType: "subscription",
      originalPrice: 24.99,
      discountPrice: 14.99,
      stockQuantity: 18,
      rating: 4.9,
      featured: false,
      status: "active",
      sellerName: "XCM Official",
      isMarketplace: false,
      warranty: "30-Day Boost Stability Guarantee",
      deliveryEstimate: "10 - 20 Minutes",
      customerRequirements: "Provide a permanent Discord server invite link and disable anti-raid kick.",
      revisionPolicy: "Automatic refill if any boost drops early.",
      image: "assets/images/product_discord_nitro_1794043366446.jpg",
      fallbackGradient: "from-pink-600/30 via-fuchsia-900/40 to-neutral-950",
      fallbackIcon: "rocket",
      description: "Unlock Discord Server Level 3 perks instantly: Vanity URL, 100MB uploads, 384kbps audio, animated server banner, and 250 emoji slots."
    },
    {
      id: "prod-gfx-06",
      name: "Gaming Brand Logo & Banner Package",
      categoryId: "digital-services",
      categoryName: "Digital Services",
      productType: "service",
      originalPrice: 25.00,
      discountPrice: 19.00,
      stockQuantity: 10,
      rating: 4.7,
      featured: false,
      status: "active",
      sellerName: "XCM Studio",
      isMarketplace: true,
      warranty: "100% Satisfaction Guarantee",
      deliveryEstimate: "24 - 48 Hours",
      customerRequirements: "Provide brand name, color preferences, and style references.",
      revisionPolicy: "2 free design revisions included.",
      image: "assets/images/product_server_setup_service_1794043367242.jpg",
      fallbackGradient: "from-rose-600/30 via-red-900/40 to-neutral-950",
      fallbackIcon: "palette",
      description: "High-resolution custom logo, Discord server icon, and promotional social media banner tailored for gaming communities and stores."
    }
  ]
};
