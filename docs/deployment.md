# النشر والاستعادة على GitHub Pages

يستضيف مستودع [NBRHCS/nbrhcs.github.io](https://github.com/NBRHCS/nbrhcs.github.io) موقع [معاذ الحارثي](https://nbrhcs.github.io/). يستخدم GitHub Actions لبناء dist ورفعه وحده، دون نطاق مخصص.

## تحديث المحتوى

1. أنشئ فرعًا من main، واتبع [دليل المحتوى](content-guide.md). أبقِ الوثائق الخاصة والبيانات الخام خارج المستودع. راجع الملفات المرحّلة قبل كل commit.
2. استخدم Node 22.24.0 وnpm ci. شغّل npm run check ثم npm run test:content ثم npm run build ثم npm run test:release. ثبّت متصفحات Playwright وشغّل npm run test:e2e ثم npm audit. راجع التحذيرات حتى لو نجح الفحص.
3. افتح طلب دمج، وتحقق من نجاح Validate على GitHub. بعد الدمج تأكد من نجاحه على main. رفع التغييرات وحده لا ينشر الموقع.
4. بعد اعتماد الإصدار والمخاطر، اختر Actions ثم Publish GitHub Pages ثم Run workflow على main. فعّل confirm_publish، وفعّل allow_indexing فقط عند الموافقة على الفهرسة. تحقق من صفحة Pages وشهادة HTTPS ومن كلتا اللغتين وملفات robots.txt وsitemap.xml.
5. الإعدادات العامة هي SITE_URL=https://nbrhcs.github.io وBASE_PATH=/، ويحددها configure-pages. الإعداد المحلي يمنع الفهرسة تلقائيًا. تظل صفحات الخطأ خارج الفهرس.

## الاستعادة

احتفظ بوسم v1.0.0. لاستعادة النسخة، أنشئ فرعًا جديدًا من main وأعد محتوى الملفات من الوسم عبر git restore --source=v1.0.0 --staged --worktree -- . داخل نسخة عمل نظيفة. راجع الفروق ثم سجّل التعديل وافتح طلب دمج. أعد الفحوص والنشر اليدوي بعد الاعتماد، دون إعادة كتابة تاريخ main.
