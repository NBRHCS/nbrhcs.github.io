# دليل تحديث المحتوى

كل التحديثات تبدأ من معلومات موثقة، ثم مراجعة اللغتين، ثم build والاختبارات. [final-review.md](final-review.md) هو قائمة النواقص الحالية الوحيدة.

## البيانات المهنية والتواصل

عدّل src/data/profile.ts: الاسم، الجامعة، التخصص، careerTarget، educationStatus، مجموعات skills، training، email، social. حقول النصوص باللغتين. المهارات تُعرض بلا نسب أو ادعاء احتراف. SQL وMySQL في Databases. لا تغيّر حالة الطالب إلى خريج إلا بعد التأكيد.

أضف إلى social فقط label وHTTPS URL تمت مراجعتهما. إزالة البريد وجميع الروابط تخفي Contact من التنقل وتوليد المسارات، وتخفي قسم Homepage تلقائيًا. لا يوجد نموذج أو إرسال رسائل من الموقع. التحقق من الروابط يتم للقراءة فقط. لا تضع رقم هاتف أو معرفًا خاصًا.

## المشاريع

أنشئ src/content/projects/<folder>/en.mdx وar.mdx، باستخدام docs/project-template.mdx.example. يبدأ السجل status: draft؛ لا يظهر في Homepage أو Projects أو sitemap ولا يُنشأ مسار تفاصيل له. للنشر داخل البناء: أكمل اللغتين، ضع status: published، وpublishedAt كتاريخ نشر دراسة الحالة (ليس تاريخ التخرج).

الحقول: slug، title، summary، locale، translationKey، status، category، tools. استخدم translationKey مشتركًا؛ يمكن أن تتطابق slugs عبر اللغتين أو تختلف. معرف التحميل مبني على مسار الملف حتى لا تتصادم ترجمتان بنفس slug. التكرار داخل اللغة أو غياب الترجمة المنشورة يفشل البناء.

اختياري: featured، keyFindings، coverImage وصفي محلي مع coverAlt، repository/liveDemo بروابط HTTPS. لا تملأ حقولًا اختيارية بروابط # أو example.org. تُستخدم أحدث دراسة إذا لم توجد featured. عناوين MDX من المستوى الثاني تبني جدول المحتويات؛ ابدأ محتوى الدراسة بـ H2 لأن عنوان الصفحة H1 جاهز.

انسب نتائج الفريق للفريق، واذكر مصدر القياس وحدوده ومساهمتك الحقيقية. DataRefiner مثال فعلي موثق، وليس قالبًا يستبدل بيانات الآخرين. لا تضف Cyclistic قبل اكتماله. MDX قادر على تنفيذ JavaScript أثناء البناء؛ لا تدمج ملفات مجهولة المصدر.

## الشهادات

أنشئ src/content/certifications/<slug>/certificate.json وصورة محلية بجانبه. النموذج في docs/certificate-template.json.example. حقول name/issuer/imageAlt ثنائية اللغة؛ type أحد professional-certificate أو course-completion؛ issuedAt تاريخ حقيقي؛ verificationUrl رابط HTTPS؛ image مسار نسبي؛ relatedSkills اختيارية.

ابدأ verified:false وstatus:draft. بعد فحص الوثيقة والاسم والتاريخ والرابط ضع verified:true وstatus:published. العلم يسجل مراجعة الدليل، وليس خدمة تحقق تشفيري. يفشل البناء عند محاولة نشر شهادة غير متحقق منها. تظهر أحدث ثلاث في Homepage، وكل الشهادات في About وResume. إذا لم توجد شهادات منشورة يختفي القسم بالكامل.

استعمل صورًا raster واضحة بلا بيانات حساسة أو تعليمات تنفيذية؛ Astro ينتج أحجامًا محسنة وsrcset. حافظ على محتوى الوثيقة دون إعادة رسم أو تبديل الاسم أو التاريخ.

## السيرة الذاتية

ضع ملفات PDF النهائية المعتمدة في public/resume/muath-alharthi-en.pdf وmuath-alharthi-ar.pdf. عيّن profile.resume.en وprofile.resume.ar إلى المسار النسبي الموافق (بدون public/). null يخفي التنزيل للغة المعنية. ملف محدد لكنه غير موجود أو مسار غير آمن يفشل البناء، فلا ينشر زر معطّل. صفحة HTML تظل تعرض المعلومات المهنية المتوفرة حتى دون PDF.

لا تنسخ Word أو وثائق خاصة إلى public. راجع الهاتف والعنوان والرقم الجامعي وmetadata للـPDF قبل اعتماده.

## التحقق بعد التحديث

نفّذ npm run check، ثم npm run test:content وحده، ثم npm run build، ثم npm run test:release، ثم npm run test:e2e. راجع الصور باللغتين والثيمين. test:release يتحقق من الملفات والروابط المحلية وغياب أدوات التطوير وبيانات الاختبار، ولا يغني عن فحص صدق المحتوى والروابط الخارجية.

تجديد صور Open Graph: شغّل preview ثم node tests/make-social.mjs، ثم أعد build. تجديد المعاينات: npm run capture. لا يوجد مسار ويب لتوليد الصور أو لمراجعة الهوية في الإنتاج.

### عناوين المشاريع
يجب تطابق ترتيب وعدد عناوين H2 في الترجمتين. يعتمد ربط الأقسام على ترتيبها، ويفشل البناء عند اختلاف العدد. راجع تطابق المعنى يدويًا.
