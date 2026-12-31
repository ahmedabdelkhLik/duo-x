# متجر DUO-X للملابس

موقع تسويق وعرض ملابس عصري باللغة العربية (RTL)، مع سلة طلب وتفاصيل أوردر كاملة تُرسل مباشرة إلى واتساب بضغطة واحدة.

## تعديل رقم الواتساب والمنتجات
افتح ملف `config.js` وعدّل القيم التالية فقط:

```js
const DUOX_CONFIG = {
  whatsappNumber: "201012345678", // بدون + أو مسافات
  whatsappDisplay: "010 1234 5678",
  freeShippingThreshold: 2000,
  // ...
};
```

كما يمكنك تعديل الأسعار أو إضافة/حذف منتجات ومصاريف الشحن من نفس الملف `config.js` مباشرة.

## النشر على استضافة مجانية
هذا الموقع ثابت (Static HTML/CSS/JS) ولا يحتاج إلى أي سيرفر أو قاعدة بيانات، ويمكن رفعه مجاناً في ثوانٍ على:
- **GitHub Pages** (`https://<username>.github.io/duo-x/`)
- **Netlify Drop** (اسحب مجلد `duo-x` مباشرة على https://app.netlify.com/drop)
- **Vercel / Cloudflare Pages**
