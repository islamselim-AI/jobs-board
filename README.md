# بورد الوظائف والمحاضرات

**لوحة وظائف ومحاضرات محمية بكلمة سر: صفحات المحاضر والعمل الحر، والعلامات والترتيب بيتحفظوا في Firestore.**

Password-protected job and lecture boards: a lecturer page and a freelance page, with marks and ordering stored in Firestore.

## الرابط الحي / Live site

https://islamselim-ai.github.io/jobs-board/

## شكل المجلدات / Folder structure

```
├── css/
│   ├── fonts.css
│   ├── jobs.css
│   └── styles.css
├── fonts/
│   ├── Cairo-400-arabic.woff2
│   ├── Cairo-400-latin-ext.woff2
│   ├── Cairo-400-latin.woff2
│   ├── Cairo-600-arabic.woff2
│   ├── Cairo-600-latin-ext.woff2
│   ├── Cairo-600-latin.woff2
│   ├── Cairo-700-arabic.woff2
│   ├── Cairo-700-latin-ext.woff2
│   ├── Cairo-700-latin.woff2
│   ├── Cairo-800-arabic.woff2
│   ├── Cairo-800-latin-ext.woff2
│   ├── Cairo-800-latin.woff2
│   ├── PlusJakartaSans-400-cyrillic-ext.woff2
│   ├── PlusJakartaSans-400-latin-ext.woff2
│   ├── PlusJakartaSans-400-latin.woff2
│   ├── PlusJakartaSans-400-vietnamese.woff2
│   ├── PlusJakartaSans-500-cyrillic-ext.woff2
│   ├── PlusJakartaSans-500-latin-ext.woff2
│   ├── PlusJakartaSans-500-latin.woff2
│   ├── PlusJakartaSans-500-vietnamese.woff2
│   ├── PlusJakartaSans-600-cyrillic-ext.woff2
│   ├── PlusJakartaSans-600-latin-ext.woff2
│   ├── PlusJakartaSans-600-latin.woff2
│   ├── PlusJakartaSans-600-vietnamese.woff2
│   ├── PlusJakartaSans-700-cyrillic-ext.woff2
│   ├── PlusJakartaSans-700-latin-ext.woff2
│   ├── PlusJakartaSans-700-latin.woff2
│   ├── PlusJakartaSans-700-vietnamese.woff2
│   ├── PlusJakartaSans-800-cyrillic-ext.woff2
│   ├── PlusJakartaSans-800-latin-ext.woff2
│   ├── PlusJakartaSans-800-latin.woff2
│   └── PlusJakartaSans-800-vietnamese.woff2
├── html/
│   ├── freelance/
│   │   ├── admin.html
│   │   └── index.html
│   ├── lecturer/
│   │   └── index.html
│   ├── admin (2).html
│   ├── admin.html
│   └── index (2).html
├── js/
│   ├── freelance/
│   │   ├── freelance/
│   │   ├── app.js
│   │   ├── content.js
│   │   ├── site-config.js
│   │   └── upwork-data.js
│   ├── app-bundle.js
│   ├── crypto.js
│   ├── lock.js
│   ├── site-config.js
│   └── store.js
└── index.html
```

## قاعدة إضافة أي ملف جديد / Where a new file goes

| النوع / Type | المكان / Folder |
|---|---|
| الصفحة الرئيسية / Main page | `index.html` في جذر المستودع — لازم يفضل في الجذر عشان GitHub Pages يفتحه |
| صفحات HTML تانية / Other HTML pages | `html/` |
| ملفات التنسيق / Stylesheets | `css/` |
| ملفات JavaScript | `js/` (مكتبات خارجية في `js/vendor/`) |
| صور / Images | `images/` |
| فيديو / Videos | `videos/` |
| ملفات PDF ومستندات / Documents | `docs/` |
| خطوط / Fonts | `fonts/` |

> كل ملف جديد لازم يتحط في مجلده، وكل رابط في الصفحات يشاور على المسار الجديد.

> Every new file goes in its folder, and every reference in the pages must point at the new path.


## ملاحظات / Notes

الصفحات الخاصة في `html/` — `html/freelance/` و`html/lecturer/`. ملفات `content.dev.js` مذكورة في `js/lock.js` ومالهاش وجود في المستودع (قديمة/تجريبية) ومش بتتحمّل في الإنتاج.
