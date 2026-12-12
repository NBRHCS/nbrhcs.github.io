# التشغيل والنشر المستقبلي — GitHub Pages

**لم يُرفع المشروع ولم يُنشر.** لا remote مضاف. هذه إعدادات جاهزة للمراجعة؛ التنفيذ العام يحتاج إذن المستخدم.

## الإعداد المحلي

npm ci ثم npm run dev، أو npm run build ثم npm run preview. Node 22.24.0 هو الإصدار المختبر. اضبط ASTRO_TELEMETRY_DISABLED=1 عند التشغيل. للإيقاف Ctrl+C؛ يمكن استخدام npm exec astro preview stop لخادم preview تابع لهذا المشروع.

config/site.mjs يقرأ متغيرات shell أثناء البناء:

| المتغير | الافتراضي | النشر المستقبلي |
| --- | --- | --- |
| SITE_URL | http://localhost:4321 | أصل HTTPS فقط مثل https://owner.github.io، بلا مسار |
| BASE_PATH | / | /repo/ لمستودع مشروع، أو / لموقع مستخدم/دومين مستقل |
| ALLOW_INDEXING | false | true فقط بعد اعتماد النشر والفهرسة |

.env.example توثيق للقيم، وليس ملف أسرار ولا إعداد نشر يُطبق تلقائيًا. استخدم متغيرات البيئة أو workflow. لا يحتوي الموقع مفاتيح API.

عند الإعداد الافتراضي: meta robots=noindex,nofollow وrobots Disallow:/؛ الـ404 يبقى noindex حتى في النشر. ALLOW_INDEXING=true يتطلب أصل HTTPS غير محلي؛ الفهرسة تظل ممنوعة في dev. canonical/hreflang/OG/sitemap تُبنى من الأصل والمسار وتستبعد صفحات الخطأ والمسودات والمراجعة.

## بعد الموافقة الصريحة على النشر فقط

1. راجع final-review.md وnpm audit، واعتمد المحتوى والبيانات العامة. لا ترفع private أو work أو مستندات المصدر.
2. اختر أو أنشئ المستودع وراجع ما سيُرفع؛ لا تفترض أن .gitignore يكفي لمراجعة تاريخ Git.
3. بعد الرفع المأذون: Settings → Pages → Source: GitHub Actions. اضبط البيئة github-pages وحماية فرع main والمراجعين إن كانت الخطة تدعم ذلك.
4. CI في ci.yml يتحقق من الأنواع والمحتوى والبناء والروابط والمتصفحات الثلاثة وaudit بمستوى high. التحذيرات المتوسطة الحالية ما زالت ظاهرة ولا تُعد محلولة بسبب مرور CI.
5. شغّل يدويًا Publish GitHub Pages (manual only) على main، مع confirm_publish=true. لا يعمل عند push. allow_indexing=false افتراضيًا؛ فعّله فقط لنسخة عامة معتمدة.
6. configure-pages يزود أصل النطاق وbase_path؛ workflow يعيد البناء بعد الاختبارات بتلك القيم، ويرفع dist فقط. deploy وحده يملك pages:write وid-token:write؛ البناء يملك pages:read وcontents:read، وCI يملك contents:read.
7. افحص بعد النشر HTTPS، canonical، الصور والخطوط، /ar/، تبديل اللغة، مسار مشروع متداخل، 404، robots وsitemap. تحقق من المعاينات الاجتماعية على النطاق الحقيقي.

## الدومين والقيود

لا يوجد CNAME أو دومين مفترض. اضبط الدومين وDNS وEnforce HTTPS في GitHub عند اختياره؛ أعد التحقق من origin وbase. بالنسبة لموقع /repo/، robots.txt الموجود داخله ليس robots الخاص بجذر النطاق؛ راجع ملف الجذر أو استخدم دومين مستقل. meta robots يبقى وسيلة منع الفهرسة لكل صفحة، لكنه ليس مصادقة أو حماية محتوى سري.

استضافة Pages ثابتة ولا توفر backend أو نموذج مراسلة أو سياسات HTTP headers مخصصة من ملف _headers. لا يُدّعى تفعيل CSP/HSTS مخصصين. صفحة 404 العامة إنجليزية وبها رابط عربي؛ الصفحة العربية المباشرة /ar/404/ متوفرة. بعد أي تحديث شغّل الفحوص قبل workflow اليدوي. للرجوع، أعد بناء commit سابق معتمد وشغّل workflow بعد مراجعة التغيير؛ لا تحتاج تغيير الهوية.

قورنت الإعدادات مع [دليل Astro الرسمي](https://docs.astro.build/en/guides/deploy/github/) و[GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). ملفات Actions جرى تحليل YAML لها محليًا؛ لم تُشغّل على GitHub.
