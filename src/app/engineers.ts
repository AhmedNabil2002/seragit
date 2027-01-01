// Physical order, left to right in both locales. The manager anchors the group.
export const engineers = [
  {
    id: 'basmala',
    name: { en: 'Basmala Mohamed', ar: 'بسملة محمد' },
    role: { en: 'Web Developer', ar: 'مطوّرة ويب' },
    focus: {
      en: ['Web development', 'Responsive layouts', 'Form interactions'],
      ar: ['تطوير الويب', 'تصميم متجاوب', 'تفاعل النماذج'],
    },
    bio: {
      en: [
        'Basmala builds web pages around the things people come to do. A visitor looking for a service should be able to read the details, compare the options and get in touch from the same screen.',
        'She follows that journey on phones and larger displays. When a heading wraps in Arabic or a form opens the phone keyboard, the next step should stay within reach.',
        'She gives the same attention to the moments after a click. A form should show when a request is on its way, point out a field that needs correction and keep the answers the visitor has already entered.',
      ],
      ar: [
        'تطوّر بسملة محمد صفحات الويب انطلاقًا من هدف الزائر. فعندما يبحث عن خدمة، يحتاج إلى قراءة تفاصيلها ومقارنة الخيارات والتواصل مع الشركة من الصفحة نفسها.',
        'تراجع بسملة هذه الرحلة على الهاتف والشاشات الكبيرة. تختبر موضع الزر عندما يمتد العنوان العربي إلى سطرين، وما يراه المستخدم من النموذج عند ظهور لوحة مفاتيح الهاتف.',
        'وتهتم بما يحدث بعد الضغط على زر الإرسال. توضح للمستخدم أن طلبه قيد الإرسال، وتحدد له الحقل الذي يحتاج إلى تصحيح مع الاحتفاظ بإجاباته السابقة.',
      ],
    },
  },
  {
    id: 'mosalam',
    name: { en: 'Ahmed Mosalam', ar: 'أحمد مسلم' },
    role: { en: 'Business Analyst', ar: 'محلل أعمال' },
    focus: {
      en: ['Discovery', 'Process mapping', 'Acceptance criteria'],
      ar: ['دراسة الاحتياجات', 'تحليل العمليات', 'معايير القبول'],
    },
    bio: {
      en: [
        'Ahmed turns conversations with clients into a clear picture of what people need the software to do. He starts with a working day, following a request from the person who raises it to the person who acts on it.',
        'He looks for gaps between the official process and what happens in practice. Who can approve an exception? What happens to a pending request when the price changes? He documents the rules, the people involved and the decisions a screen needs to support.',
        'With designers and engineers, Ahmed turns that map into user stories and examples the team can test. Those examples give clients a concrete way to check that each release solves the original problem.',
      ],
      ar: [
        'يحوّل أحمد مسلم حواراته مع العميل إلى تصور واضح لما يحتاجه المستخدم من النظام. يبدأ بتتبّع يوم عمل حقيقي، من لحظة تسجيل الطلب حتى وصوله إلى الشخص المسؤول عن تنفيذه.',
        'يركّز على الفجوات بين الإجراءات المكتوبة وما يحدث فعليًا. من يملك صلاحية الموافقة على استثناء؟ وماذا يحدث للطلب المعلّق إذا تغيّر السعر؟ يوثّق القواعد والأدوار والقرارات التي يجب أن تدعمها كل شاشة.',
        'يتعاون مع المصممين والمطورين لتحويل خريطة العمل إلى قصص مستخدمين وحالات قابلة للاختبار. وبذلك يستطيع العميل مراجعة كل إصدار على أساس مواقف يعرفها من عمله اليومي.',
      ],
    },
  },
  {
    id: 'nabil',
    name: { en: 'Ahmed Nabil', ar: 'أحمد نبيل' },
    role: { en: 'Web Developer', ar: 'مطور ويب' },
    focus: {
      en: ['Responsive interfaces', 'Accessibility', 'Web performance'],
      ar: ['واجهات متجاوبة', 'سهولة الوصول', 'أداء الويب'],
    },
    bio: {
      en: [
        'Ahmed Nabil develops websites people can navigate with a mouse, a keyboard or a thumb. He builds components that preserve the layout as the screen size and the content change.',
        'His work extends to the moments between screens. He considers what appears while a page loads, how a form responds to a mistake and where focus should return when a dialog closes.',
        'He works with designers on responsive behaviour and with back-end developers on real data. Long Arabic labels, slow image loads and empty results are part of the interface he tests before release.',
      ],
      ar: [
        'يطوّر أحمد نبيل مواقع ويب يمكن استخدامها بالماوس ولوحة المفاتيح واللمس. يبني مكوّنات تحافظ على ترتيب المحتوى مع تغيّر حجم الشاشة وطول النص.',
        'يهتم باللحظات بين الشاشات أيضًا. ماذا يرى المستخدم أثناء تحميل الصفحة؟ كيف يوضّح النموذج الخطأ؟ وأين يعود تركيز لوحة المفاتيح بعد إغلاق نافذة التفاصيل؟',
        'يتعاون مع المصممين لضبط تجاوب الواجهة، ومع مطوري الخادم لتجربتها ببيانات حقيقية. ويختبر النصوص العربية الطويلة وبطء تحميل الصور وحالات البحث من دون نتائج قبل الإطلاق.',
      ],
    },
  },
  {
    id: 'atef',
    name: { en: 'Atef Zaky', ar: 'عاطف زكي' },
    role: { en: 'Technical Lead', ar: 'قائد الفريق التقني' },
    focus: {
      en: ['Technical leadership', 'System architecture', 'Code review'],
      ar: ['القيادة التقنية', 'معمارية الأنظمة', 'مراجعة الكود'],
    },
    bio: {
      en: [
        'Atef leads Seragit’s engineering team. He works with the client and the business analyst to identify the decisions that will shape a product, from who can access its data to how it will fit into existing systems.',
        'He breaks that direction into a software architecture and a delivery plan. When a feature spans several services, Atef defines their boundaries, agrees on the data they exchange and helps the team test the riskiest assumptions early.',
        'During development, he reviews code with engineers and brings design, front end, back end and IT together for integration decisions. A key part of his role is giving the team a shared understanding of why a technical choice was made.',
        'Before a release, he checks that critical journeys work end to end and that the people operating the system know how to monitor it, respond to issues and maintain it over time.',
      ],
      ar: [
        'يقود عاطف زكي الفريق التقني في سيراجيت. يعمل مع العميل ومحلل الأعمال لتحديد القرارات المؤثرة في المنتج، من صلاحيات الوصول إلى البيانات وحتى طريقة الربط مع الأنظمة الموجودة.',
        'يحوّل هذه الرؤية إلى معمارية للنظام وخطة تنفيذ. وعندما تمتد ميزة واحدة عبر عدة خدمات، يحدّد مسؤولية كل خدمة والبيانات المتبادلة بينها، ويساعد الفريق على اختبار الافتراضات الأكثر حساسية مبكرًا.',
        'يراجع الكود مع المهندسين ويجمع فرق التصميم والواجهات والخوادم وتقنية المعلومات عند اتخاذ قرارات التكامل. ويحرص على أن يفهم كل عضو في الفريق أسباب الاختيارات التقنية وأثرها على باقي المنتج.',
        'قبل الإطلاق، يراجع مسارات الاستخدام الأساسية من البداية للنهاية، ويتأكد من استعداد فريق التشغيل لمتابعة النظام والتعامل مع المشكلات وصيانته مع تطور احتياجات العميل.',
      ],
    },
  },
  {
    id: 'manager',
    name: { en: 'Tarek Aggan', ar: 'طارق عجان' },
    role: { en: 'General Manager', ar: 'المدير العام' },
    focus: {
      en: ['Priorities', 'Team coordination', 'Project delivery'],
      ar: ['تحديد الأولويات', 'التنسيق بين الفرق', 'متابعة التسليم'],
    },
    bio: {
      en: [
        'Tarek brings the client and the team together around a practical question. What will people be able to do on the first day the product is live?',
        'That answer guides which features come first, who owns each decision and where the team needs more support. Tarek and the technical lead review dependencies before they affect delivery.',
        'When a new request comes in, Tarek works with the team to explain its effect on timing and scope so the client can decide what belongs in the next release.',
      ],
      ar: [
        'يجمع طارق عجان العميل والفريق حول سؤال عملي في بداية المشروع. ما الذي سيتمكّن المستخدم من إنجازه في أول يوم بعد إطلاق المنتج؟',
        'على ضوء الإجابة، يحدّد طارق أولويات التنفيذ ومسؤولية كل فريق، ويراجع مع القائد التقني المهام التي يتوقف عليها عمل الآخرين حتى يحصل الفريق على الدعم في الوقت المناسب.',
        'وعند ورود طلب جديد، يوضّح طارق بالتعاون مع الفريق أثره على نطاق العمل وموعد التسليم، ليتمكّن العميل من تحديد ما يحتاجه في الإصدار المقبل.',
      ],
    },
  },
  {
    id: 'ibrahim',
    name: { en: 'Ibrahim Hussien', ar: 'إبراهيم حسين' },
    role: { en: 'Web Developer', ar: 'مطور ويب' },
    focus: {
      en: ['Web interfaces', 'Interactive components', 'Responsive websites'],
      ar: ['واجهات الويب', 'المكوّنات التفاعلية', 'المواقع المتجاوبة'],
    },
    bio: {
      en: [
        'Ibrahim develops interactive websites and web applications. He builds reusable components and connects them to the data people need as they move between pages.',
        'On a comparison page, for example, he keeps the selected options visible while new results load. Visitors can change a filter, check a detail and return to their original selection without losing their place.',
        'He tests these interactions in Arabic and English across browsers and screen sizes, checking reading order, animation performance and touch controls on mobile.',
      ],
      ar: [
        'يطوّر إبراهيم حسين مواقع وتطبيقات ويب تفاعلية. يبني مكوّنات قابلة لإعادة الاستخدام ويربطها بالبيانات التي يحتاج إليها الزائر أثناء تنقّله بين الصفحات.',
        'في صفحة مقارنة مثلًا، يُبقي اختيارات المستخدم ظاهرة أثناء تحميل النتائج الجديدة. يستطيع الزائر تعديل معايير البحث وفتح التفاصيل والعودة إلى اختياراته من دون أن يفقد مكانه في الصفحة.',
        'يختبر هذه التفاعلات بالعربية والإنجليزية على متصفحات وشاشات مختلفة، ويراجع ترتيب القراءة وسلاسة الحركة واستجابة عناصر اللمس على الموبايل.',
      ],
    },
  },
  {
    id: 'amr',
    name: { en: 'Amr Khaled', ar: 'عمرو خالد' },
    role: { en: 'Full Stack Developer', ar: 'مطور متكامل' },
    focus: {
      en: ['Application logic', 'APIs', 'Data modelling'],
      ar: ['منطق التطبيق', 'واجهات البرمجة', 'نمذجة البيانات'],
    },
    bio: {
      en: [
        'Amr builds features across the interface, server and database. He follows a user action through each layer, from the fields on a form to the record a colleague will open later.',
        'Take a quote request. The customer needs immediate feedback on missing details, the server needs to validate the route and the sales team needs a usable record. Amr connects those steps so everyone sees consistent information.',
        'He pays particular attention to repeat submissions, interrupted connections and failed requests. He works with the front-end team to make sure people can correct an error and finish the task without starting over.',
      ],
      ar: [
        'يطوّر عمرو خالد الميزة من واجهة المستخدم إلى الخادم وقاعدة البيانات. يتتبّع كل خطوة بدايةً من الحقول التي يملؤها المستخدم وحتى السجل الذي سيفتحه موظف آخر لاحقًا.',
        'في طلب عرض السعر مثلًا، يحتاج العميل إلى معرفة البيانات الناقصة فورًا، ويحتاج الخادم إلى التحقق من المسار، بينما ينتظر فريق المبيعات طلبًا منظمًا. يربط عمرو هذه الخطوات حتى تصل المعلومات نفسها إلى كل طرف.',
        'يهتم بحالات تكرار الإرسال وانقطاع الاتصال وفشل الطلب. ويتعاون مع فريق الواجهات لتمكين المستخدم من تصحيح الخطأ واستكمال مهمته من حيث توقّف.',
      ],
    },
  },
  {
    id: 'fares',
    name: { en: 'Fares Salem', ar: 'فارس سالم' },
    role: { en: 'Full Stack Developer', ar: 'مطور متكامل' },
    focus: {
      en: ['Web applications', 'Integrations', 'Workflow testing'],
      ar: ['تطبيقات الويب', 'الربط بين الأنظمة', 'اختبار مسارات العمل'],
    },
    bio: {
      en: [
        'Fares builds the workflows that connect customer-facing screens with the tools teams use behind the scenes. His work covers both the web application and the services that keep it up to date.',
        'When an operator changes availability, for example, that change has to reach a listing, its filters and a detail page. Fares traces the update through the system to see where old data might linger and who is allowed to change it.',
        'He works through integrations with other developers, testing what happens when a service responds late or returns an incomplete record. That attention helps the interface explain what is happening while a request is still in progress.',
      ],
      ar: [
        'يبني فارس سالم مسارات العمل التي تربط شاشات العميل بأدوات الإدارة الداخلية. ويشمل عمله تطبيق الويب والخدمات المسؤولة عن تحديث بياناته.',
        'عندما يعدّل موظف التوافر مثلًا، يجب أن يظهر التغيير في قائمة النتائج والفلاتر وصفحة التفاصيل. يتتبّع فارس التحديث عبر النظام لتحديد الأماكن التي قد تظل فيها بيانات قديمة ومن يملك صلاحية تعديلها.',
        'يختبر نقاط الربط مع بقية المطورين، خصوصًا عند تأخّر خدمة خارجية أو وصول سجل غير مكتمل. ويساعد ذلك الواجهة على توضيح ما يحدث للمستخدم أثناء تنفيذ طلبه.',
      ],
    },
  },
  {
    id: 'seif',
    name: { en: 'Seif Taha', ar: 'سيف طه' },
    role: { en: 'IT Specialist', ar: 'أخصائي تقنية المعلومات' },
    focus: {
      en: ['Infrastructure', 'Access management', 'IT support'],
      ar: ['البنية التحتية', 'إدارة الوصول', 'الدعم التقني'],
    },
    bio: {
      en: [
        'Seif looks after the technical environment the team depends on. He helps people get set up with the devices, network connections and access they need to do their work.',
        'When a service becomes unreachable, he traces the issue from the affected device through the network and the application environment. He shares those findings with the engineers so they can narrow down the cause together.',
        'He also focuses on the steps that follow a fix. Clear setup instructions, records of configuration changes and repeatable checks help the next person diagnose a similar issue and restore service.',
      ],
      ar: [
        'يتولى سيف طه متابعة البيئة التقنية التي يعتمد عليها الفريق. يساعد الأعضاء على تجهيز أجهزتهم واتصالات الشبكة والحصول على الصلاحيات اللازمة لعملهم.',
        'عند تعذّر الوصول إلى خدمة، يتتبّع المشكلة من الجهاز المتأثر مرورًا بالشبكة وحتى بيئة تشغيل التطبيق. ويشارك ما توصّل إليه مع المهندسين لتحديد مصدر العطل معًا.',
        'يمتد دوره لما بعد الإصلاح، فيوثّق خطوات الإعداد وتغييرات الضبط وطرق التحقق من عودة الخدمة. وتفيد هذه التفاصيل أي عضو يواجه مشكلة مشابهة لاحقًا.',
      ],
    },
  },
] as const

export type Engineer = typeof engineers[number]
