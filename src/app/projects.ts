export const projects = [
  {
    id: 'onjet',
    website: 'https://onjet.seragit.com/',
    companySite: 'https://onjetexpress.com/',
    name: { en: 'ON Jet Express', ar: 'أون جيت إكسبريس' },
    category: { en: 'Transport & logistics', ar: 'النقل والخدمات اللوجستية' },
    product: { en: 'Bilingual website', ar: 'موقع ثنائي اللغة' },
    intro: {
      en: 'A freight website that takes shippers from exploring Egyptian ports to requesting a quote for a specific route.',
      ar: 'موقع يتيح لشركات الشحن استكشاف الموانئ المصرية وطلب عرض سعر لمسار محدد.',
    },
    challenge: {
      en: 'Moving a container involves several decisions. Which port serves the destination? What kind of truck does the cargo need? ON Jet needed a way to answer those questions before a customer picked up the phone.',
      ar: 'يحتاج العميل لتحديد ميناء الوصول ونوع الشاحنة المناسبة لحمولته. أرادت أون جيت أن يجد إجابات واضحة عن هذه الأسئلة قبل الاتصال بفريق المبيعات.',
    },
    solution: {
      en: 'The site follows a container from crane to truck as visitors scroll. They can explore the fleet, check port coverage and send their route and cargo details to the team through WhatsApp. The journey works in both Arabic and English.',
      ar: 'يتابع الزائر رحلة الحاوية من الرافعة إلى الشاحنة أثناء تصفح الموقع. ويمكنه استعراض الأسطول والموانئ المتاحة ثم إرسال تفاصيل المسار والحمولة للفريق عبر واتساب بالعربية أو الإنجليزية.',
    },
    features: {
      en: ['Scroll-driven animation', 'Port & fleet directory', 'Route-based quotes'],
      ar: ['حركة تفاعلية مع التمرير', 'دليل الموانئ والأسطول', 'تسعير حسب مسار الشحن'],
    },
    alt: {
      en: ['ON Jet Express homepage showing the truck fleet', 'Animated container loading sequence on the Arabic site'],
      ar: ['صفحة أون جيت الرئيسية وأسطول النقل', 'مشهد تحميل الحاوية في الموقع العربي'],
    },
  },
  {
    id: 'doroub',
    website: 'https://doroub.seragit.com/',
    name: { en: 'Doroub Travel', ar: 'دروب للسياحة' },
    category: { en: 'Religious tourism', ar: 'السياحة الدينية' },
    product: { en: 'Travel platform', ar: 'منصة رحلات' },
    intro: {
      en: 'A guide to Hajj and Umrah that helps pilgrims compare packages and choose a trip that fits their needs.',
      ar: 'منصة للحج والعمرة تساعد ضيوف الرحمن على مقارنة البرامج واختيار الرحلة الأنسب لهم.',
    },
    challenge: {
      en: 'For someone planning a first pilgrimage, a list of prices tells only part of the story. Travellers need to understand the itinerary, where they will stay and what each package includes.',
      ar: 'عند التخطيط لأول رحلة حج أو عمرة، يحتاج المسافر لمعرفة تفاصيل الإقامة وخط سير الرحلة والخدمات المشمولة في كل برنامج إلى جانب السعر.',
    },
    solution: {
      en: 'An interactive advisor narrows the options before visitors compare packages. Each programme brings dates, accommodation and travel details together. A pilgrim guide supports preparation, and the Doroub team can update programmes through a content management system.',
      ar: 'يقترح المساعد التفاعلي رحلات تناسب تفضيلات الزائر، ويعرض كل برنامج المواعيد والإقامة وتفاصيل السفر لتسهيل المقارنة. ويضم الموقع دليلًا للمناسك ونظامًا يتيح لفريق دروب تحديث البرامج.',
    },
    features: {
      en: ['Trip advisor', 'Package comparison', 'Pilgrim guide'],
      ar: ['مساعد اختيار الرحلة', 'مقارنة البرامج', 'دليل المناسك'],
    },
    alt: {
      en: ['Doroub Travel’s Arabic homepage for Hajj and Umrah', 'Umrah programme with dates and hotel details'],
      ar: ['الصفحة الرئيسية لموقع دروب للحج والعمرة', 'تفاصيل برنامج العمرة ومواعيده وفنادقه'],
    },
  },
  {
    id: 'med',
    website: 'https://med.mwri.gov.eg',
    name: { en: 'MED', ar: 'مصلحة الميكانيكا والكهرباء' },
    category: { en: 'Water infrastructure', ar: 'البنية التحتية للمياه' },
    product: { en: 'Asset management', ar: 'إدارة الأصول' },
    intro: {
      en: 'A maintenance and asset management platform for the Mechanical and Electrical Department of Egypt’s Ministry of Water Resources and Irrigation.',
      ar: 'نظام لإدارة الأصول والصيانة بمصلحة الميكانيكا والكهرباء التابعة لوزارة الموارد المائية والري المصرية.',
    },
    challenge: {
      en: 'When a pump fails, engineers need its maintenance history and operations teams need to know what is happening across facilities. Both depend on the same equipment records.',
      ar: 'عند تعطل مضخة، يحتاج المهندسون لمعرفة تاريخ صيانتها، بينما يتابع مسؤولو التشغيل حالة المنشآت المختلفة. ويعتمد الطرفان على دقة سجلات المعدات.',
    },
    solution: {
      en: 'The ministry’s departments share one equipment register. It connects each asset to its performance readings, failure reports and preventive maintenance schedule. Engineers update the record at the facility. Managers can review the latest changes across sites.',
      ar: 'تستخدم إدارات الوزارة سجلًا موحدًا يربط كل معدّة بقراءات الأداء وتقارير الأعطال وجدول الصيانة الوقائية. يحدّث المهندسون السجل في المحطة، ويتابع المديرون آخر التغييرات في مختلف المواقع.',
    },
    features: {
      en: ['Equipment registry', 'Maintenance scheduling', 'Role-based access'],
      ar: ['سجلات المعدات', 'جدولة الصيانة', 'صلاحيات المستخدمين'],
    },
    alt: {
      en: ['MED asset management platform screens', 'Arabic equipment dashboard and login'],
      ar: ['شاشات نظام الإدارة الفنية للأصول', 'لوحة متابعة المعدات وتسجيل الدخول'],
    },
  },
] as const

export type Project = typeof projects[number]

export const archiveCategories = {
  enterprise: { en: 'Enterprise', ar: 'أنظمة المؤسسات' },
  analytics: { en: 'Data & analytics', ar: 'البيانات والتحليلات' },
  monitoring: { en: 'Monitoring & security', ar: 'المراقبة والأمن' },
} as const

export const projectArchive = [
  {
    group: 'enterprise',
    name: { en: 'Fleet', ar: 'فليت' },
    description: {
      en: 'A transport management system for coordinating fleets and logistics.',
      ar: 'نظام لشركات النقل يربط إدارة الأسطول بتنسيق العمليات اللوجستية.',
    },
  },
  {
    group: 'analytics',
    name: { en: 'EGYVISA', ar: 'EGYVISA' },
    description: {
      en: 'An aviation database linking aircraft, airports and flight operations.',
      ar: 'قاعدة بيانات لقطاع الطيران تربط الطائرات والمطارات بعمليات التشغيل.',
    },
  },
  {
    group: 'analytics',
    name: { en: 'Medical', ar: 'ميديكال' },
    description: {
      en: 'A water quality platform that uses AI to monitor readings and predict changes.',
      ar: 'منصة تستخدم الذكاء الاصطناعي لمراقبة قراءات جودة المياه والتنبؤ بتغيراتها.',
    },
  },
  {
    group: 'monitoring',
    name: { en: 'Cybersecurity dashboard', ar: 'لوحة الأمن السيبراني' },
    description: {
      en: 'A monitoring dashboard for enterprise security teams to detect threats.',
      ar: 'لوحة متابعة تساعد فرق أمن المعلومات في المؤسسات على رصد التهديدات.',
    },
  },
  {
    group: 'enterprise',
    name: { en: 'ERP solution', ar: 'تخطيط موارد المؤسسات' },
    description: {
      en: 'A resource planning system tailored to manufacturing operations.',
      ar: 'نظام لتخطيط موارد المؤسسات صُمّم وفق متطلبات عمليات التصنيع.',
    },
  },
  {
    group: 'enterprise',
    name: { en: 'Asset management', ar: 'إدارة الأصول' },
    description: {
      en: 'An asset tracking system for large logistics operations.',
      ar: 'نظام لتتبّع الأصول في العمليات اللوجستية واسعة النطاق.',
    },
  },
  {
    group: 'analytics',
    name: { en: 'Data analytics platform', ar: 'منصة تحليل البيانات' },
    description: {
      en: 'A business intelligence dashboard with real-time data and predictive models.',
      ar: 'لوحة لذكاء الأعمال تعرض البيانات اللحظية وتوقعات النماذج التحليلية.',
    },
  },
  {
    group: 'monitoring',
    name: { en: 'Industrial IoT', ar: 'إنترنت الأشياء الصناعي' },
    description: {
      en: 'A connected system for monitoring and controlling manufacturing plants.',
      ar: 'نظام يربط معدات المصانع لمراقبة عمليات الإنتاج والتحكم فيها.',
    },
  },
] as const
