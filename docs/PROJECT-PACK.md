# OptiCore 3D — مستكشف الألياف والكابلات الضوئية
## الحزمة الكاملة: الوصف + BRD + PRD + مواصفات الـ3D + حزمة التنفيذ في Antigravity

| البند | القيمة |
|---|---|
| الإصدار | 1.0 (مسودة قابلة للتنفيذ) |
| التاريخ | 5 ديسمبر 2026 |
| القسم | الاتصالات، مدرسة WE للتكنولوجيا التطبيقية (يُستكمل اسم المدرس واسم المادة) |
| الفريق | مي: مالكة المحتوى العلمي والعرض والتسليم. يوسف: مرشد تقني (Technical Mentor) |
| المدة | 7 أيام عمل |
| النوع | موقع ويب تعليمي تفاعلي ثلاثي الأبعاد (Interactive 3D Web App) |
| اللغات | عربي (RTL: من اليمين لليسار) + English |

**كيف تستخدم هذا الملف:** الأقسام 1 إلى 3 للمدرس والتقرير. القسم 4 هو المواصفة الفنية للمجسم. القسم 5 هو ما تضعه داخل Antigravity (ملفات القواعد والبرومبتات). القسم 6 فيه المراجع وجدول التحقق من المعلومات. الأجزاء الموجهة للـAI Agent مكتوبة بالإنجليزية عمدًا لأن الدقة في التعليمات التقنية أهم، وتحتها شرح بالعربية.

---

## 0. الملخص التنفيذي

OptiCore 3D موقع تعليمي يفتح فيه الطالب كابلًا ضوئيًا (Optical Fiber Cable، كابل الألياف الضوئية) على الشاشة، يدوّره بإصبعه، يفصل طبقاته، ويرى كيف تسير الإشارة الضوئية داخل الليفة. يربط المشروع بين ما رأته مي في زيارة مصنع Hengtong Egypt يوم 26 نوفمبر 2026 وبين الحسابات الهندسية الحقيقية (فقد الإشارة، ميزانية القدرة، ألوان الألياف). الهدف أن يتحول تقرير الزيارة من ورق إلى تجربة يفهمها أي زميل في دقائق.

---

## 1. وصف المشروع (Project Description)

### 1.1 المشكلة
- الألياف الضوئية أساس الإنترنت، لكنها غير مرئية: الطبقات صغيرة (الليفة بسُمك الشعرة تقريبًا)، والكتب تشرحها برسومات ثابتة.
- الطالب يحفظ أسماء الطبقات (Core, Cladding, Coating, Buffer tube...) دون أن يتخيل ترتيبها ولا وظيفتها.
- المدارس لا تملك دائمًا عينات كابلات أو أدوات قياس، وزيارات المصانع نادرة.

### 1.2 الحل
تطبيق ويب يعمل على الموبايل والكمبيوتر دون تثبيت، يقدم:
1. **مجسم ثلاثي الأبعاد** لليفة الواحدة وللكابل الكامل مع تفكيك الطبقات (Exploded View: عرض مفكوك).
2. **محاكاة انتشار الضوء** داخل الليفة وإظهار متى يُحبس الضوء ومتى يتسرب (قانون سنيل Snell's Law والانعكاس الكلي الداخلي Total Internal Reflection).
3. **حاسبة فقد الإشارة وميزانية القدرة** (Optical Power Budget: ميزانية القدرة الضوئية) لشبكة FTTH (ألياف حتى المنزل).
4. **مُعرّف ألوان الألياف** حسب معيار TIA-598: اختر رقم الليفة فيظهر لون الأنبوبة ولون الليفة.
5. **معرض عائلات الكابلات** (Duct, Underground, Aerial, ADSS, ABF micro, FTTH drop) ومخطط خطوات التصنيع من تقرير الزيارة.
6. **اختبار قصير** (Quiz) لقياس الفهم.

### 1.3 ما الذي يميزه
- مبني على زيارة حقيقية وتقرير أصلي، وليس معلومات منقولة.
- يحتوي حسابات صحيحة يمكن للطالبة شرحها ومراجعتها، وليس مجرد مجسم جميل.
- يعمل على الهواتف المتوسطة وبدون إنترنت قوي بعد التحميل الأول.

### 1.4 خارج النطاق (Out of Scope) في الإصدار الأول
حسابات شبكات WDM وDWDM، محاكاة الأعطال بجهاز OTDR، حسابات الانتشار اللوني (Dispersion)، حسابات تشغيل حقيقية لشركات الاتصالات، حسابات المستخدمين وتسجيل الدخول.

---

## 2. وثيقة متطلبات العمل (BRD: Business Requirements Document)

### 2.1 سياق العمل
مشروع تعليمي لمادة في قسم الاتصالات في السنة الدراسية 3/1. "العميل" هو المدرس والمدرسة، و"المستفيدون" زملاء القسم. لا إيراد مالي؛ القيمة المقصودة تعليمية وتقييمية وسمعة مهنية (Portfolio: ملف أعمال) للطالبة.

### 2.2 الأهداف (SMART)
| رقم | الهدف | قياس النجاح |
|---|---|---|
| BO-1 | تسليم موقع يعمل ويُعرض في المدرسة خلال 7 أيام | رابط منشور + عرض حي دون أعطال |
| BO-2 | تعليم زملاء القسم بنية الكابل الضوئي | 80% أو أكثر من درجة الاختبار القصير بعد التجربة (عينة 10 زملاء أو أكثر) |
| BO-3 | إظهار فهم الطالبة العميق للمحتوى | تجيب عن 8 من 10 أسئلة "دفاع المشروع" (القسم 7.3) دون مساعدة |
| BO-4 | بناء ملف أعمال قابل للإضافة على LinkedIn وCV | صفحة مشروع + رابط + لقطات شاشة + مستودع Repo منظم |
| BO-5 | تكلفة صفرية | استضافة مجانية وأدوات مفتوحة المصدر |

### 2.3 أصحاب المصلحة (Stakeholders)
| الجهة | الدور | الاهتمام |
|---|---|---|
| مي | مالكة المنتج (Product Owner) ومؤلفة المحتوى | أن يكون المشروع لها وتفهم كل جزء |
| المدرس / لجنة التقييم | العميل | محتوى علمي صحيح + ابتكار + تنفيذ فعلي |
| زملاء القسم | المستخدمون | سهولة وسرعة الفهم |
| يوسف | مرشد تقني | توجيه البنية وجودة الكود دون كتابة العمل بدلها |
| المدرسة | الجهة المستضيفة | خلو المحتوى من مخالفات وملكية فكرية |

### 2.4 متطلبات العمل (Business Requirements)
- **BR-01:** يجب أن تكون الطالبة مؤلفة المحتوى العلمي (النصوص والأرقام والشرح) ومراجعة مصادره، ويقتصر دور الأدوات الذكية على الكود والتنسيق.
- **BR-02:** يجب أن يعتمد المحتوى على تقرير زيارة Hengtong ومعايير موثقة (ITU-T وTIA)، وأن تُذكر المراجع داخل الموقع.
- **BR-03:** يجب أن يعمل على الهاتف أولًا (Mobile-first) لأن أغلب الزملاء سيفتحونه بهواتفهم.
- **BR-04:** يجب أن يتوفر بالعربية والإنجليزية لأن المنهج يُدرَّس بالإنجليزية والعرض بالعربية.
- **BR-05:** يجب عدم جمع بيانات شخصية من الزوار.
- **BR-06:** يجب أن يكون هناك بديل غير ثلاثي الأبعاد (صور/مخططات) لو لم يدعم الجهاز الرسوم المتقدمة.
- **BR-07:** يجب إتاحة العرض دون إنترنت قوي (ملفات خفيفة + تخزين مؤقت Cache).

### 2.5 الافتراضات والقيود
- **افتراضات:** تتوفر لدى الفريق حواسيب تشغّل Antigravity؛ لدى الطالبة تقرير الزيارة وصور شخصية من المصنع (إن سُمح بنشرها).
- **قيود:** سبعة أيام، ميزانية صفر، طالبة واحدة ومرشد واحد، لا أجهزة قياس حقيقية، وقت دراسة محدود بسبب الامتحانات.
- **اعتماديات:** تأكيد المدرس لشكل التسليم المطلوب (رابط، فيديو، ملف، عرض شفهي)؛ إذن نشر أي صور من المصنع؛ حدود الاستخدام المجاني لأدوات الذكاء الاصطناعي.

### 2.6 المخاطر وخطط المعالجة
| الخطر | الاحتمال | الأثر | المعالجة |
|---|---|---|---|
| ضيق الوقت بسبب الامتحانات | عالٍ | عالٍ | تحديد MVP صارم (القسم 3.4) وعدم إضافة ميزات قبل اكتمال الأساس |
| معلومة علمية خاطئة | متوسط | عالٍ | جدول تحقق (القسم 6.2) ومراجعة المدرس قبل التسليم |
| لا تفهم الطالبة الكود وقت الأسئلة | متوسط | عالٍ جدًا | جلسة شرح يومية 20 دقيقة + مستند "كيف يعمل" + اختبار شفهي تجريبي |
| بطء على هواتف ضعيفة | متوسط | متوسط | مستويات جودة (Quality Tiers) + وضع خفيف + حدود أداء (القسم 4.8) |
| حد الاستخدام المجاني في Antigravity | متوسط | متوسط | تقسيم المهام وتحديد نموذج مناسب لكل مهمة (القسم 5.5) |
| إشكال حقوق صور/نماذج | منخفض | متوسط | استخدام مجسمات برمجية (Procedural) وأصول بترخيص حر فقط |
| تعطل الاستضافة يوم العرض | منخفض | عالٍ | نسخة مضغوطة ZIP تعمل محليًا + فيديو تسجيل شاشة احتياطي |

### 2.7 الجدول الزمني والمعالم
| اليوم | المعلم |
|---|---|
| 1 | اعتماد النطاق + إعداد المشروع + مسودة المحتوى |
| 2 | مجسم الليفة والكابل (نسخة أولى) |
| 3 | التفاعل واختيار الطبقات + شرح كل طبقة |
| 4 | محاكاة الضوء + الحاسبة |
| 5 | مُعرّف الألوان + معرض الكابلات + الاختبار |
| 6 | الصقل: أداء، إتاحة (Accessibility)، لغتان، نشر |
| 7 | بروفة العرض + نسخة احتياطية + التسليم |

### 2.8 الاعتماد
المدرس (اعتماد النطاق والتسليم): ____ التاريخ: ____ | الطالبة: ____ | المرشد التقني: ____

---

## 3. وثيقة متطلبات المنتج (PRD: Product Requirements Document)

### 3.1 الشخصيات (Personas)
**سلمى، 17 سنة، طالبة قسم اتصالات.** تفتح الموقع من هاتف أندرويد متوسط في الفسحة. تريد أن تفهم لماذا تُغلَّف الليفة بثلاث طبقات. تملّ من النصوص الطويلة. نجاحها: تعرف الطبقات في أقل من 3 دقائق.

**أستاذ محمود، مدرس.** يشغّل الموقع على جهاز عرض (Projector). يريد أن يرى معلومات صحيحة، ومراجع، وأن الطالبة تفهم ما قدمته. نجاحه: يسأل 3 أسئلة فيجيب عنها الموقع والطالبة معًا.

**كريم، 16 سنة، مبتدئ.** لا يعرف مصطلحات إنجليزية. يحتاج الشرح بالعربية مع المصطلح الإنجليزي بجواره. نجاحه: يحل الاختبار بنجاح.

### 3.2 رحلة المستخدم الأساسية (Core Journey)
1. يفتح الرابط فيرى الكابل ثلاثي الأبعاد يدور ببطء (لحظة "واو" في أول ثانيتين).
2. يسحب بإصبعه فيدوّره، ويضغط على طبقة فتُضاء ويظهر شرحها.
3. يحرّك شريط "فك الطبقات" فتنفصل الطبقات.
4. ينتقل إلى "الليفة" ويشغّل الضوء ويغيّر زاوية الدخول فيرى متى يتسرب الضوء.
5. يجرّب الحاسبة بطول وعدد وصلات.
6. يحل الاختبار ويرى نتيجته.

### 3.3 قصص المستخدم (User Stories) والأولويات (MoSCoW)
| رقم | القصة | الأولوية |
|---|---|---|
| US-01 | كمستخدم أريد تدوير الكابل وتكبيره بالإصبع أو الماوس لأفهم بنيته | Must |
| US-02 | أريد الضغط على أي طبقة لأرى اسمها ووظيفتها ومواصفاتها | Must |
| US-03 | أريد فك الطبقات تدريجيًا بشريط تمرير | Must |
| US-04 | أريد التبديل بين "ليفة واحدة" و"كابل كامل" | Must |
| US-05 | أريد رؤية الضوء وهو ينتشر داخل القلب | Must |
| US-06 | أريد تغيير زاوية دخول الضوء لأرى متى يحدث الانعكاس الكلي | Should |
| US-07 | أريد حاسبة فقد الإشارة وميزانية القدرة | Should |
| US-08 | أريد معرفة لون أي ليفة وأنبوبتها حسب TIA-598 | Should |
| US-09 | أريد معرض عائلات الكابلات مع فروقها | Should |
| US-10 | أريد خطوات التصنيع كما في المصنع | Could |
| US-11 | أريد اختبارًا قصيرًا ونتيجة | Should |
| US-12 | أريد تبديل اللغة (عربي/English) والوضع الليلي | Must |
| US-13 | أريد نسخة خفيفة إن كان جهازي ضعيفًا | Must |
| US-14 | أريد لقطة شاشة أو تصدير ملخص PDF للتقرير | Could |
| US-15 | أريد إضافة حالة "عدسة الفني" (Technician Mode) تدرّبني على ترتيب قطع الألياف | Won't (إصدار لاحق) |

### 3.4 MVP (الحد الأدنى للتسليم) مقابل ما بعده
- **MVP (الأيام 1 إلى 5):** US-01 إلى US-05، US-12، US-13، صفحة المراجع.
- **v1.0 (اليوم 6):** US-06 إلى US-09، US-11.
- **لاحقًا:** US-10، US-14، نموذج glTF من Blender، وضع WebGPU.

### 3.5 المتطلبات الوظيفية (Functional Requirements) ومعايير القبول

**FR-01 العارض ثلاثي الأبعاد**
- يدور الكابل تلقائيًا ببطء ويتوقف عند أول لمس.
- معيار القبول: *Given* الصفحة مفتوحة، *When* يسحب المستخدم بإصبع واحد، *Then* يدور المجسم دون قفز، وتتوقف الحركة التلقائية 4 ثوانٍ بعد آخر لمس.

**FR-02 اختيار الطبقة**
- الضغط على الطبقة أو على زرها في القائمة يضيئها ويُخفِّت الباقي (شفافية 7% تقريبًا) ويعرض بطاقة معلومات.
- معيار القبول: الضغط على "الغلاف الخارجي" يُظهر الاسم بالعربية والإنجليزية ووظيفته في أقل من 100 ملّي ثانية، ويمكن إلغاء الاختيار بالضغط ثانية.

**FR-03 فك الطبقات (Exploded View)**
- شريط واحد (0 إلى 100) يحرّك الطبقات على المحور بتدرج متتابع.
- معيار القبول: عند 0 يبدو الكابل كاملًا، وعند 100 تظهر كل الطبقات منفصلة دون تداخل، والحركة سلسة (Easing) أثناء السحب.

**FR-04 وضع الليفة**
- ثلاث طبقات: القلب Core، الغلاف Cladding، الطلاء Coating، مع قطر كل طبقة بالميكرون.

**FR-05 محاكاة الضوء**
- زر تشغيل/إيقاف، وشريط "زاوية الدخول". يعرض الحساب النظري: الزاوية الحرجة θc = arcsin(n2/n1).
- معيار القبول: عند زاوية تحقق الشرط يظل الشعاع محبوسًا ويرتد بين الجدارين، وعند زاوية أكبر يخرج من القلب ويُكتب سبب الخروج بالعربية. ملاحظة تظهر على الشاشة: "الأحجام وفروق معامل الانكسار مبالغ فيها للتوضيح".

**FR-06 الحاسبة**
- مدخلات: الطول (كم)، الطول الموجي (1310 أو 1550 nm)، عدد الوصلات الملحومة Splices، عدد الموصلات Connectors، نسبة المقسّم Splitter (1:2 إلى 1:32)، قدرة الإرسال، حساسية المستقبل.
- مخرجات: الفقد الكلي بالديسيبل (dB)، القدرة المتبقية بالـdBm، الهامش Margin، وحالة "تعمل/لا تعمل".
- القيم الافتراضية قابلة للتعديل ومكتوب بجانبها "قيمة افتراضية توضيحية، راجع ورقة بيانات المصنع".
- معيار القبول: 10 كم عند 1310 nm يعطي 3.5 dB بمعامل 0.35 dB/km كما في تقرير الزيارة.

**FR-07 مُعرّف الألوان**
- إدخال رقم الليفة من 1 إلى 144 يعرض لون الأنبوبة ولون الليفة، ويضيء موقعها على المجسم.
- القاعدة: 12 لونًا قياسيًا تتكرر لكل أنبوبة (راجع جدول TIA-598 قبل اعتماد الترتيب النهائي).

**FR-08 معرض الكابلات**
- بطاقات: Duct, Underground, Aerial, ADSS, ABF micro, FTTH drop. لكل بطاقة: الاستخدام، أبرز الفروق، رسم/مجسم مبسّط، مصدر المعلومة.

**FR-09 خطوات التصنيع**
- خط زمني: الألياف الخام ← التلوين ← الأنابيب ← التجديل (Stranding) ← التدريع (Armoring) ← الغلاف (Sheathing) ← الاختبار. المحتوى من تقرير مي.

**FR-10 الاختبار**
- 10 أسئلة اختيار من متعدد، تصحيح فوري مع شرح، نتيجة نهائية، بدون حفظ بيانات.

**FR-11 اللغة والمظهر**
- تبديل عربي/English يغيّر اتجاه الصفحة (RTL/LTR)، ويحفظ الاختيار محليًا في المتصفح فقط. وضع فاتح/ليلي يتبع إعداد الجهاز.

**FR-12 البديل الخفيف**
- لو فشل WebGL أو كان الجهاز ضعيفًا: عرض مخطط ثنائي الأبعاد (SVG) تفاعلي لنفس الطبقات + رسالة واضحة.

**FR-13 صفحة المراجع**
- كل معلومة رقمية مرتبطة بمرجع (ITU-T, TIA, ورقة بيانات، تقرير الزيارة).

### 3.6 المتطلبات غير الوظيفية (NFR)
| المجال | المتطلب |
|---|---|
| الأداء | 60 إطارًا/ث على الكمبيوتر، لا يقل عن 30 إطارًا/ث على هاتف أندرويد بذاكرة 4GB. أول ظهور مفيد (LCP) أقل من 2.5 ث على 4G. |
| الحجم | إجمالي النقل المضغوط (gzip) للتحميل الأول أقل من 600 KB دون الصور. |
| الرسم | أقل من 100 Draw Call، وأقل من 150 ألف مثلث. |
| الإتاحة | WCAG 2.2 مستوى AA: تباين الألوان، لوحة المفاتيح، وصف نصي للمجسم، احترام Reduce Motion. |
| التوافق | Chrome/Edge/Safari/Firefox الحديثة بإصدارات آخر عامين، وهواتف Android 10+ وiOS 15+. |
| الخصوصية | بلا تتبع (No Analytics) ولا ملفات تعريف ارتباط (Cookies) ولا نماذج؛ تخزين محلي للغة والوضع فقط. |
| الأمان | سياسة CSP صارمة، بلا سكربتات خارجية غير مثبتة بنسخة، تثبيت إصدارات الحزم (Lockfile). |
| الاعتمادية | يعمل دون إنترنت بعد التحميل الأول (Service Worker). |
| الصيانة | كل النصوص في ملفات JSON، وكل الأرقام الهندسية في ملف إعدادات واحد. |

### 3.7 المعمارية التقنية المقترحة
- **الإطار:** Vite + TypeScript. **الرسم:** Three.js بـ`WebGLRenderer` (ثابت ومتوافق مع أغلب الهواتف). واجهة المستخدم HTML/CSS عادية دون React لتقليل التعقيد وليسهل شرحه للطالبة.
- **لماذا ليس R3F (React Three Fiber)؟** إصدار R3F v10 ما زال في مرحلة تجريبية (Alpha) حسب نتائج البحث، ويجعل WebGPU هو الأساس، وهذا مخاطرة في أسبوع واحد.
- **لماذا ليس WebGPU الآن؟** صفحة Three.js الرسمية تقول إن تطوير المزايا الجديدة تركّز على `WebGPURenderer`، لكن `WebGLRenderer` ما زال يعمل ومدعومًا. نبدأ به لأمان التوافق ونضيف تبديلًا اختياريًا لاحقًا (`three/webgpu` مع `forceWebGL`).
- **الاستضافة:** GitHub Pages أو Cloudflare Pages أو Netlify (مجانية، ملفات ثابتة).
- **هيكل المجلدات:**
```
opticore3d/
├─ GEMINI.md                 # هوية المشروع لـAntigravity
├─ .agents/rules/            # قواعد (القسم 5)
├─ .agents/workflows/        # سير عمل متكرر
├─ docs/                     # هذا الملف + قرارات
├─ public/                   # أيقونات، manifest، sw.js
├─ src/
│  ├─ main.ts
│  ├─ config/dimensions.ts   # كل الأرقام الهندسية
│  ├─ content/ar.json en.json layers.json quiz.json colors.json
│  ├─ scene/                 # sceneRoot, cable, fiber, materials, lights, camera
│  ├─ ui/                    # panels, chips, calculator, quiz, i18n
│  ├─ physics/               # snell.ts, powerBudget.ts (دوال نقية Pure)
│  └─ a11y/ fallback/
└─ tests/                    # Vitest + Playwright
```
- **فصل الفيزياء عن الرسم:** دوال الحساب (snell, powerBudget) نقية ومُختبرة بـ Vitest لأنها ما سيُسأل عنه في التقييم.

### 3.8 نموذج المحتوى (Content Model)
```json
{
  "id": "cladding",
  "name": { "ar": "الغلاف الزجاجي", "en": "Cladding" },
  "function": { "ar": "يحبس الضوء داخل القلب...", "en": "Confines light..." },
  "specs": [{ "label": "diameter_um", "value": 125, "source": "ref-corning-os2" }],
  "color": "#7ec8e3",
  "sources": ["hengtong-report", "itu-g652"]
}
```
كل حقل رقمي يحمل `source`؛ لا يُعرض رقم بلا مصدر.

### 3.9 شاشات الواجهة (IA: Information Architecture)
1. **الرئيسية/المستكشف:** المجسم + أزرار الطبقات + بطاقة الشرح + شريط التفكيك.
2. **الضوء:** مجسم الليفة + محاكاة + شريط الزاوية.
3. **الحاسبة.**
4. **الألوان.**
5. **الكابلات والتصنيع.**
6. **اختبر نفسك.**
7. **المراجع وحول المشروع.**
تنقل سفلي على الموبايل (Bottom Tabs)، وجانبي على الشاشات الكبيرة.

### 3.10 مبادئ تجربة الاستخدام (UX)
- المجسم هو البطل: يشغل 55 إلى 65% من ارتفاع الشاشة على الهاتف.
- لا نص أطول من 3 أسطر في البطاقة الواحدة؛ التفاصيل تحت "اعرف أكثر".
- الأسماء بالعربية والمصطلح الإنجليزي بجواره بخط أصغر.
- حركة واحدة تلفت النظر (الدوران البطيء)؛ بقية الحركات استجابة للمستخدم فقط.
- ألوان الطبقات متسقة في كل الشاشات (نفس لون Core دائمًا).
- اللون وحده لا يحمل المعنى: كل طبقة لها اسم وأيقونة.

### 3.11 استراتيجية الاختبار
- **وحدات (Unit):** Vitest لـ snell و powerBudget والألوان.
- **واجهة (E2E):** Playwright على 3 أحجام شاشة، ويُجرى عبر وكيل المتصفح في Antigravity مع لقطات شاشة.
- **أداء:** Lighthouse (Mobile) هدف 85+ أداء و95+ إتاحة.
- **جهاز حقيقي:** هاتفان على الأقل (متوسط وضعيف).
- **مراجعة علمية:** المدرس يراجع جدول التحقق (6.2).

### 3.12 مؤشرات القياس
زمن البقاء في المشروع أثناء العرض، متوسط درجة الاختبار (يدويًا من 10 زملاء)، عدد الأسئلة التي أجابت عنها الطالبة دون مساعدة، نتيجة Lighthouse، عدد الأخطاء في وحدة التحكم (Console Errors) = 0.

### 3.13 أسئلة مفتوحة (تُحسم اليوم الأول)
1. ما شكل التسليم المطلوب: رابط، ملف، فيديو، عرض شفهي؟ وكم مدة العرض؟
2. هل يسمح بنشر صور مصنع Hengtong؟ (إن لا، نستخدم رسومًا فقط.)
3. هل يشترط المدرس مكوّنات فيزيائية (Hardware)؟ إن نعم نضيف جهاز Li-Fi أو اختبار الفقد كملحق.
4. ما عدد أفراد الفريق المعتمد في التقييم؟
5. هل يلزم اسم/شعار رسمي للمدرسة؟

---

## 4. المواصفة الاحترافية للمجسم ثلاثي الأبعاد (3D Technical & Art Specification)

### 4.1 الاتجاه الفني (Art Direction)
- **الفكرة:** "أداة قياس دقيقة" وليس لعبة خيال علمي. إحساس الرسم العلمي المضيء: خلفية هادئة، زجاج شفاف، وإضاءة نظيفة.
- **العنصر الأبرز الوحيد (Hero Element):** نبضة الضوء التي تسير داخل القلب. كل ما حولها هادئ ومنضبط.
- **ما نتجنبه:** نيون سيبراني، تدرجات بنفسجية مبهرجة، توهج مفرط، مجسمات مليئة بالتفاصيل غير المفيدة.
- **لوحة الألوان (Palette):**
  - الخلفية فاتح: `#EEF3F6`، ليلي: `#08141D`
  - الحبر/النص: `#0F2230` فاتح، `#E8F1F6` ليلي
  - لون الضوء (Accent): `#E07B00` فاتح، `#FFB23F` ليلي
  - لون ثانوي (Teal): `#0B7A8F` فاتح، `#4FD0E6` ليلي
  - ألوان الطبقات: Core `#FFC233`، Cladding `#7EC8E3`، Coating `#E8863A`، Sheath `#4A5560`، Aramid `#E6C34A`، Water-block `#7FD1E8`، FRP `#B7BCC3`
- **الخطوط:** Cairo للعربية وأرقام الواجهة؛ خط لاتيني مرافق مثل Inter للمصطلحات الإنجليزية، مع بدائل نظام (System Fallback).

### 4.2 الوحدات والمقياس (Units & Scale)
- وحدة العالم: 1 وحدة = 1 مليمتر في وضع الكابل، و1 وحدة = 10 ميكرون في وضع الليفة.
- **مبدأ الأمانة العلمية:** كل مبالغة تُعلن على الشاشة بعبارة "الأحجام مبالغ فيها للتوضيح".
- النسب الحقيقية للليفة وحيدة النمط: القلب نحو 8.2 إلى 9.2 ميكرون (قطر المجال Mode Field Diameter)، الغلاف 125 ميكرون، الطلاء 242 إلى 250 ميكرون (راجع 6.2). النسبة الحقيقية Core:Cladding:Coating قريبة من 1 : 14 : 28.
- **نسب العرض (Display Ratios):** القلب:الغلاف:الطلاء = 1 : 3 : 5 (معرّفة في `dimensions.ts`) لتظهر الطبقات الثلاث.

### 4.3 الهيكل الهرمي وتسمية العُقد (Scene Graph & Naming)
```
OptiCore_Root
├─ Cable_Group
│  ├─ Sheath            (غلاف خارجي)
│  ├─ AramidYarn        (خيوط التقوية)
│  ├─ WaterBlock        (مادة منع المياه)
│  ├─ FRP_Center        (عنصر مركزي)
│  ├─ BufferTube_01..06 (أنابيب PBT، لكل منها لون TIA-598)
│  │   └─ Fiber_01..12  (ألياف 250µm ملونة)
│  └─ CrossSectionCap   (قرص المقطع العرضي عند خط القطع)
├─ Fiber_Group
│  ├─ Coating
│  ├─ Cladding
│  ├─ Core
│  └─ LightRays         (شعاع + نبضات)
└─ Helpers (Labels, Guides)  — تُخفى في الوضع الإنتاجي
```
- الأسماء ثابتة لأنها تربط المجسم بملفات المحتوى (`id` في JSON) وبالتقاط الضغط (Picking) وبأي ملف glTF مستقبلي.

### 4.4 الهندسة (Geometry Spec)
- **المبدأ:** مجسمات برمجية (Procedural) مدفوعة بالأرقام، فلا حاجة لنماذج جاهزة ولا مشاكل حقوق.
- **الأسطوانات:** `CylinderGeometry` مفتوحة الأطراف للأغلفة، مغلقة للقلب والألياف.
- **التجديل (Stranding):** الأنابيب الستة ملتفة حول العنصر المركزي بنمط حلزوني (Helix) بخطوة تجديل Pitch قابلة للضبط، باستخدام `TubeGeometry` على `CatmullRomCurve3` مولّدة من معادلة حلزونية. (SZ-stranding: اتجاه اللف يتبدل دوريًا؛ اختياري كتحسين.)
- **الأطراف المنزوعة (Stripped Ends):** كل طبقة تبرز بطول مختلف عن الأعلى فوقها بمقدار قابل للضبط `stripStep`، ونهاياتها مشطوفة 0.2 مم.
- **درجة التفاصيل (Segments):** `radialSegments = 32/20/12` للمستويات High/Medium/Low، `tubularSegments` تتناسب مع الطول.
- **دمج الأجزاء:** استخدم `InstancedMesh` للألياف المتشابهة؛ لا أكثر من 100 Draw Call.
- **سلامة الأبعاد:** لا تقاطع غير مقصود بين الطبقات (Z-fighting)؛ اترك فرق نصف قطر لا يقل عن 0.01 وحدة بين طبقتين متجاورتين.

### 4.5 الخامات (Materials, PBR)
| الطبقة | النوع | القيم المقترحة |
|---|---|---|
| Core | `MeshPhysicalMaterial` | emissive أصفر دافئ، emissiveIntensity 0.6، roughness 0.1، transmission 0 (يبدو مضيئًا) |
| Cladding | `MeshPhysicalMaterial` | transmission 0.9، ior 1.46، thickness 0.5، roughness 0.05، لون مزرق خفيف، attenuationDistance مناسب |
| Coating | `MeshPhysicalMaterial` | شبه شفاف، لون برتقالي، roughness 0.35، clearcoat 0.3 |
| Sheath | `MeshStandardMaterial` | أسود فحمي، roughness 0.65، normalMap إجرائي (خشونة خفيفة) |
| Aramid | `MeshStandardMaterial` | أصفر، roughness 0.8، نسيج خيوط إجرائي (Canvas Texture) باتجاه الطول |
| Water block | `MeshPhysicalMaterial` | transmission 0.6، sheen 0.5، لون سماوي، شفافية عالية |
| Buffer tube | `MeshPhysicalMaterial` | شبه شفاف بلون TIA-598، roughness 0.25 |
| Fiber (ملونة) | `MeshStandardMaterial` | لون TIA-598 مشبع قليلًا، roughness 0.4 |
- **الشفافية والترتيب:** `depthWrite=false` للطبقات الشفافة، وترتيب رسم (`renderOrder`) من الداخل إلى الخارج.
- **تحذير الأداء:** `transmission` مكلف؛ يعطّل في مستوى Low ويستبدل بشفافية عادية.

### 4.6 الإضاءة والبيئة
- **بيئة:** `RoomEnvironment` من `three/addons` (بلا ملف خارجي) كأساس، مع خيار `HDR 1K` لاحقًا. معالجة `PMREMGenerator` مرة واحدة.
- **إضاءة 3 نقاط:** مفتاح (Key) من أعلى اليمين شدة 1.0، تعبئة (Fill) من اليسار شدة 0.35، ضوء خلفي حافّي (Rim) أزرق خفيف شدة 0.6.
- **ظلال:** معطلة افتراضيًا (الأداء)؛ ظل تماس ناعم (Contact Shadow) تحت المجسم بمستوى Medium وما فوق.
- **تحويل الألوان:** `renderer.outputColorSpace = SRGBColorSpace`، `toneMapping = ACESFilmicToneMapping` (أو AgX إن كانت الألوان باهتة)، `toneMappingExposure ≈ 1.0`.

### 4.7 الكاميرا والتحكم
- `PerspectiveCamera` FOV 35°، قريب 0.1 بعيد 200 (تُضبط حسب الوحدات).
- تحكم مدار (Orbit): تخميد (Damping) 0.08، حدود زاوية قطبية 15° إلى 165°، حدود مسافة (min/max) لمنع الدخول داخل المجسم، منع التحريك بإصبعين (Pan) افتراضيًا.
- **التركيز التلقائي على الطبقة:** عند اختيار طبقة تنتقل الكاميرا خلال 600 مللي ثانية بمنحنى `easeInOutCubic` إلى زاوية تظهرها.
- **الاستجابة:** تضبط المسافة حسب نسبة الشاشة (Portrait/Landscape)؛ على الهاتف الرأسي تبعد الكاميرا 20% أكثر.
- **لمس:** سحب إصبع = تدوير، قرص إصبعين = تقريب/تبعيد، نقرة = اختيار، نقرتان = إعادة ضبط.
- **لوحة المفاتيح:** Tab ينتقل بين الطبقات، الأسهم تدوّر، +/- تقرّب، Esc يلغي الاختيار.

### 4.8 الحركة (Animation Spec)
| الحركة | المدة | المنحنى | ملاحظات |
|---|---|---|---|
| دوران تلقائي | 0.15 راديان/ثانية | خطي | يتوقف عند اللمس ويستأنف بعد 4 ثوانٍ |
| فك الطبقات | تابع لشريط التمرير (0 إلى 1) | `easeOutCubic` على كل طبقة بإزاحة زمنية 8% بين طبقة وأخرى | الطبقات الداخلية تتحرك أولًا |
| تمييز الطبقة | 250 مللي ثانية | `easeOut` | تغيير الشفافية والـemissive |
| انتقال الكاميرا | 600 مللي ثانية | `easeInOutCubic` | يُلغى لو فعّل المستخدم Reduce Motion |
| نبضات الضوء | سرعة ثابتة | خطي | 4 نبضات متباعدة بالتساوي |
- **Reduce Motion:** إيقاف الدوران التلقائي والتحويلات الطويلة، والاكتفاء بتبديل الحالة مباشرة.

### 4.9 مواصفة محاكاة الضوء (Physics of the Light Demo)
- **النموذج:** شعاع في المستوى الطولي (Meridional Ray) داخل قلب مبسّط ثنائي الأبعاد.
- **المعادلات:**
  - الزاوية الحرجة: `θc = arcsin(n2 / n1)` (قياسًا على سطح الفصل بين القلب والغلاف).
  - الشرط: إذا كانت زاوية السقوط على السطح الفاصل ≥ θc يحدث انعكاس كلي، وإلا ينكسر جزء من الضوء خارج القلب (قانون سنيل: `n1 sinθ1 = n2 sinθ2`).
  - فتحة الاستقبال العددية: `NA = sqrt(n1² − n2²)`، وزاوية القبول `θmax = arcsin(NA)` عند الدخول من الهواء.
- **قيم توضيحية للعرض:** `n1 = 1.48`، `n2 = 1.46` (أكبر من الواقع بقليل لإظهار الانعكاس بوضوح). تظهر عبارة: "قيم معاملات الانكسار توضيحية، والفرق الحقيقي بينها أصغر بكثير".
- **التمثيل:** خط متعرج (Polyline) يُحسب تحليليًا مع كل ارتداد، ونبضات متوهجة تسير عليه بسرعة ثابتة. عند الفقد (زاوية خارجة) تخفت الشدة تدريجيًا ويظهر سهم للشعاع الخارج.
- **أمانة علمية:** أطوال 1310 و1550 نانومتر أشعة تحت حمراء غير مرئية، فاللون في المجسم رمزي، ويُكتب ذلك في بطاقة الشرح.
- **اختبارات الوحدات:** دالتان نقيتان `criticalAngle(n1,n2)` و`traceRay(angle, n1, n2, length)` بحالات حدّية (زاوية = θc بالضبط، زاوية 0، زاوية 90).

### 4.10 الالتقاط والتفاعل (Picking)
- `Raycaster` على مجسمات تقريبية (Proxy) غير مرئية أبسط من الأصلية لتحسين الدقة والأداء.
- تمييز عند التحويم (Hover) على الكمبيوتر فقط، ونقر مباشر على الهاتف.
- كل طبقة لها زر مكافئ في القائمة (لا تعتمد الإتاحة على المجسم وحده).
- **العناوين التوضيحية (Labels):** `CSS2DRenderer` مع خط توصيل، تتجنب التداخل بإخفاء ما تحجبه الكاميرا.

### 4.11 مستويات الجودة (Quality Tiers)
| الميزة | Low | Medium | High |
|---|---|---|---|
| Pixel Ratio الأقصى | 1.0 | 1.5 | 2.0 |
| radialSegments | 12 | 20 | 32 |
| transmission (زجاج حقيقي) | لا | لا (محاكاة بالشفافية) | نعم |
| ظل تماس | لا | نعم | نعم |
| Bloom (توهج) | لا | لا | خفيف على نبضات الضوء فقط |
| Antialias | لا | نعم | نعم |
- **اختيار تلقائي:** استنادًا إلى `navigator.hardwareConcurrency` و`navigator.deviceMemory` (إن وُجد) ومقياس سرعة إطارات (FPS) خلال أول 2 ثانية؛ إن انخفضت عن 40 يهبط المستوى تلقائيًا، مع زر يدوي في الإعدادات.
- **تنبيه:** `deviceMemory` غير مدعوم في Safari/Firefox، فلا تعتمد عليه وحده.

### 4.12 ميزانية الأداء وطرق القياس
- Draw Calls < 100 ، مثلثات < 150 ألف، ذاكرة نسيج GPU < 64MB، JavaScript المضغوط للتطبيق < 600KB شاملة Three.js (استخدم استيراد الأجزاء المطلوبة فقط Tree-shaking).
- القياس: `renderer.info.render.calls`، `renderer.info.memory`، تبويب Performance في Chrome، ولوحة `stats.js` أثناء التطوير فقط.
- **تنظيف الذاكرة:** `dispose()` للهندسة والخامات والنسيج عند تبديل الوضع لتجنب التسريب.

### 4.13 خط الأصول الاختياري (glTF Pipeline) للإصدار اللاحق
1. نمذجة هيكل الكابل في Blender بوحدات مليمتر.
2. تصدير glTF 2.0 (`.glb`) بأسماء العُقد في 4.3.
3. ضغط بـ`gltf-transform optimize` (ضغط هندسة Draco أو Meshopt، ونسيج KTX2).
4. تحميل عبر `GLTFLoader` مع `DRACOLoader` و`KTX2Loader`.
5. استخدام ترخيص حر فقط (CC0/CC-BY) وتوثيقه في صفحة المراجع.

### 4.14 الأعطال والبدائل
- لا WebGL: عرض SVG تفاعلي + رسالة "جهازك لا يدعم العرض ثلاثي الأبعاد".
- فقد سياق الرسم (`webglcontextlost`): إعادة بناء المشهد تلقائيًا وإبلاغ المستخدم.
- فشل تحميل الخط: الرجوع لخط النظام دون كسر التخطيط.

### 4.15 قائمة قبول المجسم (3D Acceptance Checklist)
- [ ] لا Z-fighting من أي زاوية.
- [ ] أسماء العقد مطابقة لـ4.3.
- [ ] كل طبقة قابلة للاختيار من المجسم ومن القائمة.
- [ ] فك الطبقات سلس عند 0 و50 و100.
- [ ] الألوان مطابقة للوحة وتحقق تباينًا مقبولًا في الوضعين.
- [ ] ثبات 30 إطارًا/ث على هاتف متوسط.
- [ ] لا تسريب ذاكرة بعد 20 مرة تبديل بين الوضعين.
- [ ] Reduce Motion مفعّل يوقف الحركات التلقائية.
- [ ] عبارة "مبالغة للتوضيح" ظاهرة حيث لزم.

---

## 5. حزمة التنفيذ في Google Antigravity

### 5.1 الوضع الحالي للأدوات (نتيجة بحث 5 ديسمبر 2026)
- Antigravity أُطلق في نوفمبر 2025 مع Gemini 3 كبيئة تطوير تعتمد على الوكلاء (Agents)، وفي مؤتمر Google I/O 2026 صدر **Antigravity 2.0** كتطبيق سطح مكتب مستقل مع واجهة سطر أوامر (CLI) وحزمة SDK، ويعمل افتراضيًا على **Gemini 3.5 Flash**.
- Gemini 3.5 Pro أُعلن أنه قادم "الشهر القادم" في مايو 2026، وفي 21 يوليو 2026 ذُكر أنه ما زال يُختبر مع الشركاء، بينما صدر Gemini 3.6 Flash وGemini 3.5 Flash-Lite. **لم أجد تأكيدًا لإتاحة 3.5 Pro حتى اليوم، فافتح قائمة النماذج داخل Antigravity وانظر ما هو متاح لحسابك فعلًا.**
- Gemini CLI للمستخدمين الأفراد توقف في 18 يونيو 2026؛ استخدم Antigravity CLI بدلًا منه.
- القواعد (Rules): الوثائق الرسمية تقول إن قواعد المشروع تكون في مجلد `.agents/rules`، مع دعم رجعي لـ`.agent/rules`، والقواعد العامة في `~/.gemini/GEMINI.md`. وتدعم أنماط تفعيل مثل Glob (بنمط ملفات).
- بعض تفاصيل أخرى (مثل `workflows` وأنماط التفعيل Always On / Model Decision) مأخوذة من أدلة مجتمعية وليست من الوثائق الرسمية؛ تحقق منها داخل الإعدادات قبل الاعتماد عليها.

### 5.2 خطوات التجهيز
1. أنشئ مجلد `opticore3d` وافتحه كمجلد مشروع في Antigravity (افتح المجلد نفسه وليس مجلدًا أعلى منه).
2. انسخ هذا الملف إلى `docs/PROJECT-PACK.md`.
3. أنشئ `GEMINI.md` و`.agents/rules/*.md` من الأقسام 5.3 و5.4.
4. فعّل وضع التخطيط (Planning) وراجع الخطة قبل أي تنفيذ.
5. اعمل Git بعد كل مرحلة ناجحة.

### 5.3 ملف `GEMINI.md` (هوية المشروع)
```markdown
# OptiCore 3D — Project Identity
Educational interactive 3D web app about optical fiber and fiber-optic cable
(telecommunications school project, Egypt). Read docs/PROJECT-PACK.md before any task.

## Non-negotiables
- The student (Mai) owns the scientific content. Never invent numbers. Every number in the UI
  must come from src/config/dimensions.ts or src/content/*.json and have a `source` id.
- Bilingual: Arabic (RTL) + English. Arabic is the primary UI language.
- Mobile-first. Must run on mid-range Android (4GB RAM). Provide a 2D SVG fallback.
- No analytics, no cookies, no third-party runtime requests except pinned fonts.
- Keep code simple and explainable to a high-school student: small files, clear names,
  comments that explain the "why" for physics and 3D math.

## Stack
Vite + TypeScript + Three.js (WebGLRenderer, pinned exact version) + plain HTML/CSS UI.
Tests: Vitest (physics), Playwright (E2E). Static hosting only.

## Process
Plan first (show plan, wait for approval) → implement one feature → run tests →
take screenshots at 390x844, 768x1024, 1440x900 → report. One feature per task.
```

### 5.4 ملفات القواعد (`.agents/rules/`)
**`00-stack-and-structure.md` (Always On)**
```markdown
- Use the folder structure in docs/PROJECT-PACK.md §3.7. Do not add frameworks (no React, no Tailwind)
  without asking.
- Pin exact dependency versions. Commit the lockfile. Do not use "latest".
- Physics code lives in src/physics as pure functions with unit tests. No Three.js imports there.
- All engineering dimensions live in src/config/dimensions.ts. No magic numbers in scene code.
```
**`10-3d-quality.md` (Glob: `src/scene/**`)**
```markdown
- Follow docs/PROJECT-PACK.md §4 exactly: node names, materials, lighting, camera, quality tiers.
- Budgets: <100 draw calls, <150k triangles, DPR cap by tier. Use InstancedMesh for repeated fibers.
- Always dispose geometries/materials/textures when switching modes.
- Support prefers-reduced-motion. Handle webglcontextlost/restored.
- Scene setup must work with WebGLRenderer; keep renderer creation isolated so a WebGPU option can be added later.
```
**`20-content-i18n-a11y.md` (Always On)**
```markdown
- Arabic text first, English term in parentheses on first mention per screen.
- Use logical CSS properties (margin-inline-start, etc.) so RTL/LTR both work.
- WCAG 2.2 AA: contrast, focus visibility, keyboard access to every layer, aria-labels in both languages.
- Every layer is reachable from the 3D view AND from a button list. Never rely on 3D picking alone.
- Show the label "sizes and refractive-index differences are exaggerated" wherever visuals are not to scale.
```
**`30-security-privacy.md` (Always On)**
```markdown
- No secrets in the repo. No telemetry. Add a strict Content-Security-Policy meta/header.
- Do not run destructive shell commands (rm -rf outside build dirs, git push --force) without asking.
- Check the license of any asset or library before adding it; record it in src/content/references.json.
```

### 5.5 اختيار النموذج وإدارة الاستهلاك
| المهمة | النموذج المقترح |
|---|---|
| إعداد المشروع، ملفات JSON، واجهة عادية | Gemini 3.5 Flash (الافتراضي) |
| تخطيط المعمارية ومراجعة الخطة | أقوى نموذج Pro متاح في قائمتك (3.1 Pro أو 3.5 Pro إن ظهر) |
| كتابة الاختبارات وإصلاح أخطاء صغيرة | Flash |
| مراجعة شاملة قبل التسليم | Pro إن أمكن |
- **توفير الاستهلاك:** برومبت واحد = ميزة واحدة، وحدد الملفات المسموح تعديلها، ولا تطلب "ابنِ المشروع كله".

### 5.6 البرومبتات (Prompts) الجاهزة
**P0 — البرومبت الرئيسي (Manager)**
```text
Read GEMINI.md and docs/PROJECT-PACK.md fully. Act as tech lead.
Goal: deliver the MVP defined in §3.4 within 5 working days.
1) Produce a task breakdown with owners (sub-agents: Scaffold, 3D-Core, Physics, UI-Content, QA),
   dependencies and acceptance criteria copied from §3.5.
2) Do NOT write code yet. Show the plan as an artifact and wait for my approval.
3) List any ambiguity or missing input (e.g., real Hengtong datasheet values) as questions.
```
**P1 — Scaffold**
```text
Create the Vite + TypeScript project per §3.7. Pin exact versions of three, typescript, vite,
vitest, playwright. Add i18n loader (ar/en), theme tokens (light/dark from §4.1), RTL support,
a Service Worker for offline cache, and CSP. Add npm scripts: dev, build, test, e2e.
Do not implement the 3D scene yet. Output: running blank shell + README with commands.
```
**P2 — 3D-Core (الأهم)**
```text
Implement src/scene per docs/PROJECT-PACK.md §4.
Step A: renderer, camera, orbit-like controls (custom or three/addons OrbitControls), lighting,
RoomEnvironment, quality tiers + auto-downgrade by FPS.
Step B: Fiber_Group (Core/Cladding/Coating) with display ratios 1:3:5.
Step C: Cable_Group with Sheath, AramidYarn, WaterBlock, FRP_Center, 6 helical BufferTubes,
instanced colored fibers, staggered stripped ends, exploded-view scalar t in [0,1].
Constraints: node names from §4.3, materials from §4.5, budgets from §4.12.
Expose a small API: setMode('fiber'|'cable'), selectLayer(id|null), setExplode(t), setQuality(tier).
After each step: screenshots at 3 viewport sizes and a short report of draw calls/triangles.
```
**P3 — Physics**
```text
Implement src/physics: criticalAngle, numericalAperture, acceptanceAngle, traceRay (2D meridional),
powerBudget (fiber loss + splices + connectors + splitter, with margin). Pure functions, typed,
documented with the formulas. Write Vitest cases including boundary conditions (angle == critical,
0°, 90°) and the report example: 10 km at 0.35 dB/km = 3.5 dB at 1310 nm; 0.22 dB/km at 1550 nm.
```
**P4 — UI-Content**
```text
Build the screens in §3.9 using content from src/content/*.json (do not hardcode text).
Implement layer chips, info card, explode slider, light demo controls, calculator form with
editable defaults and a visible note "illustrative defaults", color locator (TIA-598 table from
colors.json), cables gallery, manufacturing timeline, quiz (10 questions), references page.
Bottom tabs on mobile, side nav on desktop. WCAG AA. Keyboard access for everything.
```
**P5 — QA (وكيل المتصفح)**
```text
Run the app, open it in the browser agent and test every FR-01..FR-13 acceptance criterion in
docs/PROJECT-PACK.md §3.5. Capture screenshots at 390x844, 768x1024, 1440x900 in light and dark,
ar and en. Report: pass/fail table, console errors (must be 0), Lighthouse mobile scores,
FPS on low-tier simulation. Do not fix anything; just report.
```
**P6 — "اشرح لي" (يُستخدم يوميًا مع مي)**
```text
Explain src/scene/cable.ts to a high-school telecom student in simple Arabic with English terms
translated. Walk through it function by function, explain the 3D math (helix, stripping order,
exploded-view interpolation), and give 5 questions a teacher might ask with model answers.
Append the explanation to docs/HOW-IT-WORKS.md.
```

### 5.7 بروتوكول الإرشاد (حتى يبقى المشروع لمي)
1. **قبل التنفيذ:** مي تقرأ الخطة وتغيّر أي بند لا تفهمه.
2. **بعد كل مهمة:** تقرأ الفروقات (Diff) وتشغّل P6 على الملف الجديد وتكتب بصياغتها ما فهمته في `docs/HOW-IT-WORKS.md`.
3. **المحتوى العلمي:** مي تكتب وتراجع ملفات `content/*.json` بنفسها؛ الأدوات تُنسّق فقط.
4. **كل يوم:** 20 دقيقة اختبار شفهي بأسئلة القسم 7.3.

---

## 6. نتائج البحث وجدول التحقق

### 6.1 ما تعلمناه من البحث (ملخص)
- **أداة التنفيذ:** Antigravity 2.0 مع Gemini 3.5 Flash هي الإعداد الحالي الأقوى والمتاح؛ التفاصيل في 5.1.
- **Three.js:** المكتبة الأكثر استخدامًا في ويب 3D وتتطور نحو `WebGPURenderer` وTSL، لكن `WebGLRenderer` ما زال مدعومًا. أنواع TypeScript تُظهر إصدارات حتى r185. **اختر آخر إصدار مستقر من npm وقت البناء وثبّته بالرقم الدقيق.**
- **تحسين النماذج:** ضغط glTF بـDraco وKTX2 عبر `gltf-transform` يقلل الحجم كثيرًا (من مقالات أدلة أداء، تحقق من الأرقام بنفسك).
- **R3F:** إصدار v10 ألفا جعل WebGPU وTSL أساسيين، لذا تجنبه الآن.

### 6.2 جدول التحقق من المعلومات الهندسية
| المعلومة | القيمة | المصدر | الحالة |
|---|---|---|---|
| قطر الغلاف Cladding | 125 µm | ورقة بيانات Corning OS2 + مواصفات DOT | ✔ مؤكد |
| قطر القلب | 8.2 إلى 8.3 µm اسمي؛ قطر المجال MFD ≈ 9.2 µm عند 1310 nm | Corning + مواصفات DOT | ✔ مؤكد (وضّح الفرق بين Core وMFD) |
| قطر الطلاء | 242 إلى 250 µm (الليفة الملونة اسميًا 250) | Corning + مواصفات | ✔ مؤكد |
| معيار الليفة | ITU-T G.652 (تشتت صفري قرب 1310 nm، وتصلح لـ1550) وG.657 للمقاومة للانحناء | ITU وCorning | ✔ مؤكد |
| الفقد الأقصى | 0.34 إلى 0.36 dB/km عند 1310، و0.20 إلى 0.22 عند 1550 | Corning OS2 | ✔ مؤكد، وتقرير الزيارة يستخدم 0.35 و0.22 |
| ترميز الألوان | معيار TIA-598 للألياف والأنابيب | مواصفات DOT/CDOT | ✔ المعيار مؤكد |
| ترتيب الـ12 لونًا | Blue, Orange, Green, Brown, Slate, White, Red, Black, Yellow, Violet, Rose, Aqua | معرفة عامة | ⚠ راجع الجدول الرسمي قبل الاعتماد |
| أقل نصف قطر انحناء | 10 أضعاف قطر الكابل بدون حمل | مواصفات DOT | ✔ في تلك المواصفة فقط؛ راجع ورقة كابل Hengtong |
| فقد المقسمات (1:2 … 1:32) | تقريبًا 3.5 / 7 / 10.5 / 14 / 17 dB | معرفة عامة | ⚠ قيم توضيحية؛ استبدلها بورقة بيانات |
| قدرة الإرسال وحساسية المستقبل (GPON) | قيم افتراضية قابلة للتعديل | معرفة عامة | ⚠ توضيحية فقط |
| مكونات الكابل (PBT، FRP، Aramid، منع المياه) | من تقرير الزيارة | تقرير مي | ✔ مصدر أصلي؛ راجع الجزء الكامل |
| وصف عائلات الكابلات (Duct, ADSS, ABF...) | تعريفات عامة | معرفة عامة + أسماء من التقرير | ⚠ تحقق مع شرح المهندسين في الزيارة |
- **تصحيح مهم:** النموذج الأولي المنشور سابقًا يقول القلب "حوالي 9 ميكرون"؛ الأدق: "نحو 8.2 إلى 9.2 ميكرون (القلب الاسمي 8.2 والمجال الضوئي 9.2)".

### 6.3 مراجع (Links)
**Antigravity وGemini**
- Gemini 3.5: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/
- Antigravity 2.0 (سطح مكتب + CLI + SDK): https://thenextweb.com/news/google-antigravity-2-desktop-cli-sdk-io-2026
- ابتكارات I/O 2026 على Google Cloud: https://cloud.google.com/blog/products/ai-machine-learning/innovations-from-google-io-26-on-google-cloud
- Gemini 3.6 Flash وتحديث 3.5 Pro (21 يوليو 2026): https://www.androidauthority.com/google-launches-gemini-36-flash-3689795/
- وثائق القواعد وسير العمل: https://www.antigravity.google/docs/rules-workflows
- إعلان Antigravity الأصلي: https://antigravity.google/blog/introducing-google-antigravity

**Three.js**
- دليل WebGPURenderer الرسمي: https://threejs.org/manual/en/webgpurenderer
- إصدارات Three.js: https://github.com/mrdoob/three.js/releases
- Three.js وWebGPU وR3F (تحليل): https://digitalstrategyforce.com/journal/what-does-the-threejs-move-to-webgpu-mean-for-web-developers-in-2026/

**الألياف والمعايير**
- ITU-T G.652: https://www.itu.int/ITU-T/recommendations/rec.aspx?id=13076&lang=en
- Corning OS2 (مثال ورقة بيانات): https://ecatalog.corning.com/optical-communications/AU/en/Products/Fiber-Optic-Cables/Loose-Tube/MiniXtend%C2%AE-Cable%2C-LT%2C-A-DQ%28ZN%292Y/p/012ZM4-T3122A20
- مواصفة كابل ألياف (NJ DOT): https://dot.nj.gov/transportation/eng/elec/ITS/itsenglishjuly2001/pdf/foc.pdf
- مواصفة Colorado DOT (ألوان TIA-598، أبعاد): https://codot.gov/safety/traffic-safety/assets/special-provisions/region-1/revision-of-section-614-fiber-optic-cable-single-mode

---

## 7. التسليم والعرض

### 7.1 تعريف الإنجاز (Definition of Done)
- [ ] كل قصص Must وShould تعمل وفق معايير القبول (3.5).
- [ ] صفر أخطاء في Console، وLighthouse Mobile: أداء 85+، إتاحة 95+.
- [ ] جدول التحقق (6.2) بلا بند ⚠ دون قرار (مؤكد أو معلَّم "توضيحي").
- [ ] نسخة منشورة + نسخة ZIP تعمل محليًا + فيديو تسجيل شاشة 90 ثانية احتياطي.
- [ ] `docs/HOW-IT-WORKS.md` بقلم مي.
- [ ] صفحة المراجع مكتملة وتراخيص الأصول موثقة.

### 7.2 سيناريو العرض (5 دقائق)
1. (30 ث) المشكلة: الألياف غير مرئية.
2. (60 ث) زيارة Hengtong وما رأيناه.
3. (90 ث) المجسم: تدوير، فك الطبقات، اختيار طبقة.
4. (60 ث) الضوء: غيّر الزاوية وشاهد الانعكاس الكلي.
5. (45 ث) الحاسبة: 10 كم = 3.5 dB.
6. (15 ث) الخاتمة: ماذا تعلمنا وماذا نضيف لاحقًا.

### 7.3 أسئلة الدفاع المتوقعة (تدرّب عليها مي)
1. لماذا يحبس الغلاف الضوء داخل القلب؟ (معامل انكسار أقل + انعكاس كلي داخلي.)
2. ما الفرق بين الليفة والكابل؟
3. وظيفة خيوط Aramid وعنصر FRP؟ (مقاومة الشد.)
4. لماذا مادة منع المياه؟
5. لماذا الاختلاف بين 1310 و1550 nm في الفقد؟
6. كيف حسبتِ فقد 10 كم؟
7. ما معنى dB وdBm؟
8. ما فرق Duct وADSS وABF؟
9. ما معيار الألوان ولماذا نحتاجه؟
10. ماذا ستغيرين لو عندك أسبوع إضافي؟

### 7.4 خطوة البداية الآن
1. أرسل لمدرس المادة أسئلة 3.13 (خمس دقائق).
2. أنشئ المجلد، ضع الملف، اكتب `GEMINI.md` والقواعد.
3. شغّل P0 وراجع الخطة مع مي قبل الموافقة.
