/**
 * إعدادات متجر DUO-X
 * عدّل رقم الواتساب هنا فقط بصيغة دولية بدون + أو مسافات (مثال لمصر: 201012345678)
 */
const DUOX_CONFIG = {
  brandName: "DUO-X",
  tagline: "ستايل عصري يومي بلمسة مينيمال",
  currency: "ج.م",
  // رقم الواتساب الخاص بمتجر DUO-X (بصيغة دولية بدون + أو مسافات)
  whatsappNumber: "201103173233",
  whatsappDisplay: "011 0317 3233",
  workingHours: "يومياً من 11 صباحاً حتى 11 مساءً",
  freeShippingThreshold: 2000,
  social: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
  },
  shippingRates: [
    { id: "cairo", label: "القاهرة والجيزة", fee: 60 },
    { id: "alex", label: "الإسكندرية", fee: 70 },
    { id: "delta", label: "الدلتا ومدن القناة", fee: 80 },
    { id: "upper", label: "الصعيد والبحر الأحمر", fee: 95 },
  ],
};

const CATEGORIES = [
  { id: "all", label: "الكل" },
  { id: "hoodies", label: "هوديز وسويت شيرت" },
  { id: "tees", label: "تيشرتات أوفر سايز" },
  { id: "jackets", label: "جاكيتات" },
  { id: "pants", label: "بنطلونات" },
  { id: "sets", label: "أطقم DUO" },
];

const PRODUCTS = [
  {
    id: "dx-hoodie-washed-charcoal",
    name: "هودي أوفر سايز Heavyweight",
    subtitle: "قطن ميلتون 420 جرام • مغسول بلمسة Vintage",
    category: "hoodies",
    badge: "الأكثر مبيعاً",
    price: 890,
    oldPrice: 1100,
    fit: "أوفر سايز مريح (Drop Shoulder)",
    fabric: "قطن مصري 100% ميلتون ثقيل 420 GSM",
    care: "غسيل بارد على الوجه الداخلي بدون مبيض",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "هودي يومي ثقيل بقصّة عصرية مريحة وملمس ناعم من الداخل، مصمم ليحافظ على شكله ولونه بعد كل غسلة. مناسب للجنسين (Unisex) وسهل التنسيق مع أي ستايل.",
    colors: [
      { name: "فحمي مغسول", hex: "#38393C", image: "assets/hoodie-charcoal.jpg" },
      { name: "زيتوني مطفي", hex: "#5C6850", image: "assets/hoodie-olive.jpg" },
      { name: "إسبريسو بني", hex: "#6B5043", image: "assets/hoodie-espresso.jpg" },
      { name: "سليت أزرق", hex: "#445266", image: "assets/hoodie-slate.jpg" },
    ],
  },
  {
    id: "dx-crewneck-sand",
    name: "سويت شيرت Essential Crew",
    subtitle: "قطن مبطّن ناعم • أساور وياقة محبوكة",
    category: "hoodies",
    badge: "جديد",
    price: 760,
    oldPrice: null,
    fit: "Boxy Relaxed Fit",
    fabric: "قطن ممشّط 380 GSM ناعم الملمس",
    care: "غسيل لطيف بدرجة حرارة 30°",
    sizes: ["S", "M", "L", "XL"],
    description:
      "قطعة أساسية نظيفة بدون طبعات زائدة، تجمع بين البساطة والفخامة في القَصّة واللون الرملي الدافئ. مثالي للخروجات اليومية والجامعة والعمل الكاجوال.",
    colors: [
      { name: "رملي بيج", hex: "#CFC2AF", image: "assets/crewneck-sand.jpg" },
    ],
  },
  {
    id: "dx-tee-ivory",
    name: "تيشرت بوكسي Ivory Heavy",
    subtitle: "قطن سنجل جيرسي ثقيل • ياقة عريضة ثابتة",
    category: "tees",
    badge: "الأكثر مبيعاً",
    price: 440,
    oldPrice: 520,
    fit: "Boxy Oversized Fit",
    fabric: "قطن طبيعي 100% وزن 260 GSM",
    care: "يُغسل مع الألوان المشابهة ويكوى على البخار",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "تيشرت أوفر سايز بخامة ثقيلة غير شفافة وسقوط أنيق على الكتف، مع ياقة مضلّعة متينة لا ترتخي مع الاستخدام المتكرر.",
    colors: [
      { name: "أوف وايت عاجي", hex: "#EAE4D8", image: "assets/tee-ivory.jpg" },
    ],
  },
  {
    id: "dx-jacket-stone",
    name: "جاكيت كروب Canvas Zip",
    subtitle: "قماش كانفاس متين • سحاب معدني مخفي",
    category: "jackets",
    badge: "إصدار محدود",
    price: 1390,
    oldPrice: 1650,
    fit: "Cropped Structured Fit",
    fabric: "قطن كانفاس ثقيل مبطن بطبقة داخلية خفيفة",
    care: "تنظيف جاف أو غسيل يدوي بارد",
    sizes: ["S", "M", "L", "XL"],
    description:
      "جاكيت بتصميم معماري عصري ولون حجري دافئ يناسب تنسيقات الخريف والشتاء الخفيف. يتميز بقصّة قصيرة متوازنة مع البنطلونات الواسعة.",
    colors: [
      { name: "حجري بيج", hex: "#B9B0A4", image: "assets/jacket-stone.jpg" },
    ],
  },
  {
    id: "dx-pants-charcoal",
    name: "بنطلون واسع Washed Fleece",
    subtitle: "قصّة Wide-Leg مريحة • خصر مرن برباط داخلي",
    category: "pants",
    badge: null,
    price: 690,
    oldPrice: null,
    fit: "Wide-Leg Relaxed",
    fabric: "قطن فليس مغسول 360 GSM مع جيوب عميقة",
    care: "غسيل بارد منفصل أول مرة",
    sizes: ["S", "M", "L", "XL"],
    description:
      "بنطلون يومي واسع بخامة ثقيلة ناعمة وتأثير مغسول عصري، يمنحك حرية حركة كاملة وإطلالة متكاملة مع الهودي أو التيشرت الأوفر سايز.",
    colors: [
      { name: "فحمي مغسول", hex: "#434447", image: "assets/pants-charcoal.jpg" },
      { name: "حجري فاتح", hex: "#C2B9AD", image: "assets/pants-stone.jpg" },
    ],
  },
  {
    id: "dx-hoodie-olive",
    name: "هودي أوفر سايز Sage Olive",
    subtitle: "درجة زيتوني مميزة • جيب أمامي واسع",
    category: "hoodies",
    badge: "جديد",
    price: 890,
    oldPrice: null,
    fit: "أوفر سايز مريح (Drop Shoulder)",
    fabric: "قطن مصري 100% ميلتون ثقيل 420 GSM",
    care: "غسيل بارد على الوجه الداخلي",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "نفس القصّة المحبوبة لهودي DUO-X المميز لكن بلون زيتوني هادئ سهل التنسيق مع الدنيم والأبيض والفحمي.",
    colors: [
      { name: "زيتوني مطفي", hex: "#5C6850", image: "assets/hoodie-olive.jpg" },
      { name: "فحمي مغسول", hex: "#38393C", image: "assets/hoodie-charcoal.jpg" },
      { name: "إسبريسو بني", hex: "#6B5043", image: "assets/hoodie-espresso.jpg" },
    ],
  },
  {
    id: "dx-pants-stone",
    name: "بنطلون مستقيم Stone Twill",
    subtitle: "قطن تويل متين • قصّة مستقيمة أنيقة",
    category: "pants",
    badge: null,
    price: 780,
    oldPrice: 920,
    fit: "Straight Relaxed Fit",
    fabric: "قطن تويل 98% مع 2% إيلاستين للمرونة",
    care: "غسيل بدرجة 30° وكي متوسط",
    sizes: ["S", "M", "L", "XL"],
    description:
      "بنطلون بلون حجري طبيعي يناسب الإطلالة الكاجوال والشبه رسمية، بخامة مريحة متماسكة تمنحك مظهر مرتب طوال اليوم.",
    colors: [
      { name: "حجري فاتح", hex: "#C2B9AD", image: "assets/pants-stone.jpg" },
      { name: "فحمي مغسول", hex: "#434447", image: "assets/pants-charcoal.jpg" },
    ],
  },
  {
    id: "dx-duo-set-signature",
    name: "طقم DUO-X الكامل (قطعتين)",
    subtitle: "تنسيق كامل بخصم خاص • هودي + بنطلون أو جاكيت",
    category: "sets",
    badge: "وفّر 250 ج.م",
    price: 1380,
    oldPrice: 1630,
    fit: "Unisex Coordinated Fit",
    fabric: "خامات قطن ميلتون وكانفاس مختارة بعناية",
    care: "غسيل بارد على الوجه الداخلي",
    sizes: ["S", "M", "L", "XL"],
    description:
      "أشهر طقم متناسق من DUO-X — اختار لونك المفضل واستلم القطعتين معاً بسعر خاص مع ميزة الشحن المجاني عند إضافة أي قطعة إضافية. اكتب تفاصيل المقاسات المختلفة للقطعتين في ملاحظات الطلب عبر واتساب.",
    colors: [
      { name: "طقم فحمي كامل", hex: "#3B3C3F", image: "assets/look-charcoal.jpg" },
      { name: "طقم حجري كامل", hex: "#B9B0A4", image: "assets/jacket-stone.jpg" },
    ],
  },
];
