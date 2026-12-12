# Muath Alharthi · 1.0.0

موقع مهني ثابت بالإنجليزية والعربية. [الموقع الرسمي](https://nbrhcs.github.io/) · [الفحوص](https://github.com/NBRHCS/nbrhcs.github.io/actions). النشر يدوي عبر GitHub Pages، والفهرسة معطّلة افتراضيًا في المعاينات.

## التشغيل
استخدم Node.js 22.24.0 كما في .nvmrc، ثم npm ci وnpm run dev. استخدم npm run build ثم npm run preview لمعاينة البناء.

## التحقق
شغل npm run check ثم npm run test:content ثم npm run build ثم npm run test:release.
بعد تثبيت المتصفحات باستخدام npx playwright install شغّل npm run test:e2e. يحتاج خادم الاختبارات المحلي إلى منفذ متاح، ويمكن تغييره عبر TEST_PORT. لا تشغل اختبارات المحتوى بالتوازي مع البناء.
مع تشغيل preview، استخدم npm run capture وnpm run lighthouse. اضبط CHROME_CHANNEL على chrome لاستخدام Chrome المثبت. يمكن تحديد أصل المعاينة عبر PREVIEW_URL.

## التوثيق
- [المحتوى](docs/content-guide.md)
- [التشغيل والنشر](docs/deployment.md)
- [مراجعة ملفات المستودع](docs/repository-publication-review.md)
- [قائمة الاعتماد](docs/release-checklist.md)
