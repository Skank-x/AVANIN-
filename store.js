(function () {
  'use strict';

  /* =========================================================
     0. SUPABASE CLIENT CONFIGURATION
     ========================================================= */
  const supabaseClient = window.afaneenSupabase || null;

  /* =========================================================
     1. EMBEDDED SVG ASSETS, CLOUDINARY FALLBACKS & LIVE DATA
     ========================================================= */
  function svgToDataUri(svgString) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString.trim());
  }

  const ARTWORKS_URI = {
    camelCaravanTriptych:
      'https://res.cloudinary.com/dyhlzplzb/image/upload/v1796160621/IMG-20261201-WA0006_amvcci.jpg',
    alMujahideen:
      'https://res.cloudinary.com/dyhlzplzb/image/upload/v1796162179/IMG-20261201-WA0004_sbxnfc.jpg',
    alGhazal:
      'https://res.cloudinary.com/dyhlzplzb/image/upload/v1796170134/IMG-20261201-WA0007_zsjpyq.jpg',
    alKhayl:
      'https://res.cloudinary.com/dyhlzplzb/image/upload/v1796171006/IMG-20261201-WA0003_eeo6ki.jpg',
    nafahatAlDhikr:
      'https://res.cloudinary.com/dyhlzplzb/image/upload/v1796171185/IMG-20261201-WA0001_b7umtr.jpg',
    alhamdulillahArt:
      'https://res.cloudinary.com/dyhlzplzb/image/upload/v1796160623/IMG-20261201-WA0002_lmawd1.jpg',
    canvasMacro: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
        <defs>
          <pattern id="weave" width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#E9DEC6"/>
            <path d="M0 4 H16 M0 12 H16" stroke="#D5C4A1" stroke-width="2"/>
            <path d="M4 0 V16 M12 0 V16" stroke="#C5B087" stroke-width="1.5" opacity="0.75"/>
          </pattern>
        </defs>
        <rect width="800" height="600" fill="url(#weave)"/>
        <path d="M0 0 L240 0 L190 600 L0 600 Z" fill="#B6895B"/>
        <path d="M190 0 L240 0 L190 600 L140 600 Z" fill="#8E643B" opacity="0.5"/>
        <circle cx="520" cy="300" r="150" fill="#FF6B2C" opacity="0.18"/>
        <path d="M420 220 L580 300 L420 380 Z" fill="#0F1E36" opacity="0.72"/>
      </svg>
    `),
    packagingPreview: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#FAF6EE"/>
        <rect x="175" y="105" width="450" height="390" rx="22" fill="#E3C799" stroke="#0F1E36" stroke-width="5"/>
        <rect x="205" y="135" width="390" height="330" rx="14" fill="#F3E5AB" stroke="#C59B6D" stroke-width="3" stroke-dasharray="10 8"/>
        <path d="M175 165 L235 105 L175 105 Z" fill="#FF6B2C"/>
        <path d="M625 165 L565 105 L625 105 Z" fill="#FF6B2C"/>
        <path d="M175 435 L235 495 L175 495 Z" fill="#FF6B2C"/>
        <path d="M625 435 L565 495 L625 495 Z" fill="#FF6B2C"/>
        <circle cx="400" cy="300" r="68" fill="#0F1E36"/>
        <path d="M372 300 L392 320 L432 280" fill="none" stroke="#F3E5AB" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `),
    fallbackCanvas: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#0F1E36"/>
        <rect x="40" y="40" width="720" height="520" rx="24" fill="#162642" stroke="#F3E5AB" stroke-opacity="0.35" stroke-width="3"/>
        <g transform="translate(400 265)">
          <rect x="-56" y="-56" width="112" height="112" rx="8" transform="rotate(45)" fill="none" stroke="#FF6B2C" stroke-width="6"/>
          <rect x="-36" y="-36" width="72" height="72" rx="4" transform="rotate(45)" fill="none" stroke="#F3E5AB" stroke-width="4"/>
          <polygon points="0,-24 24,0 0,24 -24,0" fill="#FF6B2C"/>
        </g>
        <text x="400" y="415" text-anchor="middle" fill="#FAF6EE" font-family="sans-serif" font-size="38" font-weight="700">أفـــانـيـن</text>
        <text x="400" y="458" text-anchor="middle" fill="#F3E5AB" font-family="sans-serif" font-size="20">لوحات كانفاس بدوية عصرية</text>
      </svg>
    `),
  };

  const CONFIG_DEFAULT_IMAGES =
    (window.AFANEEN_CONFIG && window.AFANEEN_CONFIG.DEFAULT_PRODUCT_IMAGES) || {};
  const DEFAULT_PRODUCT_IMAGES =
    Object.keys(CONFIG_DEFAULT_IMAGES).length > 0
      ? CONFIG_DEFAULT_IMAGES
      : {
          prod_camel_set: ARTWORKS_URI.camelCaravanTriptych,
          prod_mujahideen: ARTWORKS_URI.alMujahideen,
          prod_gazelle: ARTWORKS_URI.alGhazal,
          prod_horse: ARTWORKS_URI.alKhayl,
          prod_nafahat: ARTWORKS_URI.nafahatAlDhikr,
          prod_alhamdulillah: ARTWORKS_URI.alhamdulillahArt,
        };

  const DEFAULT_OG_IMAGE =
    (window.AFANEEN_CONFIG && window.AFANEEN_CONFIG.DEFAULT_OG_IMAGE) ||
    'https://res.cloudinary.com/dyhlzplzb/image/upload/v1796396983/IMG-20261130-WA0006_uoh2o3.jpg';

  const REEL_PALETTES = [
    { wallColor: '#FAF6EE', sofaColor: '#2B3B54' },
    { wallColor: '#E5DFD5', sofaColor: '#1E2838' },
    { wallColor: '#DCE2E8', sofaColor: '#37475E' },
    { wallColor: '#EDE4D3', sofaColor: '#233146' },
  ];

  function resolveProductImage(productId, dbUrl) {
    const clean = String(dbUrl || '').trim();
    if (clean) return clean;
    return DEFAULT_PRODUCT_IMAGES[productId] || ARTWORKS_URI.camelCaravanTriptych;
  }

  // Mutable live data arrays (aligned with DB defaults, hydrated live from Supabase)
  let GOVERNORATES = [
    { id: 'gov_cairo', name: 'القاهرة', shippingFee: 65, deliveryDays: '2–3 أيام عمل' },
    { id: 'gov_giza', name: 'الجيزة والشيخ زايد', shippingFee: 65, deliveryDays: '2–3 أيام عمل' },
    { id: 'gov_alex', name: 'الإسكندرية', shippingFee: 75, deliveryDays: '2–4 أيام عمل' },
    { id: 'gov_matrouh', name: 'مطروح والساحل الشمالي', shippingFee: 95, deliveryDays: '3–5 أيام عمل' },
    { id: 'gov_qalyubia', name: 'القليوبية', shippingFee: 70, deliveryDays: '2–3 أيام عمل' },
    { id: 'gov_dakahlia', name: 'الدقهلية', shippingFee: 80, deliveryDays: '3–4 أيام عمل' },
    { id: 'gov_sharqia', name: 'الشرقية', shippingFee: 80, deliveryDays: '3–4 أيام عمل' },
    { id: 'gov_gharbia', name: 'الغربية', shippingFee: 80, deliveryDays: '3–4 أيام عمل' },
    { id: 'gov_monufia', name: 'المنوفية', shippingFee: 80, deliveryDays: '3–4 أيام عمل' },
    { id: 'gov_beheira', name: 'البحيرة', shippingFee: 80, deliveryDays: '3–4 أيام عمل' },
    { id: 'gov_kafr_sheikh', name: 'كفر الشيخ', shippingFee: 85, deliveryDays: '3–4 أيام عمل' },
    { id: 'gov_damietta', name: 'دمياط', shippingFee: 85, deliveryDays: '3–4 أيام عمل' },
    { id: 'gov_port_said', name: 'بورسعيد', shippingFee: 85, deliveryDays: '3–4 أيام عمل' },
    { id: 'gov_ismailia', name: 'الإسماعيلية', shippingFee: 85, deliveryDays: '3–4 أيام عمل' },
    { id: 'gov_suez', name: 'السويس', shippingFee: 85, deliveryDays: '3–4 أيام عمل' },
    { id: 'gov_fayoum', name: 'الفيوم', shippingFee: 90, deliveryDays: '3–4 أيام عمل' },
    { id: 'gov_beni_suef', name: 'بني سويف', shippingFee: 90, deliveryDays: '3–5 أيام عمل' },
    { id: 'gov_minya', name: 'المنيا', shippingFee: 95, deliveryDays: '3–5 أيام عمل' },
    { id: 'gov_assiut', name: 'أسيوط', shippingFee: 100, deliveryDays: '4–5 أيام عمل' },
    { id: 'gov_sohag', name: 'سوهاج', shippingFee: 105, deliveryDays: '4–5 أيام عمل' },
    { id: 'gov_qena', name: 'قنا', shippingFee: 105, deliveryDays: '4–5 أيام عمل' },
    { id: 'gov_luxor', name: 'الأقصر', shippingFee: 110, deliveryDays: '4–5 أيام عمل' },
    { id: 'gov_aswan', name: 'أسوان', shippingFee: 115, deliveryDays: '4–6 أيام عمل' },
    { id: 'gov_red_sea', name: 'البحر الأحمر والغردقة', shippingFee: 110, deliveryDays: '4–5 أيام عمل' },
    { id: 'gov_new_valley', name: 'الوادي الجديد', shippingFee: 120, deliveryDays: '4–6 أيام عمل' },
    { id: 'gov_north_sinai', name: 'شمال سيناء', shippingFee: 115, deliveryDays: '4–6 أيام عمل' },
    { id: 'gov_south_sinai', name: 'جنوب سيناء (شرم الشيخ ودهب)', shippingFee: 115, deliveryDays: '4–6 أيام عمل' },
  ];

  let STANDALONE_TRIPTYCH = {
    id: 'prod_camel_set',
    title: 'لوحة قافلة الإبل',
    category: 'cat_sadu',
    categoryLabel: 'طقم 3 قطع حصري',
    subtitle: '3 قطع متكاملة · مقاس 150×60 سم',
    image: ARTWORKS_URI.camelCaravanTriptych,
    fixedPrice: 3999,
    defaultSizeId: '150×60 سم',
    customSizes: [{ id: '150×60 سم', label: '150×60 سم', price: 3999 }],
    isStandaloneTriptych: true,
  };

  let PRODUCTS = [
    {
      id: 'prod_mujahideen',
      title: 'لوحة المجاهدين',
      category: 'cat_sadu',
      categoryLabel: 'نقوش السدو والتراث',
      subtitle: 'عمل فني أصيل يجسد الشجاعة والتراث العربي العريق',
      image: ARTWORKS_URI.alMujahideen,
      defaultSizeId: '100×60 سم',
      customSizes: [{ id: '100×60 سم', label: '100×60 سم', price: 1000 }],
    },
    {
      id: 'prod_gazelle',
      title: 'لوحة الغزال',
      category: 'cat_wildlife',
      categoryLabel: 'الخيل والحياة البرية',
      subtitle: 'تجسيد فني رشيق لجمال الغزال في قلب الصحراء العربية',
      image: ARTWORKS_URI.alGhazal,
      defaultSizeId: '60×40 سم',
      customSizes: [{ id: '60×40 سم', label: '60×40 سم', price: 500 }],
    },
    {
      id: 'prod_horse',
      title: 'لوحة الخيل',
      category: 'cat_wildlife',
      categoryLabel: 'الخيل والحياة البرية',
      subtitle: 'لوحة فنية تجسد عزة وأصالة الخيل العربي في قلب الصحراء',
      image: ARTWORKS_URI.alKhayl,
      defaultSizeId: '60×40 سم',
      customSizes: [{ id: '60×40 سم', label: '60×40 سم', price: 500 }],
    },
    {
      id: 'prod_nafahat',
      title: 'لوحة نفحات الذكر',
      category: 'cat_sadu',
      categoryLabel: 'نقوش السدو والتراث',
      subtitle: 'تشكيل خطي عربي يحمل معاني الحكمة والسكينة الروحانية',
      image: ARTWORKS_URI.nafahatAlDhikr,
      defaultSizeId: '120×100 سم',
      customSizes: [{ id: '120×100 سم', label: '120×100 سم', price: 3700 }],
    },
    {
      id: 'prod_alhamdulillah',
      title: 'الحمد لله',
      category: 'cat_sadu',
      categoryLabel: 'نقوش السدو والتراث',
      subtitle: 'تصميم خطي أنيق يضفي طابعاً من السكينة والأصالة على جدرانك',
      image: ARTWORKS_URI.alhamdulillahArt,
      defaultSizeId: '120×60 سم',
      customSizes: [{ id: '120×60 سم', label: '120×60 سم', price: 2000 }],
    },
  ];

  let CUSTOMER_REELS = [
    {
      id: 'reel_1',
      customerName: 'م. آية شريف',
      city: 'الإسكندرية',
      neighborhood: 'كفر عبده',
      duration: '0:28',
      quote: 'اللوحة غيرت روح الصالة بالكامل، الألوان دافئة والتغليف وصل بدون أي خدش.',
      productId: 'prod_nafahat',
      sizeId: '120×100 سم',
      image: ARTWORKS_URI.nafahatAlDhikr,
      videoUrl: '',
      wallColor: '#FAF6EE',
      sofaColor: '#2B3B54',
    },
    {
      id: 'reel_2',
      customerName: 'أ. داليا فوزي',
      city: 'القاهرة',
      neighborhood: 'مصر الجديدة',
      duration: '0:34',
      quote: 'طقم قافلة الإبل الثلاثي فخم جداً على الواقع وفعلاً عاينت اللوحات قبل الدفع.',
      productId: 'prod_camel_set',
      sizeId: '150×60 سم',
      image: ARTWORKS_URI.camelCaravanTriptych,
      videoUrl: '',
      wallColor: '#E5DFD5',
      sofaColor: '#1E2838',
    },
    {
      id: 'reel_3',
      customerName: 'د. خالد السعيد',
      city: 'الجيزة والشيخ زايد',
      neighborhood: 'المهندسين',
      duration: '0:22',
      quote: 'المقاس الخاص طلع مظبوط بالمليمتر على الجدار وجودة الكانفس ممتازة.',
      productId: 'prod_mujahideen',
      sizeId: '100×60 سم',
      image: ARTWORKS_URI.alMujahideen,
      videoUrl: '',
      wallColor: '#DCE2E8',
      sofaColor: '#37475E',
    },
  ];

  let FILTER_TABS = [
    { id: 'all', label: 'كل التصميمات' },
    { id: 'cat_sadu', label: 'نقوش السدو والتراث' },
    { id: 'cat_wildlife', label: 'الخيل والحياة البرية' },
  ];

  let liveStoreSettings = {
    whatsappNumber: '201142463513',
    metaPixelId: '',
    tiktokPixelId: '',
    heroSubtitle: 'لوحات تحمل بين تفاصيلها سحر التراث العربي وجمال الأصالة',
    marqueePhrases: [
      'معاينة كاملة للوحة قبل الدفع',
      'دفع عند الاستلام (كاش)',
      'تغليف محمي ضد الكسر',
      'تنفيذ مقاسات خاصة حسب طلبك',
    ],
    depositEnabled: true,
    depositPercent: 50,
    depositWalletNumber: '01142463513',
    depositInstapayHandle: '',
    depositInstructions:
      'حوّل 50% عربون لتأكيد الطلب عبر فودافون كاش أو إنستاباي وارفع إسكرين شوت التحويل، والباقي يُدفع عند الاستلام بعد المعاينة.',
    seoTitle: 'أفانين – لوحات بدوية مودرن على كانفاس أصلي',
    seoDescription:
      'من روح الصحراء إلى جدرانك. لوحات كانفاس أصلية مستوحاة من تراث مطروح ونقوش السدو، معاينة قبل الاستلام وتوصيل لكل محافظات مصر.',
    seoKeywords:
      'أفانين, لوحات كانفاس, لوحات بدوية, نقوش السدو, تابلوهات مودرن, ديكور مصري, مطروح',
    ogImageUrl: DEFAULT_OG_IMAGE,
  };

  const ORDER_TRACK_STEPS = [
    { key: 'new', title: 'تم استلام الطلب', desc: 'وصل طلبك بنجاح وجاري مراجعته من فريق أفـــانـيـن.' },
    { key: 'confirming', title: 'تم تأكيد الطلب', desc: 'تم تأكيد بيانات التوصيل وجاري تحويل اللوحة للتنفيذ.' },
    { key: 'preparing', title: 'جاري التجهيز والتغليف المحمي', desc: 'يتم شد الكانفاس على الشاسيه وتغليفه بطبقات حماية ضد الكسر.' },
    { key: 'shipped', title: 'خرج للتوصيل مع المندوب', desc: 'شحنتك في الطريق إليك — يُسمح بالمعاينة الكاملة قبل الدفع.' },
    { key: 'delivered', title: 'تم التسليم بنجاح', desc: 'نتمنى أن تضيف اللوحة لمسة دافئة لمنزلك!' },
  ];

  const DEPOSIT_CHANNEL_LABELS = {
    vodafone_cash: 'فودافون كاش / محفظة إلكترونية',
    instapay: 'إنستاباي (InstaPay)',
  };

  /* =========================================================
     2. AD PIXELS (META & TIKTOK) & CART PERSISTENCE
     ========================================================= */
  const CART_STORAGE_KEY = 'afaneen_cart_v2';

  const PixelTracker = {
    metaInitialized: false,
    tiktokInitialized: false,
    init() {
      const settings = liveStoreSettings;

      if (!this.metaInitialized && /^\d{8,22}$/.test(settings.metaPixelId)) {
        this.metaInitialized = true;
        try {
          !(function (f, b, e, v, n, t, s) {
            if (f.fbq) return;
            n = f.fbq = function () {
              n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n;
            n.push = n;
            n.loaded = true;
            n.version = '2.0';
            n.queue = [];
            t = b.createElement(e);
            t.async = true;
            t.src = v;
            s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s);
          })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
          window.fbq('init', settings.metaPixelId);
          window.fbq('track', 'PageView');
        } catch (err) {
          // Ignore blocked third-party script
        }
      }

      if (!this.tiktokInitialized && /^[A-Za-z0-9]{10,32}$/.test(settings.tiktokPixelId)) {
        this.tiktokInitialized = true;
        try {
          !(function (w, d, t) {
            w.TiktokAnalyticsObject = t;
            var ttq = (w[t] = w[t] || []);
            ttq.methods = [
              'page',
              'track',
              'identify',
              'instances',
              'debug',
              'on',
              'off',
              'once',
              'ready',
              'alias',
              'group',
              'enableCookie',
              'disableCookie',
            ];
            ttq.setAndDefer = function (target, method) {
              target[method] = function () {
                target.push([method].concat(Array.prototype.slice.call(arguments, 0)));
              };
            };
            for (var i = 0; i < ttq.methods.length; i++) {
              ttq.setAndDefer(ttq, ttq.methods[i]);
            }
            ttq.load = function (e) {
              var s = 'https://analytics.tiktok.com/i18n/pixel/events.js';
              var n = d.createElement('script');
              n.type = 'text/javascript';
              n.async = true;
              n.src = s + '?sdkid=' + e + '&lib=' + t;
              var a = d.getElementsByTagName('script')[0];
              a.parentNode.insertBefore(n, a);
            };
            ttq.load(settings.tiktokPixelId);
            ttq.page();
          })(window, document, 'ttq');
        } catch (err) {
          // Ignore blocked third-party script
        }
      }
    },
    track(eventName, payload = {}) {
      try {
        if (typeof window.fbq === 'function') {
          window.fbq('track', eventName, payload);
        }
        if (window.ttq && typeof window.ttq.track === 'function') {
          const ttMap = {
            ViewContent: 'ViewContent',
            AddToCart: 'AddToCart',
            InitiateCheckout: 'InitiateCheckout',
            Purchase: 'CompletePayment',
            Lead: 'SubmitForm',
          };
          const ids = Array.isArray(payload.content_ids) ? payload.content_ids : [];
          const ttPayload = {
            content_type: payload.content_type || 'product',
            currency: payload.currency || 'EGP',
          };
          if (payload.value !== undefined) ttPayload.value = Number(payload.value) || 0;
          if (payload.num_items !== undefined) ttPayload.quantity = Number(payload.num_items) || 1;
          if (payload.content_name) ttPayload.content_name = payload.content_name;
          if (payload.order_id) ttPayload.order_id = payload.order_id;
          if (ids.length > 0) {
            ttPayload.content_id = ids[0];
            ttPayload.contents = ids.map((cid) => ({
              content_id: cid,
              content_type: 'product',
              content_name: payload.content_name || '',
            }));
          }
          window.ttq.track(ttMap[eventName] || eventName, ttPayload);
        }
      } catch (err) {
        // Never interrupt customer flow
      }
    },
  };

  function getAllCatalogProducts() {
    return STANDALONE_TRIPTYCH ? [STANDALONE_TRIPTYCH, ...PRODUCTS] : [...PRODUCTS];
  }

  function getProductSizeOptions(product) {
    if (product && Array.isArray(product.customSizes) && product.customSizes.length > 0) {
      return product.customSizes;
    }
    if (product && product.fixedSizeLabel) {
      return [
        {
          id: product.fixedSizeId || product.fixedSizeLabel,
          label: product.fixedSizeLabel,
          price: product.fixedPrice || 0,
        },
      ];
    }
    return [];
  }

  function calculateProductPrice(product, sizeId) {
    if (!product) return 0;
    const options = getProductSizeOptions(product);
    if (options.length > 0) {
      const found = options.find((s) => s.id === sizeId || s.label === sizeId) ?? options[0];
      return Number(found.price) || 0;
    }
    return Number(product.fixedPrice) || 0;
  }

  function getCartItemKey(productId, sizeId) {
    return `${productId}__${sizeId}`;
  }

  function upsertCartItem(items, incoming, delta = 1) {
    const key = getCartItemKey(incoming.productId, incoming.sizeId);
    const existing = items.find((i) => i.key === key);
    if (existing) {
      return items.map((i) =>
        i.key === key ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i
      );
    }
    return [...items, { ...incoming, key, quantity: Math.max(1, delta) }];
  }

  function updateCartQuantity(items, key, delta) {
    return items
      .map((item) =>
        item.key === key ? { ...item, quantity: item.quantity + delta } : item
      )
      .filter((item) => item.quantity > 0);
  }

  function calculateCartSummary(items, governorateId) {
    const subtotal = items.reduce(
      (sum, item) => sum + Number(item.unitPrice || 0) * Number(item.quantity || 1),
      0
    );
    const itemCount = items.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
    const gov =
      GOVERNORATES.find((g) => g.id === governorateId) ??
      GOVERNORATES[0] ?? {
        name: 'القاهرة',
        shippingFee: 65,
        deliveryDays: '2–4 أيام عمل',
      };
    const shippingFee = items.length === 0 ? 0 : Number(gov.shippingFee || 0);
    const total = subtotal + shippingFee;
    const depositPercent = Math.max(
      1,
      Math.min(100, Number(liveStoreSettings.depositPercent) || 50)
    );
    const depositAmount =
      items.length === 0 ? 0 : Math.round((total * depositPercent) / 100);
    const remainingAmount = Math.max(0, total - depositAmount);

    return {
      subtotal,
      itemCount,
      shippingFee,
      total,
      depositPercent,
      depositAmount,
      remainingAmount,
      governorateName: gov.name || '',
      deliveryDays: gov.deliveryDays || '2–4 أيام عمل',
    };
  }

  // Non-destructive initial cart load (preserves newly added DB products until hydration finishes)
  function loadCartFromStorage(strictCatalog = false) {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const catalogMap = new Map(getAllCatalogProducts().map((p) => [p.id, p]));

      return parsed.reduce((acc, item) => {
        if (
          !item ||
          typeof item.productId !== 'string' ||
          typeof item.quantity !== 'number' ||
          !Number.isFinite(item.quantity) ||
          item.quantity <= 0
        ) {
          return acc;
        }
        const safeQty = Math.max(1, Math.min(20, Math.floor(item.quantity)));
        if (catalogMap.has(item.productId)) {
          const liveProduct = catalogMap.get(item.productId);
          const freshPayload = buildCartPayload(
            liveProduct,
            item.sizeId || item.sizeLabelRaw
          );
          return upsertCartItem(acc, freshPayload, safeQty);
        }
        if (!strictCatalog && item.title && Number(item.unitPrice) > 0) {
          const preservedPayload = {
            productId: item.productId,
            title: String(item.title),
            image: String(item.image || ARTWORKS_URI.fallbackCanvas),
            sizeId: String(item.sizeId || item.sizeLabelRaw || 'standard'),
            sizeLabelRaw: String(item.sizeLabelRaw || item.sizeId || ''),
            sizeLabel: String(item.sizeLabel || item.sizeLabelRaw || ''),
            unitPrice: Number(item.unitPrice),
            isStandaloneTriptych: Boolean(item.isStandaloneTriptych),
          };
          return upsertCartItem(acc, preservedPayload, safeQty);
        }
        return acc;
      }, []);
    } catch (err) {
      return [];
    }
  }

  function saveCartToStorage(cartItems) {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (err) {
      // Storage may be unavailable
    }
  }

  function normalizeArabicDigits(value) {
    const arabicZero = '٠'.charCodeAt(0);
    const easternZero = '۰'.charCodeAt(0);
    return String(value ?? '')
      .replace(/[٠-٩]/g, (ch) => String(ch.charCodeAt(0) - arabicZero))
      .replace(/[۰-۹]/g, (ch) => String(ch.charCodeAt(0) - easternZero));
  }

  function normalizeEgyptianPhone(rawPhone) {
    const ascii = normalizeArabicDigits(rawPhone).replace(/[\s\-()]/g, '');
    if (ascii.startsWith('+20')) return '0' + ascii.slice(3);
    if (ascii.startsWith('0020')) return '0' + ascii.slice(4);
    if (ascii.startsWith('20') && ascii.length === 12) return '0' + ascii.slice(2);
    return ascii;
  }

  function validateEgyptianPhone(rawPhone) {
    const normalized = normalizeEgyptianPhone(rawPhone);
    return /^01[0125][0-9]{8}$/.test(normalized);
  }

  function validateCheckoutForm(form) {
    const errors = {};
    const trimmedName = String(form.name ?? '').trim();
    const normalizedPhone = normalizeEgyptianPhone(form.phone);
    const trimmedAddress = String(form.address ?? '').trim();

    if (trimmedName.length < 3) {
      errors.name = 'اكتب اسمك الثنائي أو الثلاثي عشان المندوب يتواصل معاك';
    }
    if (!validateEgyptianPhone(form.phone)) {
      errors.phone =
        'اكتب رقم موبايل مصري صحيح مكوّن من 11 رقم (يبدأ بـ 010 أو 011 أو 012 أو 015)';
    }
    if (!form.governorateId || !GOVERNORATES.some((g) => g.id === form.governorateId)) {
      errors.governorateId = 'اختار المحافظة';
    }
    if (trimmedAddress.length < 8) {
      errors.address = 'اكتب العنوان بالتفصيل (المنطقة، الشارع، رقم العمارة)';
    }
    if (
      form.paymentMethod === 'deposit_50' &&
      liveStoreSettings.depositEnabled &&
      !form.hasDepositProof
    ) {
      errors.depositProof =
        'ارفع صورة إسكرين شوت تحويل العربون لتأكيد الطلب، أو اختار الدفع عند الاستلام (كاش)';
    }

    return {
      valid: Object.keys(errors).length === 0,
      normalizedPhone,
      errors,
    };
  }

  function formatEgp(amount) {
    return `${Math.round(Number(amount) || 0).toLocaleString('en-US')} ج.م`;
  }

  function buildStoreWhatsAppUrl(message) {
    const phone = String(liveStoreSettings.whatsappNumber || '201142463513').replace(/\D/g, '');
    const normalized = phone.startsWith('20')
      ? phone
      : phone.startsWith('0')
        ? `2${phone}`
        : `20${phone}`;
    return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
  }

  function isPlayableVideoUrl(rawUrl) {
    const url = String(rawUrl || '').trim();
    if (!url || !/^https?:\/\//i.test(url)) return false;
    if (/^https?:\/\/(www\.)?afaneen\.eg\/reels\//i.test(url)) return false;
    const hasVideoExt = /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
    const isSupabaseMedia = /supabase\.co\/storage\/v1\/object\/public\//i.test(url);
    const isCloudinaryVideo = /res\.cloudinary\.com\/[^/]+\/video\//i.test(url);
    return hasVideoExt || isSupabaseMedia || isCloudinaryVideo;
  }

  const HOME_SECTION_HASHES = new Set(['hero', 'featured-triptych', 'catalog', 'reels']);

  function buildHashForRoute(viewName, options = {}) {
    switch (viewName) {
      case 'product': {
        const pid = options.productId || state.selectedProductId;
        return pid ? `#product/${encodeURIComponent(pid)}` : '#catalog';
      }
      case 'cart':
        return '#cart';
      case 'checkout':
        return '#checkout';
      case 'custom':
        return '#custom';
      case 'track': {
        const code = normalizeArabicDigits(String(options.orderCode || ''))
          .trim()
          .toUpperCase();
        return code ? `#track/${encodeURIComponent(code)}` : '#track';
      }
      case 'home':
      default: {
        const sec = options.scrollTo;
        return sec && HOME_SECTION_HASHES.has(sec) ? `#${sec}` : '#hero';
      }
    }
  }

  function parseRouteFromHash(rawHash) {
    const cleaned = String(rawHash || '')
      .replace(/^#\/?/, '')
      .trim();

    if (!cleaned || HOME_SECTION_HASHES.has(cleaned)) {
      return { view: 'home', scrollTo: cleaned || 'hero' };
    }
    if (cleaned.startsWith('product/')) {
      let productId = cleaned.slice('product/'.length).split('?')[0].trim();
      try {
        productId = decodeURIComponent(productId);
      } catch (err) {
        // Keep raw segment if malformed
      }
      if (productId) {
        return { view: 'product', productId };
      }
      return { view: 'home', scrollTo: 'catalog' };
    }
    if (cleaned === 'cart') return { view: 'cart' };
    if (cleaned === 'checkout') return { view: 'checkout' };
    if (cleaned === 'custom') return { view: 'custom' };
    if (cleaned === 'track' || cleaned.startsWith('track/')) {
      let orderCode = cleaned.startsWith('track/')
        ? cleaned.slice('track/'.length).split('?')[0].trim()
        : '';
      try {
        orderCode = decodeURIComponent(orderCode).toUpperCase();
      } catch (err) {
        orderCode = orderCode.toUpperCase();
      }
      return { view: 'track', orderCode };
    }

    return { view: 'home', scrollTo: 'hero' };
  }

  function updateDocumentTitle(viewName) {
    const baseTitle =
      liveStoreSettings.seoTitle || 'أفانين – لوحات بدوية مودرن على كانفاس أصلي';
    if (viewName === 'product') {
      const prod = findProduct(state.selectedProductId, true);
      document.title = prod ? `${prod.title} | أفانين` : baseTitle;
    } else if (viewName === 'cart') {
      document.title = 'سلة المشتريات | أفانين';
    } else if (viewName === 'checkout') {
      document.title = 'إتمام الطلب | أفانين';
    } else if (viewName === 'custom') {
      document.title = 'طلب مقاس خاص | أفانين';
    } else if (viewName === 'track') {
      document.title = 'تتبع حالة طلبك | أفانين';
    } else {
      document.title = baseTitle;
    }
  }

  function applySeoMetadataToDom() {
    const setMeta = (selector, attrName, attrVal, content) => {
      if (!content) return;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const title =
      liveStoreSettings.seoTitle || 'أفانين – لوحات بدوية مودرن على كانفاس أصلي';
    const desc = liveStoreSettings.seoDescription || '';
    const keywords = liveStoreSettings.seoKeywords || '';
    const ogImg = liveStoreSettings.ogImageUrl || DEFAULT_OG_IMAGE;

    setMeta('meta[name="description"]', 'name', 'description', desc);
    setMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', desc);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImg);
    setMeta('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', ogImg);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', desc);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImg);

    const ldEl = document.getElementById('afaneen-seo-jsonld');
    if (ldEl) {
      try {
        const ldObj = JSON.parse(ldEl.textContent || '{}');
        ldObj.description = desc || ldObj.description;
        ldObj.image = ogImg || ldObj.image;
        ldEl.textContent = JSON.stringify(ldObj);
      } catch (err) {
        // Keep existing JSON-LD
      }
    }

    updateDocumentTitle(state.activeView);
  }

  /* =========================================================
     IMAGE COMPRESSION (<= 5MB FOR WALL UPLOADS & DEPOSIT PROOFS)
     ========================================================= */
  const MAX_IMAGE_INPUT_BYTES = 12 * 1024 * 1024;
  const MAX_STORAGE_BYTES = 4.8 * 1024 * 1024;

  function dataUrlToJpegBlob(dataUrl) {
    try {
      const parts = String(dataUrl || '').split(',');
      if (parts.length < 2) return null;
      const binary = atob(parts[1]);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
      return new Blob([bytes], { type: 'image/jpeg' });
    } catch (err) {
      return null;
    }
  }

  function canvasToBlobAsync(canvas, quality) {
    return new Promise((resolve) => {
      if (canvas.toBlob) {
        canvas.toBlob((blob) => resolve(blob), 'image/jpeg', quality);
      } else {
        resolve(dataUrlToJpegBlob(canvas.toDataURL('image/jpeg', quality)));
      }
    });
  }

  function compressImageFile(file, maxSide = 1200) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('اختار ملف صورة صحيح (JPG أو PNG أو WebP)'));
        return;
      }
      if (file.size > MAX_IMAGE_INPUT_BYTES) {
        reject(new Error('حجم الصورة كبير جداً — اختار صورة أقل من 12 ميجابايت'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('تعذر قراءة الصورة، جرّب صورة تانية'));
      reader.onload = (ev) => {
        const rawDataUrl = String(ev.target?.result || '');
        const img = new Image();
        img.onerror = () => reject(new Error('ملف الصورة غير صالح'));
        img.onload = async () => {
          let w = img.width;
          let h = img.height;
          if (w > maxSide || h > maxSide) {
            if (w >= h) {
              h = Math.round((h * maxSide) / w);
              w = maxSide;
            } else {
              w = Math.round((w * maxSide) / h);
              h = maxSide;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            if (file.size > MAX_STORAGE_BYTES) {
              reject(new Error('حجم الصورة يتجاوز الحد الأقصى المسموح به (5 ميجابايت)'));
              return;
            }
            resolve({ dataUrl: rawDataUrl, blob: file });
            return;
          }

          ctx.drawImage(img, 0, 0, w, h);
          let quality = 0.84;
          let dataUrl = canvas.toDataURL('image/jpeg', quality);
          let blob = await canvasToBlobAsync(canvas, quality);

          if (!blob) {
            blob = dataUrlToJpegBlob(dataUrl);
          }

          if (blob && blob.size > MAX_STORAGE_BYTES) {
            quality = 0.62;
            dataUrl = canvas.toDataURL('image/jpeg', quality);
            blob = (await canvasToBlobAsync(canvas, quality)) || dataUrlToJpegBlob(dataUrl);
          }

          if (!blob || blob.size > MAX_STORAGE_BYTES) {
            reject(new Error('حجم الصورة بعد الضغط يتجاوز 5 ميجابايت — اختار صورة أصغر'));
            return;
          }

          resolve({ dataUrl, blob });
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  /* =========================================================
     3. APPLICATION STATE & SUPABASE LIVE HYDRATION
     ========================================================= */
  function buildInitialCardConfigs() {
    const map = {};
    getAllCatalogProducts().forEach((p) => {
      map[p.id] = { sizeId: p.defaultSizeId };
    });
    return map;
  }

  function buildCartPayload(product, sizeId) {
    const options = getProductSizeOptions(product);
    const sizeObj =
      options.find((s) => s.id === sizeId || s.label === sizeId) ??
      options[0] ?? {
        id: product.defaultSizeId || 'standard',
        label: product.defaultSizeId || '',
        price: product.fixedPrice || 0,
      };
    return {
      productId: product.id,
      title: product.title,
      image: product.image,
      sizeId: sizeObj.id,
      sizeLabelRaw: sizeObj.label,
      sizeLabel: product.isStandaloneTriptych ? `3 قطع · ${sizeObj.label}` : sizeObj.label,
      unitPrice: Number(sizeObj.price) || 0,
      isStandaloneTriptych: Boolean(product.isStandaloneTriptych),
    };
  }

  const state = {
    isHydrated: false,
    activeView: 'home',
    selectedProductId: STANDALONE_TRIPTYCH.id,
    productDetailQty: 1,
    cart: [],
    activeCategory: 'all',
    cardConfigs: buildInitialCardConfigs(),
    checkout: {
      directItem: null,
      galleryIndex: 0,
      galleryItemIndex: 0,
      name: '',
      phone: '',
      governorateId: GOVERNORATES[0].id,
      address: '',
      paymentMethod: 'cod', // 'cod' | 'deposit_50'
      depositMethod: 'vodafone_cash', // 'vodafone_cash' | 'instapay'
      depositProofDataUrl: '',
      depositProofBlob: null,
      depositProofName: '',
      uploadedProofPath: '',
      errors: {},
      submitError: '',
      isSubmitting: false,
      receipt: null,
    },
    customOrder: {
      widthCm: '120',
      heightCm: '80',
      phone: '',
      notes: '',
      wallPhotoDataUrl: '',
      wallPhotoBlob: null,
      wallPhotoName: '',
      uploadedWallPhotoUrl: '',
      error: '',
      isSubmitting: false,
      submitted: false,
      submittedCode: '',
    },
    tracking: {
      orderCode: '',
      phone: '',
      error: '',
      isLoading: false,
      foundOrder: null,
    },
  };

  state.cart = loadCartFromStorage(false);

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function findProduct(id, strict = false) {
    if (STANDALONE_TRIPTYCH && id === STANDALONE_TRIPTYCH.id) return STANDALONE_TRIPTYCH;
    const found = PRODUCTS.find((p) => p.id === id);
    if (found) return found;
    if (strict) return null;
    return PRODUCTS[0] ?? STANDALONE_TRIPTYCH ?? null;
  }

  function getAvailableDepositChannels() {
    const channels = [];
    const wallet = String(liveStoreSettings.depositWalletNumber || '').trim();
    const instapay = String(liveStoreSettings.depositInstapayHandle || '').trim();
    if (wallet) {
      channels.push({
        key: 'vodafone_cash',
        label: 'فودافون كاش / محفظة',
        accountLabel: 'رقم المحفظة للتحويل',
        accountValue: wallet,
      });
    }
    if (instapay) {
      channels.push({
        key: 'instapay',
        label: 'إنستاباي (InstaPay)',
        accountLabel: 'عنوان إنستاباي للتحويل',
        accountValue: instapay,
      });
    }
    if (channels.length === 0) {
      const fallbackPhone = normalizeEgyptianPhone(
        liveStoreSettings.whatsappNumber || '01142463513'
      );
      channels.push({
        key: 'vodafone_cash',
        label: 'فودافون كاش / محفظة',
        accountLabel: 'رقم التحويل',
        accountValue: fallbackPhone,
      });
    }
    return channels;
  }

  function ensureValidDepositChannel() {
    const channels = getAvailableDepositChannels();
    if (!channels.some((c) => c.key === state.checkout.depositMethod)) {
      state.checkout.depositMethod = channels[0].key;
    }
    return channels;
  }

  function applyStoreSettingsToDom() {
    const heroSubEl = document.querySelector('.hero-subtitle');
    if (heroSubEl && liveStoreSettings.heroSubtitle) {
      heroSubEl.textContent = liveStoreSettings.heroSubtitle;
    }

    const marqueeTrack = document.querySelector('#marquee .animate-marquee-rtl');
    if (
      marqueeTrack &&
      Array.isArray(liveStoreSettings.marqueePhrases) &&
      liveStoreSettings.marqueePhrases.length > 0
    ) {
      const sepSvg = `<svg viewBox="0 0 16 16" fill="none" class="sadu-sep" aria-hidden="true"><path d="M8 1L15 8L8 15L1 8L8 1Z" stroke="currentColor" stroke-width="1.5" /><path d="M8 4.5L11.5 8L8 11.5L4.5 8L8 4.5Z" fill="currentColor" /></svg>`;
      const groupInner = liveStoreSettings.marqueePhrases
        .map((phrase) => `<span class="marquee-item">★ ${escapeHtml(phrase)}</span>${sepSvg}`)
        .join('');
      marqueeTrack.innerHTML = `<div class="marquee-group">${groupInner}</div><div class="marquee-group" aria-hidden="true">${groupInner}</div>`;
    }

    applySeoMetadataToDom();
  }

  async function hydrateFromSupabase() {
    if (!supabaseClient) {
      state.isHydrated = true;
      return;
    }
    try {
      const [catRes, prodRes, govRes, reelRes, setRes] = await Promise.all([
        supabaseClient
          .from('categories')
          .select('id, name, slug, sort_order, is_active')
          .eq('is_active', true)
          .order('sort_order', { ascending: true }),
        supabaseClient
          .from('products')
          .select(
            'id, title, subtitle, category_id, is_exclusive_set, badge_text, image_url, sizes, sort_order, is_available'
          )
          .eq('is_available', true)
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: true }),
        supabaseClient
          .from('governorates')
          .select('id, name, shipping_fee, delivery_days, sort_order, is_active')
          .eq('is_active', true)
          .order('sort_order', { ascending: true }),
        supabaseClient
          .from('reels')
          .select(
            'id, customer_name, governorate, neighborhood, quote, product_id, duration, video_url, cover_url, is_visible, created_at'
          )
          .eq('is_visible', true)
          .order('created_at', { ascending: false }),
        supabaseClient
          .from('store_settings')
          .select(
            'whatsapp_number, hero_subtitle, marquee_phrases, meta_pixel_id, tiktok_pixel_id, deposit_enabled, deposit_percent, deposit_wallet_number, deposit_instapay_handle, deposit_instructions, seo_title, seo_description, seo_keywords, og_image_url'
          )
          .eq('id', 'settings_main')
          .maybeSingle(),
      ]);

      const catNameMap = new Map();
      if (!catRes.error && Array.isArray(catRes.data)) {
        FILTER_TABS = [
          { id: 'all', label: 'كل التصميمات' },
          ...catRes.data.map((c) => {
            catNameMap.set(c.id, c.name);
            return { id: c.id, label: c.name };
          }),
        ];
        if (state.activeCategory !== 'all' && !catNameMap.has(state.activeCategory)) {
          state.activeCategory = 'all';
        }
      }

      if (!prodRes.error && Array.isArray(prodRes.data)) {
        const mapped = prodRes.data.map((p) => {
          const rawSizes = Array.isArray(p.sizes) ? p.sizes : [];
          const cleanSizes = rawSizes
            .map((s) => ({
              id: String(s.label || '').trim(),
              label: String(s.label || '').trim(),
              price: Number(s.price) || 0,
            }))
            .filter((s) => s.label && s.price > 0);
          const firstSize = cleanSizes[0] || {
            id: 'مقاس قياسي',
            label: 'مقاس قياسي',
            price: 0,
          };
          return {
            id: p.id,
            title: p.title,
            category: p.category_id || '',
            categoryLabel: p.is_exclusive_set
              ? p.badge_text || 'طقم 3 قطع حصري'
              : catNameMap.get(p.category_id) || 'لوحات كانفاس',
            subtitle: p.subtitle || '',
            image: resolveProductImage(p.id, p.image_url),
            defaultSizeId: firstSize.id,
            fixedPrice: firstSize.price,
            customSizes: cleanSizes,
            isStandaloneTriptych: Boolean(p.is_exclusive_set),
          };
        });

        STANDALONE_TRIPTYCH = mapped.find((p) => p.isStandaloneTriptych) || null;
        PRODUCTS = mapped.filter((p) => !p.isStandaloneTriptych);

        const nextConfigs = {};
        getAllCatalogProducts().forEach((p) => {
          const prev = state.cardConfigs[p.id];
          const hasPrev = prev && p.customSizes.some((s) => s.id === prev.sizeId);
          nextConfigs[p.id] = { sizeId: hasPrev ? prev.sizeId : p.defaultSizeId };
        });
        state.cardConfigs = nextConfigs;

        // Reconcile stored cart strictly against live DB catalog now that hydration succeeded
        state.cart = loadCartFromStorage(true);
        saveCartToStorage(state.cart);
      }

      if (!govRes.error && Array.isArray(govRes.data)) {
        GOVERNORATES = govRes.data.map((g) => ({
          id: g.id,
          name: g.name,
          shippingFee: Number(g.shipping_fee) || 0,
          deliveryDays: g.delivery_days || '3–5 أيام عمل',
        }));
        if (
          GOVERNORATES.length > 0 &&
          !GOVERNORATES.some((g) => g.id === state.checkout.governorateId)
        ) {
          state.checkout.governorateId = GOVERNORATES[0].id;
        }
      }

      if (!reelRes.error && Array.isArray(reelRes.data)) {
        const allProds = getAllCatalogProducts();
        const prodMap = new Map(allProds.map((p) => [p.id, p]));
        CUSTOMER_REELS = reelRes.data.map((r, idx) => {
          const linked = prodMap.get(r.product_id) || allProds[0];
          const palette = REEL_PALETTES[idx % REEL_PALETTES.length];
          return {
            id: r.id,
            customerName: r.customer_name,
            city: r.governorate || '',
            neighborhood: r.neighborhood || '',
            duration: r.duration || '0:25',
            quote: r.quote || '',
            productId: linked ? linked.id : '',
            sizeId: linked ? linked.defaultSizeId : '',
            image:
              String(r.cover_url || '').trim() ||
              (linked ? linked.image : ARTWORKS_URI.alMujahideen),
            videoUrl: String(r.video_url || '').trim(),
            wallColor: palette.wallColor,
            sofaColor: palette.sofaColor,
          };
        });
      }

      if (!setRes.error && setRes.data) {
        const s = setRes.data;
        liveStoreSettings = {
          whatsappNumber:
            String(s.whatsapp_number || '201142463513').replace(/\D/g, '') || '201142463513',
          metaPixelId: String(s.meta_pixel_id || '').trim(),
          tiktokPixelId: String(s.tiktok_pixel_id || '').trim(),
          heroSubtitle:
            String(s.hero_subtitle || '').trim() || liveStoreSettings.heroSubtitle,
          marqueePhrases:
            Array.isArray(s.marquee_phrases) && s.marquee_phrases.length > 0
              ? s.marquee_phrases
              : liveStoreSettings.marqueePhrases,
          depositEnabled: s.deposit_enabled !== false,
          depositPercent: Math.max(1, Math.min(100, Number(s.deposit_percent) || 50)),
          depositWalletNumber: String(s.deposit_wallet_number || '').trim(),
          depositInstapayHandle: String(s.deposit_instapay_handle || '').trim(),
          depositInstructions:
            String(s.deposit_instructions || '').trim() ||
            liveStoreSettings.depositInstructions,
          seoTitle: String(s.seo_title || '').trim() || liveStoreSettings.seoTitle,
          seoDescription:
            String(s.seo_description || '').trim() || liveStoreSettings.seoDescription,
          seoKeywords:
            String(s.seo_keywords || '').trim() || liveStoreSettings.seoKeywords,
          ogImageUrl: String(s.og_image_url || '').trim() || DEFAULT_OG_IMAGE,
        };
        if (!liveStoreSettings.depositEnabled) {
          state.checkout.paymentMethod = 'cod';
        }
        ensureValidDepositChannel();
        applyStoreSettingsToDom();
        PixelTracker.init();
      }

      state.isHydrated = true;

      renderStandaloneTriptych();
      renderCatalog();
      renderReels();
      updateCartBadge();
      if (state.activeView === 'product') {
        const viewedProduct = findProduct(state.selectedProductId, true);
        if (viewedProduct) {
          const cfg = state.cardConfigs[viewedProduct.id] ?? {
            sizeId: viewedProduct.defaultSizeId,
          };
          PixelTracker.track('ViewContent', {
            content_ids: [viewedProduct.id],
            content_name: viewedProduct.title,
            content_type: 'product',
            value: calculateProductPrice(viewedProduct, cfg.sizeId),
            currency: 'EGP',
          });
        }
        renderProductPage();
        updateDocumentTitle('product');
      } else if (state.activeView === 'cart') {
        renderCartPage();
      } else if (state.activeView === 'checkout') {
        renderCheckoutPage();
      }
    } catch (err) {
      state.isHydrated = true;
      console.warn('Afaneen Supabase hydration fallback:', err);
      if (state.activeView === 'product') renderProductPage();
    }
  }

  function resetDepositUploadState() {
    state.checkout.depositProofDataUrl = '';
    state.checkout.depositProofBlob = null;
    state.checkout.depositProofName = '';
    state.checkout.uploadedProofPath = '';
  }

  function navigateTo(viewName, options = {}) {
    const previousView = state.activeView;
    const previousProductId = state.selectedProductId;

    // Clear previous completed receipt once customer leaves checkout
    if (previousView === 'checkout' && viewName !== 'checkout') {
      state.checkout.receipt = null;
    }

    state.activeView = viewName;

    const resolvedScrollTo =
      options.scrollTo === 'featured-triptych' && !STANDALONE_TRIPTYCH
        ? 'catalog'
        : options.scrollTo;

    const views = ['home', 'product', 'cart', 'checkout', 'custom', 'track'];
    views.forEach((v) => {
      const el = document.getElementById(`view-${v}`);
      if (el) {
        el.hidden = true;
        el.classList.remove('page-enter');
      }
    });

    if (viewName === 'product') {
      const targetProdId = options.productId || state.selectedProductId;
      if (previousView !== 'product' || targetProdId !== previousProductId) {
        state.productDetailQty = 1;
      }
      if (options.productId) {
        state.selectedProductId = options.productId;
      }
      const viewedProduct = findProduct(state.selectedProductId, true);
      if (viewedProduct) {
        const cfg = state.cardConfigs[viewedProduct.id] ?? {
          sizeId: viewedProduct.defaultSizeId,
        };
        PixelTracker.track('ViewContent', {
          content_ids: [viewedProduct.id],
          content_name: viewedProduct.title,
          content_type: 'product',
          value: calculateProductPrice(viewedProduct, cfg.sizeId),
          currency: 'EGP',
        });
      }
      renderProductPage();
    } else if (viewName === 'cart') {
      renderCartPage();
    } else if (viewName === 'checkout') {
      renderCheckoutPage();
    } else if (viewName === 'custom') {
      renderCustomPage();
    } else if (viewName === 'track') {
      if (options.orderCode) state.tracking.orderCode = options.orderCode;
      if (options.phone) state.tracking.phone = options.phone;
      renderTrackPage();
    }

    updateDocumentTitle(viewName);

    const targetHash = buildHashForRoute(viewName, {
      productId: state.selectedProductId,
      scrollTo: resolvedScrollTo,
      orderCode: options.orderCode,
    });
    const historyStatePayload = {
      view: viewName,
      productId: state.selectedProductId,
      scrollTo: resolvedScrollTo || null,
      orderCode: options.orderCode || null,
    };

    const shouldPushHistory =
      !options.fromPopState &&
      !options.replaceHistory &&
      (viewName !== previousView ||
        (viewName === 'product' && state.selectedProductId !== previousProductId) ||
        window.location.hash !== targetHash);

    try {
      if (options.replaceHistory) {
        window.history.replaceState(historyStatePayload, '', targetHash);
      } else if (shouldPushHistory) {
        window.history.pushState(historyStatePayload, '', targetHash);
      }
    } catch (err) {
      // Gracefully ignore in restricted origins
    }

    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';

    const activeEl = document.getElementById(`view-${viewName}`);
    if (activeEl) {
      activeEl.hidden = false;
    }

    if (viewName === 'home' && resolvedScrollTo && resolvedScrollTo !== 'hero') {
      const targetSection = document.getElementById(resolvedScrollTo);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'auto', block: 'start' });
      } else {
        window.scrollTo(0, 0);
        root.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    } else {
      window.scrollTo(0, 0);
      root.scrollTop = 0;
      document.body.scrollTop = 0;
    }

    if (activeEl) {
      void activeEl.offsetWidth;
      activeEl.classList.add('page-enter');
    }

    window.requestAnimationFrame(() => {
      root.style.scrollBehavior = '';
    });
  }

  function addToCart(product, sizeId, quantity = 1) {
    if (!product) return;
    const safeQty = Math.max(1, Math.min(20, Math.floor(Number(quantity) || 1)));
    const payload = buildCartPayload(product, sizeId);
    state.cart = upsertCartItem(state.cart, payload, safeQty);
    saveCartToStorage(state.cart);
    updateCartBadge();
    PixelTracker.track('AddToCart', {
      content_ids: [payload.productId],
      content_name: payload.title,
      content_type: 'product',
      num_items: safeQty,
      value: payload.unitPrice * safeQty,
      currency: 'EGP',
    });
  }

  function orderNow(product, sizeId, quantity = 1) {
    if (!product) return;
    const safeQty = Math.max(1, Math.min(20, Math.floor(Number(quantity) || 1)));
    const payload = buildCartPayload(product, sizeId);
    state.checkout.directItem = {
      ...payload,
      key: getCartItemKey(payload.productId, payload.sizeId),
      quantity: safeQty,
    };
    state.checkout.galleryIndex = 0;
    state.checkout.galleryItemIndex = 0;
    state.checkout.receipt = null;
    state.checkout.errors = {};
    state.checkout.submitError = '';
    resetDepositUploadState();
    PixelTracker.track('InitiateCheckout', {
      content_ids: [payload.productId],
      content_name: payload.title,
      num_items: safeQty,
      value: payload.unitPrice * safeQty,
      currency: 'EGP',
    });
    navigateTo('checkout');
  }

  function openOverlay(name) {
    const el = document.getElementById(`${name}-overlay`);
    if (el) {
      el.hidden = false;
      document.body.classList.add('is-modal-open');
    }
  }

  function closeOverlay(name) {
    const el = document.getElementById(`${name}-overlay`);
    if (el) {
      el.hidden = true;
      if (name === 'reel') {
        const video = el.querySelector('video');
        if (video) {
          video.pause();
          video.removeAttribute('src');
          video.load();
        }
      }
    }

    const anyOpen = ['menu', 'reel'].some((id) => {
      const overlay = document.getElementById(`${id}-overlay`);
      return overlay && !overlay.hidden;
    });
    if (!anyOpen) {
      document.body.classList.remove('is-modal-open');
    }
  }

  function syncExclusiveNavLinks() {
    const hasExclusive = Boolean(STANDALONE_TRIPTYCH);
    const title = hasExclusive ? String(STANDALONE_TRIPTYCH.title || 'الطقم الحصري').trim() : '';
    const badge = hasExclusive ? String(STANDALONE_TRIPTYCH.categoryLabel || '').trim() : '';

    document.querySelectorAll('a[data-nav-home="featured-triptych"]').forEach((link) => {
      const parentLi =
        link.parentElement && link.parentElement.tagName === 'LI' ? link.parentElement : null;
      if (!hasExclusive) {
        if (parentLi) parentLi.hidden = true;
        else link.hidden = true;
        return;
      }

      if (parentLi) parentLi.hidden = false;
      link.hidden = false;

      if (link.closest('.desktop-nav')) {
        link.textContent = title;
      } else {
        const showBadge = badge && !title.includes(badge);
        link.textContent = showBadge ? `${title} (${badge})` : title;
      }
    });

    const heroPrimaryCta = document.querySelector('#hero .hero-ctas a.btn-primary-cta');
    if (heroPrimaryCta) {
      heroPrimaryCta.setAttribute('href', hasExclusive ? '#featured-triptych' : '#catalog');
    }

    const sectionTitleEl = document.querySelector('#featured-triptych .section-title');
    if (sectionTitleEl && hasExclusive && badge) {
      sectionTitleEl.textContent = badge;
    }
  }

  /* =========================================================
     STANDALONE EXCLUSIVE 3-PIECE PRODUCT RENDERING
     ========================================================= */
  function renderStandaloneTriptych() {
    const sectionEl = document.getElementById('featured-triptych');
    const mountEl = document.getElementById('standalone-triptych-mount');
    syncExclusiveNavLinks();
    if (!mountEl || !sectionEl) return;

    if (!STANDALONE_TRIPTYCH) {
      sectionEl.hidden = true;
      return;
    }
    sectionEl.hidden = false;

    const p = STANDALONE_TRIPTYCH;
    const sizeOptions = getProductSizeOptions(p);
    const cfg = state.cardConfigs[p.id] ?? { sizeId: p.defaultSizeId };
    const activeSize = sizeOptions.find((s) => s.id === cfg.sizeId) ?? sizeOptions[0];
    const livePrice = activeSize ? activeSize.price : p.fixedPrice;

    const sizePillsHtml =
      sizeOptions.length > 1
        ? `
          <div class="card-option-group">
            <span class="card-option-label">اختار المقاس الإجمالي للطقم:</span>
            <div class="card-pills-row">
              ${sizeOptions
                .map((sz) => {
                  const active = sz.id === cfg.sizeId;
                  return `
                    <button
                      type="button"
                      class="option-pill ${active ? 'is-active' : ''}"
                      data-product-id="${escapeHtml(p.id)}"
                      data-card-size="${escapeHtml(sz.id)}"
                      aria-pressed="${active}"
                    >
                      ${escapeHtml(sz.label)}
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
        : '';

    mountEl.innerHTML = `
      <article class="standalone-triptych-card" data-product-card="${escapeHtml(p.id)}" data-standalone-card="${escapeHtml(p.id)}">
        <div class="standalone-media-col">
          <div class="standalone-full-image-wrap clickable-art-trigger" data-open-product="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="${escapeHtml(p.title)}">
            <img
              src="${escapeHtml(p.image)}"
              alt="${escapeHtml(p.title)} - طقم 3 قطع"
              data-fallback-prod-id="${escapeHtml(p.id)}"
              class="standalone-full-image"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="standalone-info-col">
          <div>
            <span class="art-cat-tag">${escapeHtml(p.categoryLabel)}</span>
            <h3 class="clickable-art-trigger" data-open-product="${escapeHtml(p.id)}" role="button" tabindex="0" style="margin:0.2rem 0 0;font-size:1.5rem;font-weight:700;color:var(--navy-royal);line-height:1.28;">
              ${escapeHtml(p.title)}
            </h3>
            ${p.subtitle ? `<p style="margin:0.35rem 0 0;font-size:0.84rem;color:rgba(15,30,54,0.74);">${escapeHtml(p.subtitle)}</p>` : ''}
          </div>

          <div class="standalone-specs-grid">
            <div class="standalone-spec-box">
              <span class="standalone-spec-label">عدد القطع</span>
              <span class="standalone-spec-value">3 قطع متكاملة</span>
            </div>
            <div class="standalone-spec-box">
              <span class="standalone-spec-label">المقاس المختار</span>
              <span class="standalone-spec-value tabular-nums" data-standalone-size-display>${escapeHtml(activeSize ? activeSize.label : '150×60 سم')}</span>
            </div>
          </div>

          ${sizePillsHtml}

          <div class="art-card-footer">
            <div class="art-price-row">
              <div>
                <span style="display:block;font-size:0.72rem;font-weight:700;color:rgba(15,30,54,0.62);">السعر الشامل للطقم</span>
                <span class="art-live-price tabular-nums" style="font-size:1.55rem;font-weight:700;color:var(--navy-royal);">${escapeHtml(formatEgp(livePrice))}</span>
              </div>
              <span class="art-preview-note">معاينة قبل الدفع</span>
            </div>

            <div class="art-card-btns">
              <button
                type="button"
                class="btn-order-now"
                data-order-product="${escapeHtml(p.id)}"
                aria-label="اطلب الآن ${escapeHtml(p.title)}"
              >
                اطلب الآن
              </button>
              <button
                type="button"
                class="btn-add-cart"
                data-add-product="${escapeHtml(p.id)}"
                aria-label="أضف ${escapeHtml(p.title)} للسلة"
              >
                + أضف للسلة
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* =========================================================
     INDEPENDENT HORIZONTAL CATALOG RENDERING (WITH CATEGORIES)
     ========================================================= */
  function buildProductCardHtml(product) {
    const sizeOptions = getProductSizeOptions(product);
    const cfg = state.cardConfigs[product.id] ?? { sizeId: product.defaultSizeId };
    const livePrice = calculateProductPrice(product, cfg.sizeId);

    const sizePillsHtml = sizeOptions
      .map((sz) => {
        const active = cfg.sizeId === sz.id;
        return `
          <button
            type="button"
            class="option-pill ${active ? 'is-active' : ''}"
            data-product-id="${escapeHtml(product.id)}"
            data-card-size="${escapeHtml(sz.id)}"
            aria-pressed="${active}"
          >
            ${escapeHtml(sz.label)}
          </button>
        `;
      })
      .join('');

    return `
      <article class="product-card" data-product-card="${escapeHtml(product.id)}">
        <div class="art-card-media">
          <div class="art-card-frame-wrap clickable-art-trigger" data-open-product="${escapeHtml(product.id)}" role="button" tabindex="0" aria-label="عرض تفاصيل ${escapeHtml(product.title)}">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.title)}"
              data-fallback-prod-id="${escapeHtml(product.id)}"
              class="art-card-main-img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="art-card-body">
          <div>
            <span class="art-cat-tag">${escapeHtml(product.categoryLabel)}</span>
            <h3 class="art-title clickable-art-trigger" data-open-product="${escapeHtml(product.id)}" role="button" tabindex="0">${escapeHtml(product.title)}</h3>
            <p class="art-subtitle">${escapeHtml(product.subtitle)}</p>
          </div>

          <div class="card-option-group">
            <span class="card-option-label">المقاس:</span>
            <div class="card-pills-row">${sizePillsHtml}</div>
          </div>

          <div class="art-card-footer">
            <div class="art-price-row">
              <span class="art-live-price tabular-nums">${escapeHtml(formatEgp(livePrice))}</span>
              <span class="art-preview-note">معاينة قبل الدفع</span>
            </div>

            <div class="art-card-btns">
              <button
                type="button"
                class="btn-order-now"
                data-order-product="${escapeHtml(product.id)}"
                aria-label="اطلب الآن ${escapeHtml(product.title)}"
              >
                اطلب الآن
              </button>
              <button
                type="button"
                class="btn-add-cart"
                data-add-product="${escapeHtml(product.id)}"
                aria-label="أضف ${escapeHtml(product.title)} للسلة"
              >
                + أضف للسلة
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    const tabsEl = document.getElementById('filter-tabs');
    if (tabsEl) {
      tabsEl.innerHTML = FILTER_TABS.map((tab) => {
        const active = state.activeCategory === tab.id;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${active}"
            class="filter-tab ${active ? 'is-active' : ''}"
            data-filter-cat="${escapeHtml(tab.id)}"
          >
            ${escapeHtml(tab.label)}
          </button>
        `;
      }).join('');
    }

    const trackEl = document.getElementById('catalog-track');
    if (!trackEl) return;

    const list =
      state.activeCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === state.activeCategory);

    if (list.length === 0) {
      trackEl.innerHTML = `<div class="surface-card-light" style="width:100%;text-align:center;padding:2rem;">لا توجد لوحات متاحة حالياً في هذا القسم.</div>`;
      return;
    }

    trackEl.innerHTML = list.map((product) => buildProductCardHtml(product)).join('');
  }

  function updateSingleProductCard(productId) {
    const product = findProduct(productId, true);
    const cardEl = document.querySelector(`[data-product-card="${productId}"]`);
    if (!cardEl || !product) return;

    const cfg = state.cardConfigs[product.id] ?? { sizeId: product.defaultSizeId };
    const livePrice = calculateProductPrice(product, cfg.sizeId);

    cardEl.querySelectorAll('[data-card-size]').forEach((btn) => {
      const active = btn.getAttribute('data-card-size') === cfg.sizeId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const priceEl = cardEl.querySelector('.art-live-price');
    if (priceEl) {
      priceEl.textContent = formatEgp(livePrice);
    }

    const sizeDisplayEl = cardEl.querySelector('[data-standalone-size-display]');
    if (sizeDisplayEl) {
      sizeDisplayEl.textContent = cfg.sizeId;
    }
  }

  /* =========================================================
     INDEPENDENT CUSTOMER REELS RENDERING
     ========================================================= */
  function renderReels() {
    const sectionEl = document.getElementById('reels');
    const rowEl = document.getElementById('reels-row');
    if (!rowEl || !sectionEl) return;

    if (CUSTOMER_REELS.length === 0) {
      sectionEl.hidden = true;
      return;
    }
    sectionEl.hidden = false;

    rowEl.innerHTML = CUSTOMER_REELS.map((reel) => {
      return `
        <article class="reel-card">
          <div class="reel-stage" style="background-color:${reel.wallColor};">
            <div class="reel-top-row">
              <span class="reel-city-tag">${escapeHtml(reel.city)}${reel.neighborhood ? ` · ${escapeHtml(reel.neighborhood)}` : ''}</span>
              <span class="reel-duration tabular-nums">${escapeHtml(reel.duration)}</span>
            </div>

            <div class="reel-art-stage">
              <div class="reel-art-frame reel-art-frame--single">
                <div style="position:relative;aspect-ratio:3/4;width:100%;overflow:hidden;">
                  <img src="${escapeHtml(reel.image)}" alt="تركيب لوحة عند ${escapeHtml(reel.customerName)}" data-fallback-prod-id="${escapeHtml(reel.productId)}" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;" />
                </div>
              </div>
              <div class="reel-sofa-hint" style="background-color:${reel.sofaColor};" aria-hidden="true"></div>
            </div>

            <div class="reel-bottom-scrim" aria-hidden="true"></div>

            <button
              type="button"
              class="reel-play-btn ios-glass-navy"
              data-play-reel="${escapeHtml(reel.id)}"
              aria-label="عرض تجربة ${escapeHtml(reel.customerName)} في ${escapeHtml(reel.city)}"
            >
              <span class="reel-play-ring" aria-hidden="true"></span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3" /></svg>
            </button>

            <div class="reel-bottom-info">
              <div>
                <p class="reel-name">${escapeHtml(reel.customerName)}</p>
                <p class="reel-quote">«${escapeHtml(reel.quote)}»</p>
              </div>
              <button
                type="button"
                class="btn-orange-solid"
                style="min-height:44px;width:100%;"
                data-order-reel="${escapeHtml(reel.id)}"
              >
                اطلب نفس اللوحة
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function updateCartBadge() {
    const summary = calculateCartSummary(state.cart, state.checkout.governorateId);
    const badgeEl = document.getElementById('cart-badge');
    const openBtn = document.getElementById('open-cart-btn');
    if (openBtn) {
      openBtn.setAttribute('aria-label', `صفحة سلة المشتريات (${summary.itemCount} قطع)`);
    }
    if (badgeEl) {
      if (summary.itemCount > 0) {
        badgeEl.hidden = false;
        badgeEl.textContent = String(summary.itemCount);
        badgeEl.classList.remove('pop');
        void badgeEl.offsetWidth;
        badgeEl.classList.add('pop');
      } else {
        badgeEl.hidden = true;
      }
    }
  }

  /* =========================================================
     DEDICATED PRODUCT DETAILS PAGE (#view-product)
     ========================================================= */
  function renderProductPage() {
    const containerEl = document.getElementById('view-product');
    if (!containerEl) return;

    const product = findProduct(state.selectedProductId, true);
    if (!product) {
      if (!state.isHydrated) {
        containerEl.innerHTML = `
          <div class="container">
            <div class="surface-card-light" style="max-width:30rem;margin:2.5rem auto;padding:2.25rem 1.5rem;text-align:center;">
              <h2 style="margin:0;font-size:1.15rem;font-weight:700;">جاري تحميل تفاصيل اللوحة...</h2>
              <p style="margin:0.5rem 0 0;font-size:0.875rem;color:rgba(15,30,54,0.68);">لحظة واحدة ويظهرلك العرض الكامل والمقاسات المتاحة</p>
            </div>
          </div>
        `;
        return;
      }
      containerEl.innerHTML = `
        <div class="container">
          <div class="surface-card-light" style="max-width:30rem;margin:2.5rem auto;padding:2.5rem 1.5rem;text-align:center;">
            <h2 style="margin:0;font-size:1.25rem;font-weight:700;">اللوحة غير متوفرة حالياً</h2>
            <p style="margin:0.5rem 0 1.5rem;font-size:0.9rem;color:rgba(15,30,54,0.68);">يمكنك تصفح باقي اللوحات الجاهزة للتوصيل في المتجر</p>
            <button type="button" data-nav-home="catalog" class="btn-orange-solid" style="width:100%;">عرض كل اللوحات</button>
          </div>
        </div>
      `;
      return;
    }

    const isTriptych = Boolean(product.isStandaloneTriptych);
    const sizeOptions = getProductSizeOptions(product);
    const cfg = state.cardConfigs[product.id] ?? { sizeId: product.defaultSizeId };
    const activeSize = sizeOptions.find((s) => s.id === cfg.sizeId) ?? sizeOptions[0];
    const unitPrice = calculateProductPrice(product, cfg.sizeId);
    const qty = Math.max(1, Math.min(20, Number(state.productDetailQty) || 1));
    const totalLinePrice = unitPrice * qty;

    const sizePillsHtml = sizeOptions
      .map((sz) => {
        const active = cfg.sizeId === sz.id;
        return `
          <button
            type="button"
            class="option-pill ${active ? 'is-active' : ''}"
            data-detail-size="${escapeHtml(sz.id)}"
            aria-pressed="${active}"
            style="min-height:40px;padding:0.4rem 0.85rem;font-size:0.8rem;"
          >
            ${escapeHtml(sz.label)}
          </button>
        `;
      })
      .join('');

    const mediaStageHtml = isTriptych
      ? `
        <div class="product-detail-stage" style="padding:1rem;">
          <div class="standalone-full-image-wrap">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.title)} - طقم 3 قطع"
              data-fallback-prod-id="${escapeHtml(product.id)}"
              class="standalone-full-image"
            />
          </div>
        </div>
      `
      : `
        <div class="product-detail-stage">
          <div class="product-detail-frame">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.title)}"
              data-fallback-prod-id="${escapeHtml(product.id)}"
              style="width:100%;height:100%;object-fit:cover;"
            />
          </div>
        </div>
      `;

    const specsOrOptionsHtml = `
      ${
        isTriptych
          ? `
        <div class="standalone-specs-grid">
          <div class="standalone-spec-box">
            <span class="standalone-spec-label">عدد القطع</span>
            <span class="standalone-spec-value">3 قطع متكاملة</span>
          </div>
          <div class="standalone-spec-box">
            <span class="standalone-spec-label">المقاس الإجمالي</span>
            <span class="standalone-spec-value tabular-nums">${escapeHtml(activeSize ? activeSize.label : '150×60 سم')}</span>
          </div>
        </div>
      `
          : ''
      }
      ${
        sizeOptions.length > 0
          ? `
        <div class="card-option-group">
          <span class="card-option-label" style="font-size:0.8rem;">المقاس:</span>
          <div class="card-pills-row">${sizePillsHtml}</div>
        </div>
      `
          : ''
      }
    `;

    containerEl.innerHTML = `
      <div class="container">
        <div class="page-topbar">
          <button type="button" class="page-back-btn" data-nav-home="${isTriptych ? 'featured-triptych' : 'catalog'}">
            <span>→</span>
            <span>العودة للوحات</span>
          </button>
          <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
            <span style="font-size:0.8rem;font-weight:700;color:rgba(15,30,54,0.65);">معاينة كاملة قبل الدفع للمندوب</span>
            <button type="button" class="page-back-btn" data-copy-product-link aria-label="نسخ رابط اللوحة المباشر" style="min-height:38px;padding:0.35rem 0.75rem;font-size:0.78rem;">
              <span>نسخ رابط اللوحة</span>
            </button>
          </div>
        </div>

        <div class="product-detail-layout">
          ${mediaStageHtml}

          <div class="product-detail-panel">
            <div>
              <span class="art-cat-tag">${escapeHtml(product.categoryLabel)}</span>
              <h1 style="margin:0.2rem 0 0;font-size:1.65rem;font-weight:700;color:var(--navy-royal);">${escapeHtml(product.title)}</h1>
              ${product.subtitle ? `<p style="margin:0.35rem 0 0;font-size:0.9rem;color:rgba(15,30,54,0.76);">${escapeHtml(product.subtitle)}</p>` : ''}
            </div>

            ${specsOrOptionsHtml}

            <div class="card-option-group">
              <span class="card-option-label" style="font-size:0.8rem;">الكمية:</span>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
                <div style="display:inline-flex;align-items:center;gap:0.4rem;border-radius:0.8rem;background:var(--vanilla-main);border:1px solid rgba(15,30,54,0.14);padding:4px;">
                  <button
                    type="button"
                    data-detail-qty-delta="1"
                    aria-label="زيادة الكمية"
                    style="width:38px;height:38px;border:0;border-radius:0.6rem;background:#ffffff;color:var(--navy-royal);font-size:1.1rem;font-weight:700;cursor:pointer;box-shadow:0 1px 3px rgba(15,30,54,0.08);"
                  >+</button>
                  <span id="detail-qty-value" class="tabular-nums" style="min-width:34px;text-align:center;font-size:0.95rem;font-weight:700;color:var(--navy-royal);">${qty}</span>
                  <button
                    type="button"
                    data-detail-qty-delta="-1"
                    aria-label="تقليل الكمية"
                    ${qty <= 1 ? 'disabled style="width:38px;height:38px;border:0;border-radius:0.6rem;background:transparent;color:rgba(15,30,54,0.35);font-size:1.1rem;font-weight:700;cursor:not-allowed;"' : 'style="width:38px;height:38px;border:0;border-radius:0.6rem;background:#ffffff;color:var(--navy-royal);font-size:1.1rem;font-weight:700;cursor:pointer;box-shadow:0 1px 3px rgba(15,30,54,0.08);"'}
                  >-</button>
                </div>
                ${qty > 1 ? `<span class="tabular-nums" style="font-size:0.78rem;font-weight:700;color:rgba(15,30,54,0.65);">${qty} × ${escapeHtml(formatEgp(unitPrice))}</span>` : ''}
              </div>
            </div>

            <div class="product-specs-box">
              <h2 class="product-specs-title">مواصفات اللوحة والخامة</h2>
              <ul class="product-specs-list">
                <li>✓ كانفاس قطني فاخر 380 جرام</li>
                <li>✓ شاسيه خشب زان متين جاهز للتعليق</li>
                <li>✓ ألوان ثابتة عالية الدقة ضد البهتان</li>
                <li>✓ تغليف محمي بطبقات فوم وزوايا كرتون</li>
              </ul>
            </div>

            <div style="border-top:1px solid rgba(15,30,54,0.1);padding-top:1rem;">
              <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:0.85rem;">
                <div>
                  <span style="display:block;font-size:0.75rem;font-weight:700;color:rgba(15,30,54,0.6);">السعر الإجمالي</span>
                  <span class="tabular-nums" style="font-size:1.75rem;font-weight:700;color:var(--navy-royal);">${escapeHtml(formatEgp(totalLinePrice))}</span>
                </div>
                <span class="art-preview-note">جاهز للشحن خلال 2–4 أيام</span>
              </div>

              <div class="art-card-btns">
                <button
                  type="button"
                  class="btn-order-now"
                  style="min-height:50px;font-size:0.95rem;"
                  data-order-product="${escapeHtml(product.id)}"
                  data-from-detail="1"
                >
                  اطلب الآن
                </button>
                <button
                  type="button"
                  class="btn-add-cart"
                  style="min-height:50px;font-size:0.95rem;"
                  data-add-product="${escapeHtml(product.id)}"
                  data-from-detail="1"
                >
                  + أضف للسلة
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* =========================================================
     DEDICATED SHOPPING CART PAGE (#view-cart)
     ========================================================= */
  function renderCartPage() {
    updateCartBadge();
    const containerEl = document.getElementById('view-cart');
    if (!containerEl) return;

    const summary = calculateCartSummary(state.cart, state.checkout.governorateId);
    const browseTarget = STANDALONE_TRIPTYCH ? 'featured-triptych' : 'catalog';

    if (state.cart.length === 0) {
      containerEl.innerHTML = `
        <div class="container">
          <div class="page-topbar">
            <button type="button" class="page-back-btn" data-nav-home="${browseTarget}">
              <span>→</span>
              <span>متابعة التسوق</span>
            </button>
            <h1 style="margin:0;font-size:1.35rem;font-weight:700;">سلة المشتريات</h1>
          </div>

          <div class="surface-card-light" style="max-width:30rem;margin:2.5rem auto;padding:2.5rem 1.5rem;text-align:center;">
            <h2 style="margin:0;font-size:1.25rem;font-weight:700;">سلتك فاضية دلوقتي</h2>
            <p style="margin:0.5rem 0 1.5rem;font-size:0.9rem;color:rgba(15,30,54,0.68);">
              اختار من اللوحات الجاهزة وأضفها للسلة لطلبها بسهولة
            </p>
            <button type="button" data-nav-home="${browseTarget}" class="btn-orange-solid" style="width:100%;">تصفح اللوحات</button>
          </div>
        </div>
      `;
      return;
    }

    const itemsHtml = state.cart
      .map(
        (item) => `
        <div class="surface-card-light" style="display:flex;gap:1rem;align-items:center;">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" data-fallback-prod-id="${escapeHtml(item.productId)}" loading="lazy" decoding="async" style="width:5.5rem;height:5.5rem;border-radius:0.85rem;object-fit:cover;flex-shrink:0;" />
          <div style="flex:1;min-width:0;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
              <div style="min-width:0;">
                <h3 style="margin:0;font-size:1rem;font-weight:700;">${escapeHtml(item.title)}</h3>
                <p style="margin:0.2rem 0 0;font-size:0.8rem;color:rgba(15,30,54,0.68);">المقاس: ${escapeHtml(item.sizeLabel)}</p>
              </div>
              <button type="button" data-cart-remove="${escapeHtml(item.key)}" aria-label="حذف ${escapeHtml(item.title)}" style="border:0;background:rgba(15,30,54,0.06);border-radius:0.5rem;width:34px;height:34px;color:rgba(15,30,54,0.65);cursor:pointer;">✕</button>
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:0.75rem;gap:0.5rem;">
              <div style="display:inline-flex;align-items:center;gap:0.35rem;border-radius:0.75rem;background:#FAF6EE;border:1px solid rgba(15,30,54,0.12);padding:3px;">
                <button type="button" data-cart-delta="1" data-cart-key="${escapeHtml(item.key)}" aria-label="زيادة كمية ${escapeHtml(item.title)}" style="width:34px;height:34px;border:0;background:none;font-weight:700;cursor:pointer;">+</button>
                <span class="tabular-nums" style="min-width:26px;text-align:center;font-size:0.85rem;font-weight:700;">${item.quantity}</span>
                <button type="button" data-cart-delta="-1" data-cart-key="${escapeHtml(item.key)}" aria-label="تقليل كمية ${escapeHtml(item.title)}" style="width:34px;height:34px;border:0;background:none;font-weight:700;cursor:pointer;">-</button>
              </div>
              <span class="tabular-nums" style="font-size:1rem;font-weight:700;color:var(--navy-royal);">${escapeHtml(formatEgp(item.unitPrice * item.quantity))}</span>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    containerEl.innerHTML = `
      <div class="container">
        <div class="page-topbar">
          <button type="button" class="page-back-btn" data-nav-home="${browseTarget}">
            <span>→</span>
            <span>متابعة التسوق</span>
          </button>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <h1 style="margin:0;font-size:1.35rem;font-weight:700;">سلة المشتريات</h1>
            <span class="tabular-nums" style="font-size:0.85rem;font-weight:700;color:rgba(15,30,54,0.65);">(${summary.itemCount} قطع)</span>
          </div>
        </div>

        <div class="cart-page-layout">
          <div style="display:flex;flex-direction:column;gap:0.85rem;">
            ${itemsHtml}
          </div>

          <div class="surface-card-light" style="display:flex;flex-direction:column;gap:0.85rem;">
            <h2 style="margin:0;font-size:1.1rem;font-weight:700;">ملخص السلة</h2>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.9rem;color:rgba(15,30,54,0.75);">
              <span>عدد القطع</span>
              <strong class="tabular-nums">${summary.itemCount}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(15,30,54,0.1);padding-top:0.75rem;">
              <span style="font-size:0.95rem;font-weight:700;">الإجمالي الفرعي</span>
              <span class="tabular-nums" style="font-size:1.25rem;font-weight:700;color:var(--terracotta);">${escapeHtml(formatEgp(summary.subtotal))}</span>
            </div>
            <p style="margin:0;font-size:0.78rem;color:rgba(15,30,54,0.65);">
              تُحسب تكلفة الشحن في الخطوة التالية حسب محافظتك، ومتاح الدفع عند الاستلام أو تحويل عربون ${liveStoreSettings.depositPercent}% لتأكيد أسرع.
            </p>
            <button type="button" id="proceed-checkout-btn" class="btn-orange-solid" style="width:100%;min-height:50px;font-size:0.95rem;">
              إتمام الطلب الآن
            </button>
          </div>
        </div>
      </div>
    `;
  }

  /* =========================================================
     DEDICATED CHECKOUT PAGE (#view-checkout — COD + 50% DEPOSIT)
     ========================================================= */
  function getActiveCheckoutItems() {
    return state.checkout.directItem ? [state.checkout.directItem] : state.cart;
  }

  function getCheckoutSlides(item) {
    if (!item) return [];
    return [
      {
        type: 'artwork',
        label: item.isStandaloneTriptych ? 'طقم 3 قطع متكامل' : 'اللوحة المختارة',
        image: item.image,
        thumb: item.image,
      },
      {
        type: 'room',
        label: 'معاينة على الحائط',
        image: item.image,
        thumb: item.image,
      },
      {
        type: 'macro',
        label: 'خامة الكانفاس',
        image: ARTWORKS_URI.canvasMacro,
        thumb: ARTWORKS_URI.canvasMacro,
      },
      {
        type: 'packaging',
        label: 'تغليف محمي',
        image: ARTWORKS_URI.packagingPreview,
        thumb: ARTWORKS_URI.packagingPreview,
      },
    ];
  }

  function buildCheckoutGalleryHtml(activeItems) {
    if (!activeItems || activeItems.length === 0) return '';
    const safeItemIdx = Math.min(state.checkout.galleryItemIndex, activeItems.length - 1);
    const currentItem = activeItems[safeItemIdx];
    const slides = getCheckoutSlides(currentItem);
    const slideIdx = Math.min(state.checkout.galleryIndex, slides.length - 1);
    const activeSlide = slides[slideIdx];

    let stageInnerHtml = '';
    if (activeSlide.type === 'room') {
      stageInnerHtml = `
        <div class="checkout-room-wall-art" style="width:${currentItem.isStandaloneTriptych ? '74%' : '56%'};max-width:${currentItem.isStandaloneTriptych ? '300px' : '230px'};">
          <img src="${escapeHtml(activeSlide.image)}" alt="${escapeHtml(currentItem.title)} على الحائط" data-fallback-prod-id="${escapeHtml(currentItem.productId)}" style="width:100%;height:100%;object-fit:cover;" />
        </div>
        <div class="checkout-room-sofa" aria-hidden="true"></div>
      `;
    } else {
      stageInnerHtml = `
        <div class="checkout-gallery-main-frame" style="${currentItem.isStandaloneTriptych && activeSlide.type === 'artwork' ? 'aspect-ratio:16/9;width:92%;height:auto;' : ''}">
          <img src="${escapeHtml(activeSlide.image)}" alt="${escapeHtml(activeSlide.label)}" data-fallback-prod-id="${escapeHtml(currentItem.productId)}" style="width:100%;height:100%;object-fit:cover;" />
        </div>
      `;
    }

    const itemSwitcherHtml =
      activeItems.length > 1
        ? `<div style="display:flex;gap:0.45rem;overflow-x:auto;margin-bottom:0.75rem;padding-bottom:0.15rem;" class="no-scrollbar">
            ${activeItems
              .map(
                (it, idx) => `
                <button
                  type="button"
                  class="option-pill ${idx === safeItemIdx ? 'is-active' : ''}"
                  data-checkout-gallery-item="${idx}"
                  style="white-space:nowrap;flex-shrink:0;"
                >
                  ${escapeHtml(it.title)}
                </button>`
              )
              .join('')}
          </div>`
        : '';

    const thumbsHtml = slides
      .map(
        (sl, idx) => `
        <button
          type="button"
          class="checkout-thumb-btn ${idx === slideIdx ? 'is-active' : ''}"
          data-checkout-slide-idx="${idx}"
          aria-label="عرض ${escapeHtml(sl.label)}"
          aria-pressed="${idx === slideIdx}"
        >
          <img src="${escapeHtml(sl.thumb)}" alt="" loading="lazy" decoding="async" class="checkout-thumb-img" />
          <span style="white-space:nowrap;">${escapeHtml(sl.label)}</span>
        </button>
      `
      )
      .join('');

    return `
      <div class="checkout-gallery-card" id="checkout-gallery-mount">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.65rem;">
          <div>
            <h2 style="margin:0;font-size:1rem;font-weight:700;color:var(--navy-royal);">${escapeHtml(currentItem.title)}</h2>
            <p style="margin:0.1rem 0 0;font-size:0.78rem;color:rgba(15,30,54,0.68);">المقاس: ${escapeHtml(currentItem.sizeLabel)}</p>
          </div>
          <span style="font-size:0.72rem;font-weight:700;color:var(--terracotta);">قلّب بين الصور ← →</span>
        </div>

        ${itemSwitcherHtml}

        <div id="checkout-swipe-stage" class="checkout-gallery-stage ${activeSlide.type === 'room' ? 'checkout-gallery-stage--room' : ''}">
          <span class="checkout-slide-badge">${escapeHtml(activeSlide.label)}</span>
          <span class="checkout-counter-badge tabular-nums">${slideIdx + 1} / ${slides.length}</span>

          <button type="button" class="checkout-flip-btn checkout-flip-btn--prev" data-checkout-slide-prev aria-label="الصورة السابقة">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>

          ${stageInnerHtml}

          <button type="button" class="checkout-flip-btn checkout-flip-btn--next" data-checkout-slide-next aria-label="الصورة التالية">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
        </div>

        <div class="checkout-thumbs-row no-scrollbar">
          ${thumbsHtml}
        </div>
      </div>
    `;
  }

  function buildCheckoutPaymentSectionHtml(summary) {
    const err = state.checkout.errors || {};
    if (!liveStoreSettings.depositEnabled) {
      return `
        <div class="form-field" id="checkout-payment-section">
          <span class="form-label">طريقة الدفع</span>
          <div class="payment-cod-box">
            <span>الدفع عند الاستلام - كاش</span>
            <span style="font-size:0.74rem;color:#15803d;">معاينة قبل الدفع</span>
          </div>
        </div>
      `;
    }

    const isDeposit = state.checkout.paymentMethod === 'deposit_50';
    const channels = ensureValidDepositChannel();
    const activeChannel =
      channels.find((c) => c.key === state.checkout.depositMethod) || channels[0];

    const proofBoxHtml = state.checkout.depositProofDataUrl
      ? `
        <div class="wall-preview-card">
          <img src="${escapeHtml(state.checkout.depositProofDataUrl)}" alt="معاينة إسكرين شوت التحويل" class="wall-preview-img" />
          <div class="wall-preview-bar">
            <span style="color:#15803d;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">✓ تم إرفاق: ${escapeHtml(state.checkout.depositProofName || 'إسكرين شوت التحويل')}</span>
            <button type="button" data-remove-deposit-proof style="border:0;background:rgba(220,38,38,0.1);color:#dc2626;border-radius:0.5rem;padding:0.25rem 0.65rem;font-size:0.75rem;font-weight:700;cursor:pointer;flex-shrink:0;">حذف الصورة</button>
          </div>
        </div>
      `
      : `
        <label for="checkout-deposit-proof" class="proof-upload-dropzone">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" x2="12" y1="3" y2="15" />
          </svg>
          <span style="font-size:0.84rem;font-weight:700;">ارفع إسكرين شوت التحويل هنا (مطلوب)</span>
          <span style="font-size:0.73rem;color:rgba(15,30,54,0.62);">سيصل الإسكرين شوت فوراً مع أوردرك لمراجعته وتأكيد التنفيذ</span>
        </label>
        <input id="checkout-deposit-proof" type="file" accept="image/*" style="position:absolute;width:1px;height:1px;opacity:0;overflow:hidden;" />
      `;

    const depositPanelHtml = isDeposit
      ? `
        <div class="deposit-panel">
          <div class="deposit-summary-grid">
            <div class="deposit-stat-box deposit-stat-box--highlight">
              <span class="deposit-stat-label">قيمة الديبوزت (${summary.depositPercent}%)</span>
              <span class="deposit-stat-value tabular-nums" data-checkout-deposit-amount>${escapeHtml(formatEgp(summary.depositAmount))}</span>
            </div>
            <div class="deposit-stat-box">
              <span class="deposit-stat-label">المتبقي عند الاستلام (كاش)</span>
              <span class="deposit-stat-value tabular-nums" data-checkout-remaining-amount>${escapeHtml(formatEgp(summary.remainingAmount))}</span>
            </div>
          </div>

          ${
            channels.length > 1
              ? `
            <div>
              <span class="form-label" style="margin-bottom:0.4rem;">اختر وسيلة التحويل:</span>
              <div class="deposit-methods-row">
                ${channels
                  .map(
                    (ch) => `
                  <button
                    type="button"
                    class="deposit-channel-pill ${ch.key === activeChannel.key ? 'is-active' : ''}"
                    data-deposit-channel="${escapeHtml(ch.key)}"
                    aria-pressed="${ch.key === activeChannel.key}"
                  >
                    ${escapeHtml(ch.label)}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }

          <div class="deposit-account-box">
            <div class="deposit-account-info">
              <span class="deposit-account-label">${escapeHtml(activeChannel.accountLabel)} (${escapeHtml(activeChannel.label)})</span>
              <span class="deposit-account-value tabular-nums" dir="ltr">${escapeHtml(activeChannel.accountValue)}</span>
            </div>
            <button type="button" class="deposit-copy-btn" data-copy-deposit-value="${escapeHtml(activeChannel.accountValue)}">نسخ</button>
          </div>

          <p class="deposit-instructions-text">${escapeHtml(liveStoreSettings.depositInstructions)}</p>

          <div>
            <span class="form-label">إثبات التحويل (إسكرين شوت) *</span>
            ${proofBoxHtml}
            ${err.depositProof ? `<p class="form-error form-error--light">${escapeHtml(err.depositProof)}</p>` : ''}
          </div>
        </div>
      `
      : '';

    return `
      <div class="form-field" id="checkout-payment-section">
        <span class="form-label">اختر طريقة الدفع</span>
        <div class="payment-methods-grid">
          <button
            type="button"
            class="payment-option-card ${!isDeposit ? 'is-selected' : ''}"
            data-payment-method="cod"
            aria-pressed="${!isDeposit}"
          >
            <span class="payment-option-head">
              <span class="payment-option-title">الدفع عند الاستلام (كاش)</span>
              <span class="payment-option-badge">معاينة أولاً</span>
            </span>
            <span class="payment-option-desc">ادفع المبلغ بالكامل كاش للمندوب بعد معاينة اللوحة</span>
          </button>

          <button
            type="button"
            class="payment-option-card ${isDeposit ? 'is-selected' : ''}"
            data-payment-method="deposit_50"
            aria-pressed="${isDeposit}"
          >
            <span class="payment-option-head">
              <span class="payment-option-title">تحويل ديبوزت ${summary.depositPercent}%</span>
              <span class="payment-option-badge payment-option-badge--accent">أولوية تجهيز</span>
            </span>
            <span class="payment-option-desc">حوّل ${summary.depositPercent}% الآن وارفع إسكرين شوت، والباقي عند الاستلام</span>
          </button>
        </div>

        ${depositPanelHtml}
      </div>
    `;
  }

  function buildCheckoutSummaryBreakdownHtml(summary) {
    const isDeposit =
      liveStoreSettings.depositEnabled && state.checkout.paymentMethod === 'deposit_50';
    return `
      <div id="checkout-summary-breakdown" style="border-radius:1rem;background:rgba(243,229,171,0.45);border:1px solid rgba(15,30,54,0.08);padding:0.95rem;font-size:0.825rem;display:flex;flex-direction:column;gap:0.5rem;">
        <div style="display:flex;justify-content:space-between;color:rgba(15,30,54,0.78);">
          <span>قيمة اللوحات</span>
          <strong class="tabular-nums" data-checkout-subtotal>${escapeHtml(formatEgp(summary.subtotal))}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;color:rgba(15,30,54,0.78);">
          <span data-checkout-shipping-label>الشحن (${escapeHtml(summary.governorateName)})</span>
          <strong class="tabular-nums" data-checkout-shipping-fee>${escapeHtml(formatEgp(summary.shippingFee))}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;color:rgba(15,30,54,0.68);font-size:0.78rem;">
          <span>مدة التوصيل</span>
          <span data-checkout-delivery-days>${escapeHtml(summary.deliveryDays)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid rgba(15,30,54,0.12);padding-top:0.6rem;font-size:1rem;">
          <strong>الإجمالي النهائي</strong>
          <strong data-testid="checkout-total" class="tabular-nums" style="font-size:1.25rem;color:#FF6B2C;">${escapeHtml(formatEgp(summary.total))}</strong>
        </div>
        ${
          isDeposit
            ? `
          <div style="border-top:1px dashed rgba(15,30,54,0.16);padding-top:0.55rem;display:flex;flex-direction:column;gap:0.35rem;">
            <div style="display:flex;justify-content:space-between;color:var(--terracotta);font-weight:700;">
              <span>ديبوزت مطلوب تحويله الآن (${summary.depositPercent}%)</span>
              <strong class="tabular-nums">${escapeHtml(formatEgp(summary.depositAmount))}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;color:#15803d;font-weight:700;">
              <span>المتبقي عند الاستلام (كاش)</span>
              <strong class="tabular-nums">${escapeHtml(formatEgp(summary.remainingAmount))}</strong>
            </div>
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  function updateCheckoutGalleryOnly() {
    const activeItems = getActiveCheckoutItems();
    const existingMount = document.getElementById('checkout-gallery-mount');
    if (!existingMount) {
      renderCheckoutPage();
      return;
    }
    const wrapper = document.createElement('div');
    wrapper.innerHTML = buildCheckoutGalleryHtml(activeItems).trim();
    if (wrapper.firstElementChild) {
      existingMount.replaceWith(wrapper.firstElementChild);
    }
  }

  function updateCheckoutPaymentSectionOnly() {
    const activeItems = getActiveCheckoutItems();
    const summary = calculateCartSummary(activeItems, state.checkout.governorateId);
    const existing = document.getElementById('checkout-payment-section');
    if (existing) {
      const wrap = document.createElement('div');
      wrap.innerHTML = buildCheckoutPaymentSectionHtml(summary).trim();
      if (wrap.firstElementChild) {
        existing.replaceWith(wrap.firstElementChild);
      }
    }
    updateCheckoutDynamicTotals();
  }

  function updateCheckoutDynamicTotals() {
    const activeItems = getActiveCheckoutItems();
    const summary = calculateCartSummary(activeItems, state.checkout.governorateId);
    const isDeposit =
      liveStoreSettings.depositEnabled && state.checkout.paymentMethod === 'deposit_50';

    const depEl = document.querySelector('[data-checkout-deposit-amount]');
    if (depEl) depEl.textContent = formatEgp(summary.depositAmount);
    const remEl = document.querySelector('[data-checkout-remaining-amount]');
    if (remEl) remEl.textContent = formatEgp(summary.remainingAmount);

    const existingBreakdown = document.getElementById('checkout-summary-breakdown');
    if (existingBreakdown) {
      const wrap = document.createElement('div');
      wrap.innerHTML = buildCheckoutSummaryBreakdownHtml(summary).trim();
      if (wrap.firstElementChild) {
        existingBreakdown.replaceWith(wrap.firstElementChild);
      }
    }

    const submitBtn = document.getElementById('checkout-submit-btn');
    if (submitBtn && !state.checkout.isSubmitting) {
      submitBtn.textContent = isDeposit
        ? `تأكيد الطلب بديبوزت (${formatEgp(summary.depositAmount)})`
        : `تأكيد الطلب (${formatEgp(summary.total)})`;
    }
  }

  function renderCheckoutPage() {
    const containerEl = document.getElementById('view-checkout');
    if (!containerEl) return;

    if (state.checkout.receipt) {
      const r = state.checkout.receipt;
      const isDepositReceipt = r.paymentMethod === 'deposit_50';
      const itemsSummaryText = (r.items || [])
        .map((it) => `• ${it.title} (${it.sizeLabel}) × ${it.quantity}`)
        .join('\n');
      const paymentWaText = isDepositReceipt
        ? `طريقة الدفع: تحويل ديبوزت (${formatEgp(r.depositAmount)}) عبر ${DEPOSIT_CHANNEL_LABELS[r.depositMethod] || 'تحويل إلكتروني'} (تم إرفاق الإسكرين شوت في الموقع)\nالمتبقي عند الاستلام كاش: ${formatEgp(r.remainingAmount)}\nالإجمالي: ${formatEgp(r.total)}`
        : `الإجمالي (الدفع عند الاستلام كاش): ${formatEgp(r.total)}`;

      const waConfirmMsg = `أهلاً متجر أفـــانـيـن، حابب أأكد طلبي رقم ${r.orderCode}\nالاسم: ${r.customerName}\nالموبايل: ${r.phone}\nالعنوان: ${r.governorateName} - ${r.address}\nاللوحات:\n${itemsSummaryText}\n${paymentWaText}`;
      const waConfirmUrl = buildStoreWhatsAppUrl(waConfirmMsg);

      containerEl.innerHTML = `
        <div class="container">
          <div class="surface-card-light" style="max-width:34rem;margin:2rem auto;padding:2.25rem 1.5rem;text-align:center;">
            <span style="display:inline-block;padding:0.3rem 0.9rem;border-radius:9999px;background:rgba(243,229,171,0.65);color:var(--navy-royal);font-size:0.78rem;font-weight:700;margin-bottom:0.75rem;">تم تأكيد طلبك وحفظه بنجاح</span>
            <h1 style="margin:0;font-size:1.5rem;font-weight:700;">شكراً يا ${escapeHtml(r.customerName)}!</h1>
            <p style="margin:0.5rem 0 1.5rem;font-size:0.9rem;color:rgba(15,30,54,0.75);line-height:1.7;">
              ${
                isDepositReceipt
                  ? `استلمنا طلبك وإسكرين شوت تحويل الديبوزت، وفريقنا هيراجع التحويل ويتواصل معاك على <strong class="tabular-nums" dir="ltr" style="color:var(--terracotta);">${escapeHtml(r.phone)}</strong>.`
                  : `فريقنا هيراجع طلبك ويتواصل معاك على <strong class="tabular-nums" dir="ltr" style="color:var(--terracotta);">${escapeHtml(r.phone)}</strong> لتأكيد ميعاد الشحن.`
              }
            </p>
            <div style="border-radius:1rem;background:#FAF6EE;border:1px solid rgba(15,30,54,0.1);padding:1.1rem;text-align:right;font-size:0.85rem;display:flex;flex-direction:column;gap:0.6rem;margin-bottom:1.25rem;">
              <div style="display:flex;justify-content:space-between;"><span style="color:rgba(15,30,54,0.65);">كود الطلب:</span><strong class="tabular-nums" style="color:var(--terracotta);">${escapeHtml(r.orderCode)}</strong></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:rgba(15,30,54,0.65);">المحافظة:</span><strong>${escapeHtml(r.governorateName)}</strong></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:rgba(15,30,54,0.65);">مدة التوصيل المتوقعة:</span><strong>${escapeHtml(r.deliveryDays)}</strong></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:rgba(15,30,54,0.65);">طريقة الدفع:</span><strong>${isDepositReceipt ? 'تحويل ديبوزت + الباقي عند الاستلام' : 'الدفع عند الاستلام (كاش)'}</strong></div>
              ${
                isDepositReceipt
                  ? `
                <div style="display:flex;justify-content:space-between;color:var(--terracotta);"><span>الديبوزت المحوّل (قيد المراجعة):</span><strong class="tabular-nums">${escapeHtml(formatEgp(r.depositAmount))}</strong></div>
                <div style="display:flex;justify-content:space-between;color:#15803d;"><span>المتبقي عند الاستلام (كاش):</span><strong class="tabular-nums">${escapeHtml(formatEgp(r.remainingAmount))}</strong></div>
              `
                  : ''
              }
              <div style="display:flex;justify-content:space-between;border-top:1px solid rgba(15,30,54,0.12);padding-top:0.6rem;font-size:1.05rem;"><strong>الإجمالي الكلي:</strong><strong class="tabular-nums" style="color:var(--terracotta);">${escapeHtml(formatEgp(r.total))}</strong></div>
            </div>

            <div style="display:flex;flex-direction:column;gap:0.65rem;">
              <a href="${escapeHtml(waConfirmUrl)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp-solid" style="width:100%;min-height:50px;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                <span>أرسل تأكيد طلبك على واتساب</span>
              </a>
              <button type="button" data-track-receipt-code="${escapeHtml(r.orderCode)}" data-track-receipt-phone="${escapeHtml(r.phone)}" class="btn-navy-solid" style="width:100%;min-height:48px;">
                تتبع حالة طلبك الآن
              </button>
              <button type="button" data-nav-home="hero" class="page-back-btn" style="width:100%;justify-content:center;">
                العودة للصفحة الرئيسية
              </button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const activeItems = getActiveCheckoutItems();

    if (activeItems.length === 0) {
      const browseTarget = STANDALONE_TRIPTYCH ? 'featured-triptych' : 'catalog';
      containerEl.innerHTML = `
        <div class="container">
          <div class="surface-card-light" style="max-width:30rem;margin:2.5rem auto;padding:2.5rem 1.5rem;text-align:center;">
            <h2 style="margin:0;font-size:1.25rem;font-weight:700;">لا توجد منتجات لإتمام الطلب</h2>
            <p style="margin:0.5rem 0 1.5rem;font-size:0.9rem;color:rgba(15,30,54,0.68);">
              اختار اللوحة المناسبة من المتجر واضغط على «اطلب الآن»
            </p>
            <button type="button" data-nav-home="${browseTarget}" class="btn-orange-solid" style="width:100%;">تصفح اللوحات</button>
          </div>
        </div>
      `;
      return;
    }

    const summary = calculateCartSummary(activeItems, state.checkout.governorateId);
    const err = state.checkout.errors;
    const isDeposit =
      liveStoreSettings.depositEnabled && state.checkout.paymentMethod === 'deposit_50';

    containerEl.innerHTML = `
      <div class="container">
        <div class="page-topbar">
          <button type="button" class="page-back-btn" id="checkout-back-btn">
            <span>→</span>
            <span>${state.checkout.directItem ? 'العودة للوحات' : 'العودة للسلة'}</span>
          </button>
          <div>
            <h1 style="margin:0;font-size:1.35rem;font-weight:700;">اطلب في 30 ثانية</h1>
          </div>
        </div>

        ${buildCheckoutGalleryHtml(activeItems)}

        <div class="checkout-page-layout">
          <form id="checkout-form" class="surface-card-light" style="padding:1.5rem;" novalidate>
            <h2 style="margin:0 0 1rem;font-size:1.1rem;font-weight:700;">بيانات التوصيل والدفع</h2>

            <div class="form-field">
              <label for="checkout-name" class="form-label">الاسم بالكامل</label>
              <input id="checkout-name" type="text" autocomplete="name" class="form-input-light" value="${escapeHtml(state.checkout.name)}" placeholder="مثال: أحمد محمود" />
              ${err.name ? `<p class="form-error form-error--light">${escapeHtml(err.name)}</p>` : ''}
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:0.75rem;">
              <div class="form-field">
                <label for="checkout-phone" class="form-label">رقم الموبايل المصري</label>
                <input id="checkout-phone" type="tel" autocomplete="tel" inputmode="tel" dir="ltr" class="form-input-light tabular-nums" style="text-align:right;" value="${escapeHtml(state.checkout.phone)}" placeholder="01012345678" />
                ${err.phone ? `<p class="form-error form-error--light">${escapeHtml(err.phone)}</p>` : ''}
              </div>

              <div class="form-field">
                <label for="checkout-gov" class="form-label">المحافظة</label>
                <select id="checkout-gov" class="form-input-light">
                  ${GOVERNORATES.map(
                    (g) =>
                      `<option value="${escapeHtml(g.id)}" ${g.id === state.checkout.governorateId ? 'selected' : ''}>${escapeHtml(g.name)}</option>`
                  ).join('')}
                </select>
                ${err.governorateId ? `<p class="form-error form-error--light">${escapeHtml(err.governorateId)}</p>` : ''}
              </div>
            </div>

            <div class="form-field">
              <label for="checkout-address" class="form-label">العنوان بالتفصيل</label>
              <input id="checkout-address" type="text" autocomplete="street-address" class="form-input-light" value="${escapeHtml(state.checkout.address)}" placeholder="المنطقة، اسم الشارع، رقم العمارة والشقة" />
              ${err.address ? `<p class="form-error form-error--light">${escapeHtml(err.address)}</p>` : ''}
            </div>

            ${buildCheckoutPaymentSectionHtml(summary)}

            ${state.checkout.submitError ? `<p class="form-error form-error--light" style="margin-bottom:0.75rem;">${escapeHtml(state.checkout.submitError)}</p>` : ''}

            <button id="checkout-submit-btn" type="submit" class="btn-orange-solid" ${state.checkout.isSubmitting ? 'disabled style="width:100%;min-height:52px;font-size:1rem;margin-top:0.5rem;opacity:0.7;cursor:wait;"' : 'style="width:100%;min-height:52px;font-size:1rem;margin-top:0.5rem;"'}>
              ${
                state.checkout.isSubmitting
                  ? 'جاري تسجيل طلبك...'
                  : isDeposit
                    ? `تأكيد الطلب بديبوزت (${escapeHtml(formatEgp(summary.depositAmount))})`
                    : `تأكيد الطلب (${escapeHtml(formatEgp(summary.total))})`
              }
            </button>
          </form>

          <div class="surface-card-light" style="display:flex;flex-direction:column;gap:0.85rem;">
            <h2 style="margin:0;font-size:1.1rem;font-weight:700;">ملخص الطلب</h2>
            <div style="display:flex;flex-direction:column;gap:0.65rem;">
              ${activeItems
                .map(
                  (item) => `
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;font-size:0.825rem;padding-bottom:0.6rem;border-bottom:1px solid rgba(15,30,54,0.08);">
                    <div style="display:flex;align-items:center;gap:0.6rem;min-width:0;">
                      <img src="${escapeHtml(item.image)}" alt="" data-fallback-prod-id="${escapeHtml(item.productId)}" loading="lazy" decoding="async" style="width:3rem;height:3rem;border-radius:0.6rem;object-fit:cover;flex-shrink:0;" />
                      <div style="min-width:0;">
                        <p style="margin:0;font-weight:700;">${escapeHtml(item.title)} × <span data-direct-title-qty>${item.quantity}</span></p>
                        <p style="margin:0;font-size:0.75rem;color:rgba(15,30,54,0.65);">المقاس: ${escapeHtml(item.sizeLabel)}</p>
                        ${
                          state.checkout.directItem
                            ? `<div style="display:inline-flex;align-items:center;gap:0.3rem;margin-top:0.4rem;border-radius:0.6rem;background:var(--vanilla-main);border:1px solid rgba(15,30,54,0.12);padding:2px;">
                                <button type="button" data-direct-qty-delta="1" aria-label="زيادة الكمية" style="width:28px;height:28px;border:0;border-radius:0.45rem;background:#ffffff;font-weight:700;cursor:pointer;">+</button>
                                <span data-direct-qty-value class="tabular-nums" style="min-width:22px;text-align:center;font-size:0.8rem;font-weight:700;">${item.quantity}</span>
                                <button type="button" data-direct-qty-delta="-1" data-direct-qty-dec aria-label="تقليل الكمية" ${item.quantity <= 1 ? 'disabled style="width:28px;height:28px;border:0;background:transparent;color:rgba(15,30,54,0.35);font-weight:700;cursor:not-allowed;"' : 'style="width:28px;height:28px;border:0;border-radius:0.45rem;background:#ffffff;font-weight:700;cursor:pointer;"'}>-</button>
                              </div>`
                            : ''
                        }
                      </div>
                    </div>
                    <strong class="tabular-nums" data-direct-line-total>${escapeHtml(formatEgp(item.unitPrice * item.quantity))}</strong>
                  </div>`
                )
                .join('')}
            </div>

            ${buildCheckoutSummaryBreakdownHtml(summary)}
          </div>
        </div>
      </div>
    `;
  }

  /* =========================================================
     DEDICATED CUSTOM DIMENSIONS PAGE (#view-custom — WALL UPLOAD)
     ========================================================= */
  function renderCustomPage() {
    const containerEl = document.getElementById('view-custom');
    if (!containerEl) return;

    if (state.customOrder.submitted) {
      const wallPhotoLine = state.customOrder.uploadedWallPhotoUrl
        ? `\nصورة الحائط المرفوعة: ${state.customOrder.uploadedWallPhotoUrl}`
        : '';
      const waCustomMsg = `أهلاً أفـــانـيـن، بعت طلب مقاس خاص رقم ${state.customOrder.submittedCode} بمقاس ${state.customOrder.widthCm}×${state.customOrder.heightCm} سم.\nرقم الموبايل: ${state.customOrder.phone}\nالوصف: ${state.customOrder.notes || 'غير محدد'}${wallPhotoLine}`;
      const waCustomUrl = buildStoreWhatsAppUrl(waCustomMsg);

      containerEl.innerHTML = `
        <div class="container">
          <div class="surface-card-light" style="max-width:32rem;margin:2.5rem auto;padding:2.5rem 1.5rem;text-align:center;">
            <span style="display:inline-block;padding:0.28rem 0.85rem;border-radius:9999px;background:rgba(243,229,171,0.65);color:var(--navy-royal);font-size:0.78rem;font-weight:700;margin-bottom:0.75rem;">
              رقم الطلب: <span class="tabular-nums" style="color:var(--terracotta);">${escapeHtml(state.customOrder.submittedCode)}</span>
            </span>
            <h1 style="margin:0;font-size:1.35rem;font-weight:700;">استلمنا طلب المقاس الخاص بنجاح</h1>
            <p style="margin:0.65rem 0 1.5rem;font-size:0.9rem;color:rgba(15,30,54,0.75);line-height:1.7;">
              فريق التصميم هيتواصل معاك خلال ساعات بمعاينة مجانية وعرض سعر لمقاس <strong class="tabular-nums">${escapeHtml(state.customOrder.widthCm)}×${escapeHtml(state.customOrder.heightCm)} سم</strong>.
            </p>
            <div style="display:flex;flex-direction:column;gap:0.65rem;">
              <a href="${escapeHtml(waCustomUrl)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp-solid" style="width:100%;min-height:48px;">
                <span>إرسال تفاصيل الطلب على واتساب</span>
              </a>
              <button type="button" data-nav-home="hero" class="btn-navy-solid" style="width:100%;min-height:48px;">العودة للصفحة الرئيسية</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const wallPhotoHtml = state.customOrder.wallPhotoDataUrl
      ? `
        <div class="wall-preview-card">
          <img src="${escapeHtml(state.customOrder.wallPhotoDataUrl)}" alt="معاينة صورة الحائط المرفوعة" class="wall-preview-img" />
          <div class="wall-preview-bar">
            <span style="color:#15803d;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">✓ تم إرفاق: ${escapeHtml(state.customOrder.wallPhotoName || 'صورة الحائط')}</span>
            <button type="button" data-remove-wall-photo style="border:0;background:rgba(220,38,38,0.1);color:#dc2626;border-radius:0.5rem;padding:0.25rem 0.65rem;font-size:0.75rem;font-weight:700;cursor:pointer;flex-shrink:0;">حذف الصورة</button>
          </div>
        </div>
      `
      : `
        <label for="custom-wall-photo" class="wall-upload-dropzone">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
          <span style="font-size:0.85rem;font-weight:700;">اضغط لرفع صورة الحائط أو الصالة (اختياري)</span>
          <span style="font-size:0.74rem;color:rgba(15,30,54,0.62);">هنركّبلك اللوحة على حائطك رقمياً مجاناً قبل التنفيذ</span>
        </label>
        <input id="custom-wall-photo" type="file" accept="image/*" style="position:absolute;width:1px;height:1px;opacity:0;overflow:hidden;" />
      `;

    containerEl.innerHTML = `
      <div class="container">
        <div class="page-topbar">
          <button type="button" class="page-back-btn" data-nav-home="hero">
            <span>→</span>
            <span>العودة للرئيسية</span>
          </button>
          <h1 style="margin:0;font-size:1.35rem;font-weight:700;">طلب مقاس أو تصميم خاص</h1>
        </div>

        <div class="surface-card-light" style="max-width:36rem;margin-inline:auto;padding:1.75rem;">
          <form id="custom-order-form" novalidate>
            <p style="margin:0 0 1.15rem;font-size:0.875rem;font-weight:500;color:rgba(15,30,54,0.78);line-height:1.65;">
              بننفذ أي مقاس حائط أو لوحة مخصصة حسب ألوان الفرش والدهان عندك، مع معاينة رقمية مجانية قبل التنفيذ.
            </p>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:0.85rem;">
              <div class="form-field">
                <label for="custom-width" class="form-label">العرض (سم)</label>
                <input id="custom-width" type="text" inputmode="numeric" class="form-input-light tabular-nums" value="${escapeHtml(state.customOrder.widthCm)}" />
              </div>
              <div class="form-field">
                <label for="custom-height" class="form-label">الارتفاع (سم)</label>
                <input id="custom-height" type="text" inputmode="numeric" class="form-input-light tabular-nums" value="${escapeHtml(state.customOrder.heightCm)}" />
              </div>
            </div>
            <div class="form-field">
              <label for="custom-phone" class="form-label">رقم الواتساب / الموبايل</label>
              <input id="custom-phone" type="tel" autocomplete="tel" inputmode="tel" dir="ltr" class="form-input-light tabular-nums" style="text-align:right;" value="${escapeHtml(state.customOrder.phone)}" placeholder="01012345678" />
            </div>
            <div class="form-field">
              <span class="form-label">صورة الحائط للمعاينة الرقمية المجانية</span>
              ${wallPhotoHtml}
            </div>
            <div class="form-field">
              <label for="custom-notes" class="form-label">وصف التصميم أو الألوان المطلوبة</label>
              <textarea id="custom-notes" rows="4" class="form-input-light" style="min-height:96px;" placeholder="مثال: لوحة كبيرة بألوان البيج والكحلي فوق ركنة رمادي">${escapeHtml(state.customOrder.notes)}</textarea>
            </div>
            ${state.customOrder.error ? `<p class="form-error form-error--light" style="margin-bottom:0.85rem;">${escapeHtml(state.customOrder.error)}</p>` : ''}
            <button type="submit" class="btn-orange-solid" ${state.customOrder.isSubmitting ? 'disabled style="width:100%;min-height:50px;font-size:0.95rem;opacity:0.7;cursor:wait;"' : 'style="width:100%;min-height:50px;font-size:0.95rem;"'}>
              ${state.customOrder.isSubmitting ? 'جاري رفع الطلب...' : 'اطلب معاينة وسعر المقاس الخاص'}
            </button>
          </form>
        </div>
      </div>
    `;
  }

  /* =========================================================
     DEDICATED ORDER TRACKING PAGE (#view-track — VIA SUPABASE RPC)
     ========================================================= */
  function renderTrackPage() {
    const containerEl = document.getElementById('view-track');
    if (!containerEl) return;

    const found = state.tracking.foundOrder;
    let resultHtml = '';

    if (found) {
      const isCancelled = found.status === 'cancelled';
      const isDepositOrder = found.payment_method === 'deposit_50';
      const currentStepIdx = ORDER_TRACK_STEPS.findIndex((s) => s.key === found.status);
      const activeIdx = currentStepIdx >= 0 ? currentStepIdx : 0;
      const matchedGov = GOVERNORATES.find((g) => g.name === found.governorate_name);
      const deliveryDays =
        found.delivery_days || (matchedGov ? matchedGov.deliveryDays : '2–4 أيام عمل');

      const statusBlockHtml = isCancelled
        ? `
          <div style="padding:1rem;border-radius:0.95rem;background:#fef2f2;border:1px solid rgba(220,38,38,0.22);color:#dc2626;margin-top:0.85rem;">
            <strong style="display:block;font-size:0.95rem;">تم إلغاء الطلب أو تعذر الاستلام</strong>
            <span style="font-size:0.82rem;">للاستفسار أو إعادة تفعيل الشحنة تواصل معنا عبر واتساب.</span>
          </div>
        `
        : `
          <div class="track-stepper">
            ${ORDER_TRACK_STEPS.map((st, idx) => {
              const isDone =
                idx < activeIdx || (found.status === 'delivered' && idx === activeIdx);
              const isCurrent = idx === activeIdx && found.status !== 'delivered';
              const cls = isDone ? 'is-done' : isCurrent ? 'is-current' : '';
              return `
                <div class="track-step ${cls}">
                  <span class="track-step-dot tabular-nums">${isDone ? '✓' : idx + 1}</span>
                  <div>
                    <div class="track-step-title">${escapeHtml(st.title)}</div>
                    <div class="track-step-desc">${escapeHtml(st.desc)}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;

      const depositTrackHtml = isDepositOrder
        ? `
          <div style="margin-top:1rem;padding:0.85rem 1rem;border-radius:0.95rem;background:#FAF6EE;border:1px solid rgba(255,107,44,0.22);font-size:0.82rem;display:flex;flex-direction:column;gap:0.45rem;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
              <strong style="color:var(--navy-royal);">حالة الديبوزت المحوّل:</strong>
              ${
                found.deposit_verified
                  ? '<span class="deposit-badge-verified">✓ تم تأكيد استلام الديبوزت</span>'
                  : '<span class="deposit-badge-pending">قيد مراجعة إسكرين شوت التحويل</span>'
              }
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="color:rgba(15,30,54,0.68);">قيمة الديبوزت:</span>
              <strong class="tabular-nums" style="color:var(--terracotta);">${escapeHtml(formatEgp(found.deposit_amount))}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="color:rgba(15,30,54,0.68);">المتبقي عند الاستلام (كاش):</span>
              <strong class="tabular-nums" style="color:#15803d;">${escapeHtml(formatEgp(found.remaining_amount))}</strong>
            </div>
          </div>
        `
        : '';

      const itemsListHtml =
        Array.isArray(found.items) && found.items.length > 0
          ? `
            <div style="margin-top:1rem;padding-top:0.85rem;border-top:1px solid rgba(15,30,54,0.08);display:flex;flex-direction:column;gap:0.45rem;">
              <span style="font-size:0.78rem;font-weight:700;color:rgba(15,30,54,0.65);">اللوحات في هذا الطلب:</span>
              ${found.items
                .map(
                  (it) => `
                    <div style="display:flex;justify-content:space-between;font-size:0.82rem;">
                      <span>${escapeHtml(it.title)} (${escapeHtml(it.size)}) × ${it.quantity}</span>
                      <strong class="tabular-nums">${escapeHtml(formatEgp(Number(it.unit_price || 0) * Number(it.quantity || 1)))}</strong>
                    </div>
                  `
                )
                .join('')}
            </div>
          `
          : '';

      const waTrackUrl = buildStoreWhatsAppUrl(
        `أهلاً أفـــانـيـن، بستفسر عن حالة طلبي رقم ${found.order_code} المسجل برقم ${normalizeEgyptianPhone(state.tracking.phone)}`
      );

      resultHtml = `
        <div class="surface-card-light" style="max-width:36rem;margin:1.25rem auto 0;padding:1.5rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;padding-bottom:0.85rem;border-bottom:1px solid rgba(15,30,54,0.1);">
            <div>
              <span style="font-size:0.74rem;font-weight:700;color:rgba(15,30,54,0.6);">كود الطلب</span>
              <div class="tabular-nums" style="font-size:1.15rem;font-weight:700;color:var(--terracotta);">${escapeHtml(found.order_code)}</div>
            </div>
            <div style="text-align:left;">
              <span style="font-size:0.74rem;font-weight:700;color:rgba(15,30,54,0.6);">${isDepositOrder ? 'المتبقي عند الاستلام' : 'الإجمالي (كاش)'}</span>
              <div class="tabular-nums" style="font-size:1.05rem;font-weight:700;color:var(--navy-royal);">${escapeHtml(formatEgp(isDepositOrder ? found.remaining_amount : found.total_amount))}</div>
            </div>
          </div>

          ${statusBlockHtml}
          ${depositTrackHtml}
          ${itemsListHtml}

          <div style="margin-top:1.15rem;padding-top:1rem;border-top:1px solid rgba(15,30,54,0.1);font-size:0.825rem;display:flex;flex-direction:column;gap:0.45rem;">
            <div style="display:flex;justify-content:space-between;"><span style="color:rgba(15,30,54,0.65);">العميل:</span><strong>${escapeHtml(found.customer_name)}</strong></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:rgba(15,30,54,0.65);">وجهة التوصيل:</span><strong>${escapeHtml(found.governorate_name || '')}</strong></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:rgba(15,30,54,0.65);">مدة التوصيل المتوقعة:</span><strong>${escapeHtml(deliveryDays)}</strong></div>
          </div>

          <a href="${escapeHtml(waTrackUrl)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp-solid" style="width:100%;margin-top:1.1rem;min-height:46px;">
            تواصل مع خدمة العملاء بخصوص هذا الطلب
          </a>
        </div>
      `;
    }

    containerEl.innerHTML = `
      <div class="container">
        <div class="page-topbar">
          <button type="button" class="page-back-btn" data-nav-home="hero">
            <span>→</span>
            <span>العودة للرئيسية</span>
          </button>
          <h1 style="margin:0;font-size:1.35rem;font-weight:700;">تتبع حالة طلبك</h1>
        </div>

        <div class="surface-card-light" style="max-width:36rem;margin-inline:auto;padding:1.75rem;">
          <form id="track-order-form" novalidate>
            <p style="margin:0 0 1.1rem;font-size:0.875rem;color:rgba(15,30,54,0.76);line-height:1.65;">
              أدخل كود الطلب ورقم الموبايل المسجل أثناء الطلب لمتابعة حالة التجهيز والشحن لحظة بلحظة.
            </p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0.85rem;">
              <div class="form-field">
                <label for="track-code-input" class="form-label">كود الطلب</label>
                <input id="track-code-input" type="text" dir="ltr" autocomplete="off" class="form-input-light tabular-nums" style="text-align:right;text-transform:uppercase;" value="${escapeHtml(state.tracking.orderCode)}" placeholder="AFN-1001" />
              </div>
              <div class="form-field">
                <label for="track-phone-input" class="form-label">رقم الموبايل</label>
                <input id="track-phone-input" type="tel" dir="ltr" inputmode="tel" autocomplete="tel" class="form-input-light tabular-nums" style="text-align:right;" value="${escapeHtml(state.tracking.phone)}" placeholder="01012345678" />
              </div>
            </div>
            ${state.tracking.error ? `<p class="form-error form-error--light" style="margin-bottom:0.85rem;">${escapeHtml(state.tracking.error)}</p>` : ''}
            <button type="submit" class="btn-orange-solid" ${state.tracking.isLoading ? 'disabled style="width:100%;min-height:50px;font-size:0.95rem;opacity:0.7;cursor:wait;"' : 'style="width:100%;min-height:50px;font-size:0.95rem;"'}>
              ${state.tracking.isLoading ? 'جاري البحث عن طلبك...' : 'عرض حالة الطلب'}
            </button>
          </form>
        </div>

        ${resultHtml}
      </div>
    `;
  }

  async function handleTrackLookup() {
    const cleanCode = normalizeArabicDigits(state.tracking.orderCode || '')
      .trim()
      .toUpperCase();
    const cleanPhone = normalizeEgyptianPhone(state.tracking.phone);

    if (!cleanCode || !/^AFN-\d{3,}$/.test(cleanCode)) {
      state.tracking.error = 'اكتب كود طلب صحيح بصيغة AFN-XXXX (مثل AFN-1001)';
      state.tracking.foundOrder = null;
      renderTrackPage();
      return;
    }
    if (!validateEgyptianPhone(cleanPhone)) {
      state.tracking.error = 'اكتب رقم الموبايل المصري المكوّن من 11 رقم المسجل في الطلب';
      state.tracking.foundOrder = null;
      renderTrackPage();
      return;
    }

    if (!supabaseClient) {
      state.tracking.error = 'تعذر الاتصال بالخادم حالياً، يرجى إعادة المحاولة.';
      state.tracking.foundOrder = null;
      renderTrackPage();
      return;
    }

    state.tracking.orderCode = cleanCode;
    state.tracking.isLoading = true;
    state.tracking.error = '';
    renderTrackPage();

    try {
      const { data, error } = await supabaseClient.rpc('track_order', {
        p_order_code: cleanCode,
        p_phone: cleanPhone,
      });
      state.tracking.isLoading = false;
      if (error || !data) {
        state.tracking.error =
          'لم يتم العثور على طلب مطابق لهذا الكود ورقم الموبايل. تأكد من البيانات أو تواصل معنا على واتساب.';
        state.tracking.foundOrder = null;
      } else {
        state.tracking.foundOrder = data;
        state.tracking.error = '';
      }
    } catch (err) {
      state.tracking.isLoading = false;
      state.tracking.error = 'حدث خطأ أثناء الاتصال، تأكد من الإنترنت وجرب مرة أخرى.';
      state.tracking.foundOrder = null;
    }
    renderTrackPage();
  }

  function openReelModal(reelId) {
    const reel = CUSTOMER_REELS.find((r) => r.id === reelId);
    const contentEl = document.getElementById('reel-dialog-content');
    if (!reel || !contentEl) return;

    const hasRealVideo = isPlayableVideoUrl(reel.videoUrl);

    contentEl.innerHTML = `
      <button type="button" data-close-overlay="reel" aria-label="إغلاق المعاينة" style="position:absolute;top:0.75rem;left:0.75rem;z-index:30;width:44px;height:44px;border-radius:9999px;border:0;background:rgba(0,0,0,0.6);color:#ffffff;cursor:pointer;">✕</button>
      <div style="display:flex;flex-direction:column;background-color:#0F1E36;overflow:hidden;">
        <div id="reel-media-stage" style="position:relative;aspect-ratio:4/4.3;background-color:${reel.wallColor};overflow:hidden;display:flex;align-items:center;justify-content:center;padding:1.25rem;">
          <div id="reel-fallback-frame" style="width:86%;overflow:hidden;border-radius:0.85rem;box-shadow:0 20px 40px rgba(0,0,0,0.35);${hasRealVideo ? 'display:none;' : ''}">
            <img src="${escapeHtml(reel.image)}" alt="${escapeHtml(reel.customerName)}" data-fallback-prod-id="${escapeHtml(reel.productId)}" style="width:100%;height:auto;max-height:360px;object-fit:cover;" />
          </div>
          ${
            hasRealVideo
              ? `<video
                  id="reel-modal-video"
                  src="${escapeHtml(reel.videoUrl)}"
                  poster="${escapeHtml(reel.image)}"
                  controls
                  playsinline
                  preload="metadata"
                  autoplay
                  style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;background:#0F1E36;z-index:5;"
                ></video>`
              : ''
          }
        </div>
        <div style="padding:1.1rem 1.25rem 1.25rem;color:#ffffff;display:flex;flex-direction:column;gap:0.75rem;background:linear-gradient(180deg,#132440 0%,#0F1E36 100%);">
          <div>
            <p style="margin:0;font-size:0.75rem;font-weight:700;color:#F3E5AB;">${escapeHtml(reel.city)}${reel.neighborhood ? ` · ${escapeHtml(reel.neighborhood)}` : ''}</p>
            <h3 style="margin:0.15rem 0 0;font-size:1.1rem;font-weight:700;">${escapeHtml(reel.customerName)}</h3>
            <p style="margin:0.25rem 0 0;font-size:0.85rem;line-height:1.6;color:rgba(255,255,255,0.9);">«${escapeHtml(reel.quote)}»</p>
          </div>
          <button type="button" class="btn-orange-solid" data-order-reel="${escapeHtml(reel.id)}" style="width:100%;">اطلب نفس اللوحة دلوقتي</button>
        </div>
      </div>
    `;

    const videoEl = contentEl.querySelector('#reel-modal-video');
    const fallbackEl = contentEl.querySelector('#reel-fallback-frame');
    if (videoEl && fallbackEl) {
      const switchToFallbackImage = () => {
        try {
          videoEl.pause();
          videoEl.remove();
        } catch (err) {
          // Ignore cleanup errors
        }
        fallbackEl.style.display = 'block';
      };

      videoEl.addEventListener('error', switchToFallbackImage, { once: true });
      videoEl.addEventListener(
        'stalled',
        () => {
          if (videoEl.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
            switchToFallbackImage();
          }
        },
        { once: true }
      );
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (videoEl.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
            switchToFallbackImage();
          }
        });
      }
    }

    openOverlay('reel');
  }

  /* =========================================================
     GLOBAL DELEGATED EVENT LISTENERS
     ========================================================= */
  function initEvents() {
    document.addEventListener(
      'error',
      (e) => {
        const img = e.target;
        if (!(img instanceof HTMLImageElement)) return;
        if (img.dataset.fallbackApplied === '1') return;

        const prodId = img.getAttribute('data-fallback-prod-id') || '';
        const backupUrl = prodId && DEFAULT_PRODUCT_IMAGES[prodId];
        if (backupUrl && img.src !== backupUrl && img.dataset.fallbackStage !== 'backup') {
          img.dataset.fallbackStage = 'backup';
          img.src = backupUrl;
          return;
        }

        img.dataset.fallbackApplied = '1';
        img.src = ARTWORKS_URI.fallbackCanvas;
      },
      true
    );

    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const closeBtn = target.closest('[data-close-overlay]');
      const navHomeTrigger = target.closest('[data-nav-home]');

      if (closeBtn) {
        closeOverlay(closeBtn.getAttribute('data-close-overlay'));
        if (!navHomeTrigger) return;
      }

      if (navHomeTrigger) {
        const sectionId = navHomeTrigger.getAttribute('data-nav-home');
        if (state.activeView !== 'home') {
          e.preventDefault();
          navigateTo('home', { scrollTo: sectionId || 'hero' });
        }
        return;
      }

      const openProductTrigger = target.closest('[data-open-product]');
      if (openProductTrigger) {
        const prodId = openProductTrigger.getAttribute('data-open-product');
        if (prodId) {
          navigateTo('product', { productId: prodId });
        }
        return;
      }

      const copyLinkBtn = target.closest('[data-copy-product-link]');
      if (copyLinkBtn) {
        const shareUrl = window.location.href;
        const setCopiedState = () => {
          copyLinkBtn.innerHTML = '<span>✓ تم نسخ الرابط</span>';
          window.setTimeout(() => {
            if (document.body.contains(copyLinkBtn)) {
              copyLinkBtn.innerHTML = '<span>نسخ رابط اللوحة</span>';
            }
          }, 1800);
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(shareUrl).then(setCopiedState).catch(setCopiedState);
        } else {
          setCopiedState();
        }
        return;
      }

      const copyDepositBtn = target.closest('[data-copy-deposit-value]');
      if (copyDepositBtn) {
        const val = copyDepositBtn.getAttribute('data-copy-deposit-value') || '';
        const setCopied = () => {
          copyDepositBtn.textContent = '✓ تم النسخ';
          window.setTimeout(() => {
            if (document.body.contains(copyDepositBtn)) {
              copyDepositBtn.textContent = 'نسخ';
            }
          }, 1800);
        };
        if (val && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(val).then(setCopied).catch(setCopied);
        } else {
          setCopied();
        }
        return;
      }

      const payMethodBtn = target.closest('[data-payment-method]');
      if (payMethodBtn) {
        const nextMethod = payMethodBtn.getAttribute('data-payment-method');
        if (nextMethod === 'cod' || nextMethod === 'deposit_50') {
          state.checkout.paymentMethod = nextMethod;
          if (state.checkout.errors.depositProof) {
            delete state.checkout.errors.depositProof;
          }
          updateCheckoutPaymentSectionOnly();
        }
        return;
      }

      const depositChannelBtn = target.closest('[data-deposit-channel]');
      if (depositChannelBtn) {
        const ch = depositChannelBtn.getAttribute('data-deposit-channel');
        if (ch) {
          state.checkout.depositMethod = ch;
          updateCheckoutPaymentSectionOnly();
        }
        return;
      }

      if (target.closest('[data-remove-deposit-proof]')) {
        resetDepositUploadState();
        updateCheckoutPaymentSectionOnly();
        return;
      }

      if (target.closest('[data-open-cart]')) {
        navigateTo('cart');
        return;
      }

      if (target.closest('[data-open-custom]')) {
        state.customOrder.submitted = false;
        state.customOrder.uploadedWallPhotoUrl = '';
        state.customOrder.error = '';
        navigateTo('custom');
        return;
      }

      if (target.closest('[data-open-track]')) {
        state.tracking.error = '';
        navigateTo('track');
        return;
      }

      const trackReceiptBtn = target.closest('[data-track-receipt-code]');
      if (trackReceiptBtn) {
        const code = trackReceiptBtn.getAttribute('data-track-receipt-code') || '';
        const phone = trackReceiptBtn.getAttribute('data-track-receipt-phone') || '';
        state.tracking.orderCode = code;
        state.tracking.phone = phone;
        state.tracking.error = '';
        navigateTo('track', { orderCode: code, phone });
        handleTrackLookup();
        return;
      }

      if (target.closest('[data-remove-wall-photo]')) {
        state.customOrder.wallPhotoDataUrl = '';
        state.customOrder.wallPhotoBlob = null;
        state.customOrder.wallPhotoName = '';
        state.customOrder.uploadedWallPhotoUrl = '';
        renderCustomPage();
        return;
      }

      if (target.closest('#checkout-back-btn')) {
        if (state.checkout.directItem) {
          const backTarget =
            STANDALONE_TRIPTYCH &&
            state.checkout.directItem.productId === STANDALONE_TRIPTYCH.id
              ? 'featured-triptych'
              : 'catalog';
          state.checkout.directItem = null;
          navigateTo('home', { scrollTo: backTarget });
        } else {
          navigateTo('cart');
        }
        return;
      }

      if (target.closest('#proceed-checkout-btn')) {
        state.checkout.directItem = null;
        state.checkout.galleryIndex = 0;
        state.checkout.galleryItemIndex = 0;
        state.checkout.receipt = null;
        state.checkout.errors = {};
        state.checkout.submitError = '';
        resetDepositUploadState();
        const cartSummary = calculateCartSummary(state.cart, state.checkout.governorateId);
        PixelTracker.track('InitiateCheckout', {
          content_ids: state.cart.map((i) => i.productId),
          num_items: cartSummary.itemCount,
          value: cartSummary.subtotal,
          currency: 'EGP',
        });
        navigateTo('checkout');
        return;
      }

      if (target.closest('[data-checkout-slide-prev]')) {
        state.checkout.galleryIndex = (state.checkout.galleryIndex + 3) % 4;
        updateCheckoutGalleryOnly();
        return;
      }

      if (target.closest('[data-checkout-slide-next]')) {
        state.checkout.galleryIndex = (state.checkout.galleryIndex + 1) % 4;
        updateCheckoutGalleryOnly();
        return;
      }

      const slideThumb = target.closest('[data-checkout-slide-idx]');
      if (slideThumb) {
        state.checkout.galleryIndex =
          Number(slideThumb.getAttribute('data-checkout-slide-idx')) || 0;
        updateCheckoutGalleryOnly();
        return;
      }

      const galleryItemBtn = target.closest('[data-checkout-gallery-item]');
      if (galleryItemBtn) {
        state.checkout.galleryItemIndex =
          Number(galleryItemBtn.getAttribute('data-checkout-gallery-item')) || 0;
        state.checkout.galleryIndex = 0;
        updateCheckoutGalleryOnly();
        return;
      }

      const detailSize = target.closest('[data-detail-size]');
      if (detailSize) {
        const sizeId = detailSize.getAttribute('data-detail-size');
        if (sizeId) {
          if (!state.cardConfigs[state.selectedProductId]) {
            state.cardConfigs[state.selectedProductId] = { sizeId };
          } else {
            state.cardConfigs[state.selectedProductId].sizeId = sizeId;
          }
          renderProductPage();
        }
        return;
      }

      const detailQtyBtn = target.closest('[data-detail-qty-delta]');
      if (detailQtyBtn) {
        const delta = Number(detailQtyBtn.getAttribute('data-detail-qty-delta')) || 0;
        state.productDetailQty = Math.max(
          1,
          Math.min(20, (Number(state.productDetailQty) || 1) + delta)
        );
        renderProductPage();
        return;
      }

      const directQtyBtn = target.closest('[data-direct-qty-delta]');
      if (directQtyBtn && state.checkout.directItem) {
        const delta = Number(directQtyBtn.getAttribute('data-direct-qty-delta')) || 0;
        const nextQty = Math.max(
          1,
          Math.min(20, (Number(state.checkout.directItem.quantity) || 1) + delta)
        );
        state.checkout.directItem.quantity = nextQty;
        const qtyValEl = document.querySelector('[data-direct-qty-value]');
        if (qtyValEl) qtyValEl.textContent = String(nextQty);
        const titleQtyEl = document.querySelector('[data-direct-title-qty]');
        if (titleQtyEl) titleQtyEl.textContent = String(nextQty);
        const lineTotalEl = document.querySelector('[data-direct-line-total]');
        if (lineTotalEl) {
          lineTotalEl.textContent = formatEgp(state.checkout.directItem.unitPrice * nextQty);
        }
        const decBtn = document.querySelector('[data-direct-qty-dec]');
        if (decBtn instanceof HTMLButtonElement) {
          decBtn.disabled = nextQty <= 1;
          decBtn.style.background = nextQty <= 1 ? 'transparent' : '#ffffff';
          decBtn.style.color = nextQty <= 1 ? 'rgba(15,30,54,0.35)' : 'var(--navy-royal)';
          decBtn.style.cursor = nextQty <= 1 ? 'not-allowed' : 'pointer';
        }
        updateCheckoutDynamicTotals();
        return;
      }

      const filterBtn = target.closest('[data-filter-cat]');
      if (filterBtn) {
        state.activeCategory = filterBtn.getAttribute('data-filter-cat');
        renderCatalog();
        const track = document.getElementById('catalog-track');
        if (track) track.scrollTo({ left: 0, behavior: 'smooth' });
        return;
      }

      const sizePill = target.closest('[data-card-size]');
      if (sizePill) {
        const prodId = sizePill.getAttribute('data-product-id');
        const sizeId = sizePill.getAttribute('data-card-size');
        if (prodId && sizeId) {
          state.cardConfigs[prodId] = { sizeId };
          updateSingleProductCard(prodId);
        }
        return;
      }

      const addBtn = target.closest('[data-add-product]');
      if (addBtn) {
        const id = addBtn.getAttribute('data-add-product');
        const product = findProduct(id, true);
        if (!product) return;
        const cfg = state.cardConfigs[id] ?? { sizeId: product.defaultSizeId };
        const qty = addBtn.getAttribute('data-from-detail') === '1' ? state.productDetailQty : 1;
        addToCart(product, cfg.sizeId, qty);
        addBtn.classList.add('is-added');
        addBtn.textContent = qty > 1 ? `✓ تمت إضافة (${qty})` : '✓ تمت الإضافة';
        window.setTimeout(() => {
          if (document.body.contains(addBtn)) {
            addBtn.classList.remove('is-added');
            addBtn.textContent = '+ أضف للسلة';
          }
        }, 1500);
        return;
      }

      const orderProdBtn = target.closest('[data-order-product]');
      if (orderProdBtn) {
        const id = orderProdBtn.getAttribute('data-order-product');
        const product = findProduct(id, true);
        if (!product) return;
        const cfg = state.cardConfigs[id] ?? { sizeId: product.defaultSizeId };
        const qty =
          orderProdBtn.getAttribute('data-from-detail') === '1' ? state.productDetailQty : 1;
        orderNow(product, cfg.sizeId, qty);
        return;
      }

      const playReelBtn = target.closest('[data-play-reel]');
      if (playReelBtn) {
        openReelModal(playReelBtn.getAttribute('data-play-reel'));
        return;
      }

      const orderReelBtn = target.closest('[data-order-reel]');
      if (orderReelBtn) {
        const reel = CUSTOMER_REELS.find(
          (r) => r.id === orderReelBtn.getAttribute('data-order-reel')
        );
        if (reel) {
          closeOverlay('reel');
          const prod = findProduct(reel.productId, false);
          if (prod) orderNow(prod, reel.sizeId || prod.defaultSizeId);
        }
        return;
      }

      const deltaBtn = target.closest('[data-cart-delta]');
      if (deltaBtn) {
        const key = deltaBtn.getAttribute('data-cart-key');
        const delta = Number(deltaBtn.getAttribute('data-cart-delta'));
        state.cart = updateCartQuantity(state.cart, key, delta);
        saveCartToStorage(state.cart);
        renderCartPage();
        return;
      }

      const removeBtn = target.closest('[data-cart-remove]');
      if (removeBtn) {
        const key = removeBtn.getAttribute('data-cart-remove');
        const item = state.cart.find((i) => i.key === key);
        if (item) {
          state.cart = updateCartQuantity(state.cart, key, -item.quantity);
          saveCartToStorage(state.cart);
          renderCartPage();
        }
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeOverlay('menu');
        closeOverlay('reel');
        return;
      }

      if (e.key === 'Enter' || e.key === ' ') {
        const target = e.target;
        if (target instanceof Element) {
          const productTrigger = target.closest('[role="button"][data-open-product]');
          if (productTrigger) {
            e.preventDefault();
            const prodId = productTrigger.getAttribute('data-open-product');
            if (prodId) {
              navigateTo('product', { productId: prodId });
            }
          }
        }
      }
    });

    window.addEventListener('popstate', (e) => {
      closeOverlay('menu');
      closeOverlay('reel');
      const historyState = e.state;
      if (historyState && typeof historyState.view === 'string') {
        navigateTo(historyState.view, {
          productId: historyState.productId,
          scrollTo: historyState.scrollTo,
          orderCode: historyState.orderCode,
          fromPopState: true,
        });
      } else {
        const route = parseRouteFromHash(window.location.hash);
        navigateTo(route.view, { ...route, fromPopState: true });
      }
    });

    window.addEventListener('hashchange', () => {
      const route = parseRouteFromHash(window.location.hash);
      const isSameHomeAnchor = route.view === 'home' && state.activeView === 'home';
      const isSameProduct =
        route.view === 'product' &&
        state.activeView === 'product' &&
        route.productId === state.selectedProductId;
      const isSameSimpleView =
        route.view !== 'home' &&
        route.view !== 'product' &&
        route.view === state.activeView;

      if (isSameHomeAnchor || isSameProduct || isSameSimpleView) return;
      closeOverlay('menu');
      closeOverlay('reel');
      navigateTo(route.view, { ...route, fromPopState: true });
    });

    let swipeStartX = 0;
    document.addEventListener(
      'touchstart',
      (e) => {
        const t = e.target;
        if (t instanceof Element && t.closest('#checkout-swipe-stage') && e.touches[0]) {
          swipeStartX = e.touches[0].clientX;
        } else {
          swipeStartX = 0;
        }
      },
      { passive: true }
    );

    document.addEventListener(
      'touchend',
      (e) => {
        if (!swipeStartX || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - swipeStartX;
        swipeStartX = 0;
        if (Math.abs(dx) > 40) {
          state.checkout.galleryIndex =
            dx > 0
              ? (state.checkout.galleryIndex + 1) % 4
              : (state.checkout.galleryIndex + 3) % 4;
          updateCheckoutGalleryOnly();
        }
      },
      { passive: true }
    );

    document.getElementById('open-cart-btn')?.addEventListener('click', () => navigateTo('cart'));
    document.getElementById('open-menu-btn')?.addEventListener('click', () => openOverlay('menu'));

    document.getElementById('menu-track-btn')?.addEventListener('click', () => {
      closeOverlay('menu');
      state.tracking.error = '';
      navigateTo('track');
    });

    document.getElementById('menu-custom-btn')?.addEventListener('click', () => {
      closeOverlay('menu');
      state.customOrder.submitted = false;
      state.customOrder.uploadedWallPhotoUrl = '';
      state.customOrder.error = '';
      navigateTo('custom');
    });

    document.getElementById('menu-cart-btn')?.addEventListener('click', () => {
      closeOverlay('menu');
      navigateTo('cart');
    });

    const track = document.getElementById('catalog-track');
    document.getElementById('catalog-prev-btn')?.addEventListener('click', () => {
      if (track) track.scrollBy({ left: 340, behavior: 'smooth' });
    });
    document.getElementById('catalog-next-btn')?.addEventListener('click', () => {
      if (track) track.scrollBy({ left: -340, behavior: 'smooth' });
    });

    document.addEventListener('input', (e) => {
      const t = e.target;
      if (
        !(
          t instanceof HTMLInputElement ||
          t instanceof HTMLTextAreaElement ||
          t instanceof HTMLSelectElement
        )
      )
        return;
      if (t.id === 'checkout-name') state.checkout.name = t.value;
      if (t.id === 'checkout-phone') state.checkout.phone = t.value;
      if (t.id === 'checkout-address') state.checkout.address = t.value;
      if (t.id === 'custom-width') state.customOrder.widthCm = t.value;
      if (t.id === 'custom-height') state.customOrder.heightCm = t.value;
      if (t.id === 'custom-phone') state.customOrder.phone = t.value;
      if (t.id === 'custom-notes') state.customOrder.notes = t.value;
      if (t.id === 'track-code-input') state.tracking.orderCode = t.value;
      if (t.id === 'track-phone-input') state.tracking.phone = t.value;
    });

    document.addEventListener('change', async (e) => {
      const t = e.target;
      if (t instanceof HTMLSelectElement && t.id === 'checkout-gov') {
        state.checkout.governorateId = t.value;
        updateCheckoutDynamicTotals();
        return;
      }
      if (t instanceof HTMLInputElement && t.id === 'checkout-deposit-proof') {
        const file = t.files && t.files[0];
        if (!file) return;
        try {
          const { dataUrl, blob } = await compressImageFile(file, 1400);
          state.checkout.depositProofDataUrl = dataUrl;
          state.checkout.depositProofBlob = blob;
          state.checkout.depositProofName = file.name;
          state.checkout.uploadedProofPath = '';
          delete state.checkout.errors.depositProof;
          state.checkout.submitError = '';
        } catch (err) {
          state.checkout.errors.depositProof =
            err instanceof Error ? err.message : 'تعذر قراءة صورة التحويل';
        }
        updateCheckoutPaymentSectionOnly();
        return;
      }
      if (t instanceof HTMLInputElement && t.id === 'custom-wall-photo') {
        const file = t.files && t.files[0];
        if (!file) return;
        try {
          const { dataUrl, blob } = await compressImageFile(file, 1100);
          state.customOrder.wallPhotoDataUrl = dataUrl;
          state.customOrder.wallPhotoBlob = blob;
          state.customOrder.wallPhotoName = file.name;
          state.customOrder.uploadedWallPhotoUrl = '';
          state.customOrder.error = '';
        } catch (err) {
          state.customOrder.error = err instanceof Error ? err.message : 'تعذر رفع الصورة';
        }
        renderCustomPage();
      }
    });

    document.addEventListener('submit', async (e) => {
      const form = e.target;
      if (!(form instanceof HTMLFormElement)) return;

      if (form.id === 'checkout-form') {
        e.preventDefault();
        if (state.checkout.isSubmitting) return;

        const effectivePaymentMethod =
          liveStoreSettings.depositEnabled && state.checkout.paymentMethod === 'deposit_50'
            ? 'deposit_50'
            : 'cod';

        const validation = validateCheckoutForm({
          name: state.checkout.name,
          phone: state.checkout.phone,
          governorateId: state.checkout.governorateId,
          address: state.checkout.address,
          paymentMethod: effectivePaymentMethod,
          hasDepositProof: Boolean(
            state.checkout.depositProofBlob || state.checkout.uploadedProofPath
          ),
        });

        if (!validation.valid) {
          state.checkout.errors = validation.errors;
          state.checkout.submitError = '';
          renderCheckoutPage();
          return;
        }

        const activeItems = getActiveCheckoutItems();
        const summary = calculateCartSummary(activeItems, state.checkout.governorateId);
        const gov =
          GOVERNORATES.find((g) => g.id === state.checkout.governorateId) ?? GOVERNORATES[0];

        if (!supabaseClient) {
          state.checkout.submitError =
            'تعذر الاتصال بالخادم، تأكد من اتصالك بالإنترنت وأعد المحاولة.';
          renderCheckoutPage();
          return;
        }

        state.checkout.errors = {};
        state.checkout.submitError = '';
        state.checkout.isSubmitting = true;
        renderCheckoutPage();

        try {
          let uploadedProofPath = state.checkout.uploadedProofPath || '';
          if (
            effectivePaymentMethod === 'deposit_50' &&
            !uploadedProofPath &&
            state.checkout.depositProofBlob
          ) {
            const proofFileName = `dep_${Date.now()}_${Math.random().toString(36).slice(2, 8)}.jpg`;
            const { error: proofUploadErr } = await supabaseClient.storage
              .from('deposit-proofs')
              .upload(proofFileName, state.checkout.depositProofBlob, {
                contentType: 'image/jpeg',
                upsert: false,
              });
            if (proofUploadErr) {
              throw new Error(
                'تعذر رفع إسكرين شوت التحويل، تأكد من الإنترنت أو جرّب صورة أصغر.'
              );
            }
            uploadedProofPath = proofFileName;
            // Cache path to prevent orphan duplicate uploads if RPC retries
            state.checkout.uploadedProofPath = proofFileName;
          }

          const rpcItems = activeItems.map((it) => ({
            product_id: it.productId,
            size: it.sizeLabelRaw || it.sizeLabel,
            quantity: it.quantity,
          }));

          const { data, error } = await supabaseClient.rpc('submit_store_order', {
            p_customer_name: state.checkout.name.trim(),
            p_customer_phone: validation.normalizedPhone,
            p_governorate_id: gov.id,
            p_address: state.checkout.address.trim(),
            p_items: rpcItems,
            p_payment_method: effectivePaymentMethod,
            p_deposit_method:
              effectivePaymentMethod === 'deposit_50' ? state.checkout.depositMethod : '',
            p_deposit_proof_path:
              effectivePaymentMethod === 'deposit_50' ? uploadedProofPath : '',
          });

          state.checkout.isSubmitting = false;

          if (error || !data) {
            state.checkout.submitError =
              (error && error.message) || 'تعذر تسجيل الطلب حالياً، يرجى المحاولة مرة أخرى.';
            renderCheckoutPage();
            return;
          }

          const officialCode = data.order_code || 'AFN-1001';
          const officialTotal = Number(data.total_amount ?? summary.total);
          const officialGovName = data.governorate_name || gov.name;
          const officialDeliveryDays = data.delivery_days || summary.deliveryDays;
          const officialDeposit = Number(
            data.deposit_amount ?? (effectivePaymentMethod === 'deposit_50' ? summary.depositAmount : 0)
          );
          const officialRemaining = Number(
            data.remaining_amount ?? Math.max(0, officialTotal - officialDeposit)
          );

          PixelTracker.track('Purchase', {
            content_ids: activeItems.map((i) => i.productId),
            num_items: summary.itemCount,
            value: officialTotal,
            currency: 'EGP',
            order_id: officialCode,
          });

          state.checkout.receipt = {
            orderCode: officialCode,
            customerName: state.checkout.name.trim(),
            phone: validation.normalizedPhone,
            governorateName: officialGovName,
            address: state.checkout.address.trim(),
            items: activeItems.map((it) => ({ ...it })),
            paymentMethod: data.payment_method || effectivePaymentMethod,
            depositMethod: data.deposit_method || state.checkout.depositMethod,
            depositAmount: officialDeposit,
            remainingAmount: officialRemaining,
            total: officialTotal,
            deliveryDays: officialDeliveryDays,
          };

          resetDepositUploadState();
          state.checkout.paymentMethod = 'cod';

          if (state.checkout.directItem) {
            state.checkout.directItem = null;
          } else {
            state.cart = [];
            saveCartToStorage(state.cart);
          }
          updateCartBadge();
          navigateTo('checkout');
        } catch (err) {
          state.checkout.isSubmitting = false;
          state.checkout.submitError =
            err instanceof Error
              ? err.message
              : 'حدث خطأ في الاتصال بالخادم، يرجى إعادة المحاولة.';
          renderCheckoutPage();
        }
      }

      if (form.id === 'custom-order-form') {
        e.preventDefault();
        if (state.customOrder.isSubmitting) return;

        const w = Number(normalizeArabicDigits(state.customOrder.widthCm));
        const h = Number(normalizeArabicDigits(state.customOrder.heightCm));
        if (!Number.isFinite(w) || !Number.isFinite(h) || w < 20 || h < 20 || w > 500 || h > 500) {
          state.customOrder.error = 'اكتب أبعاد صحيحة بالسنتيمتر (من 20 سم حتى 500 سم)';
          renderCustomPage();
          return;
        }
        if (!validateEgyptianPhone(state.customOrder.phone)) {
          state.customOrder.error = 'اكتب رقم موبايل مصري صحيح عشان نبعتلك عرض السعر';
          renderCustomPage();
          return;
        }

        if (!supabaseClient) {
          state.customOrder.error = 'تعذر الاتصال بالخادم حالياً، يرجى المحاولة مرة أخرى.';
          renderCustomPage();
          return;
        }

        const normalizedPhone = normalizeEgyptianPhone(state.customOrder.phone);
        state.customOrder.error = '';
        state.customOrder.isSubmitting = true;
        renderCustomPage();

        try {
          let uploadedWallUrl = state.customOrder.uploadedWallPhotoUrl || '';
          if (!uploadedWallUrl && state.customOrder.wallPhotoBlob) {
            const fileName = `wall_${Date.now()}_${Math.random().toString(36).slice(2, 8)}.jpg`;
            const { error: uploadErr } = await supabaseClient.storage
              .from('wall-uploads')
              .upload(fileName, state.customOrder.wallPhotoBlob, {
                contentType: 'image/jpeg',
                upsert: false,
              });
            if (uploadErr) {
              throw new Error(
                'تعذر رفع صورة الحائط، جرّب إرسال الطلب بدون الصورة أو بصورة أصغر.'
              );
            }
            const { data: pubData } = supabaseClient.storage
              .from('wall-uploads')
              .getPublicUrl(fileName);
            uploadedWallUrl = pubData ? pubData.publicUrl : '';
            // Cache URL to avoid duplicate uploads on retry
            state.customOrder.uploadedWallPhotoUrl = uploadedWallUrl;
          }

          const { data, error } = await supabaseClient.rpc('submit_custom_request', {
            p_customer_phone: normalizedPhone,
            p_width_cm: Math.round(w),
            p_height_cm: Math.round(h),
            p_design_notes: state.customOrder.notes.trim(),
            p_wall_image_url: uploadedWallUrl,
          });

          state.customOrder.isSubmitting = false;

          if (error || !data) {
            state.customOrder.error =
              (error && error.message) || 'تعذر تسجيل طلب المقاس الخاص حالياً، أعد المحاولة.';
            renderCustomPage();
            return;
          }

          state.customOrder.phone = normalizedPhone;
          state.customOrder.submittedCode = data.request_code || 'CST-2001';
          state.customOrder.uploadedWallPhotoUrl = uploadedWallUrl || '';
          state.customOrder.wallPhotoDataUrl = '';
          state.customOrder.wallPhotoBlob = null;
          state.customOrder.wallPhotoName = '';
          state.customOrder.error = '';
          state.customOrder.submitted = true;

          PixelTracker.track('Lead', {
            content_name: `مقاس خاص ${Math.round(w)}×${Math.round(h)} سم`,
            content_category: 'custom_dimensions',
            currency: 'EGP',
            request_id: state.customOrder.submittedCode,
          });

          navigateTo('custom');
        } catch (err) {
          state.customOrder.isSubmitting = false;
          state.customOrder.error =
            err instanceof Error ? err.message : 'حدث خطأ أثناء إرسال الطلب.';
          renderCustomPage();
        }
      }

      if (form.id === 'track-order-form') {
        e.preventDefault();
        handleTrackLookup();
      }
    });
  }

  /* =========================================================
     4. BOOTSTRAP (SUPPORTS DEEP-LINK INITIAL ROUTE)
     ========================================================= */
  function initApp() {
    renderStandaloneTriptych();
    renderCatalog();
    renderReels();
    updateCartBadge();
    initEvents();

    const initialRoute = parseRouteFromHash(window.location.hash);
    if (initialRoute.view !== 'home') {
      navigateTo(initialRoute.view, { ...initialRoute, replaceHistory: true });
    } else {
      try {
        const initialHash = buildHashForRoute('home', { scrollTo: initialRoute.scrollTo });
        window.history.replaceState(
          { view: 'home', productId: state.selectedProductId, scrollTo: initialRoute.scrollTo },
          '',
          initialHash
        );
      } catch (err) {
        // Ignore
      }
      updateDocumentTitle('home');
    }

    hydrateFromSupabase();
  }

  initApp();
})();
