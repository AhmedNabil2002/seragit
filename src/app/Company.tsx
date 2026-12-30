import { useEffect, useRef, useState } from 'react'
import { BadgeCheck, Check, Cloud, CodeXml, Cpu, Grid2X2, Handshake, Headset, Lightbulb, Minus, PenTool, Plus, ShieldCheck } from 'lucide-react'
import { Label } from './Shared'
import { useLocale } from './locale'
import { engineers } from './engineers'
import { projects } from './projects'
import '../styles/company.css'

// Use the marks on the original partners page. Some of its placeholder
// captions were unrelated to the organizations shown in the artwork.
const customers = [
  [5, 'Schneider Electric', 'شنايدر إلكتريك'],
  [3, 'Ministry of Water Resources and Irrigation', 'وزارة الموارد المائية والري'],
  [13, 'Metito', 'ميتيتو'],
  [11, 'Holding Company for Water and Wastewater', 'الشركة القابضة لمياه الشرب والصرف الصحي'],
  [20, 'GOPA Infra', 'جوبا إنفرا'],
  [8, 'Mechanical and Electrical Department', 'مصلحة الميكانيكا والكهرباء'],
  [16, 'Waste Management Regulatory Authority', 'جهاز تنظيم إدارة المخلفات'],
  [1, 'Ministry of Water Resources and Irrigation, Egypt', 'وزارة الموارد المائية والري، مصر'],
  [2, 'Greater Cairo Sanitary Drainage Company', 'شركة الصرف الصحي للقاهرة الكبرى'],
  [4, 'Greater Cairo Drinking Water Company', 'شركة مياه الشرب بالقاهرة الكبرى'],
  [6, 'Damietta Water Company', 'شركة مياه الشرب بدمياط'],
  [7, 'Dakahlia Water and Wastewater Company', 'شركة مياه الشرب والصرف الصحي بالدقهلية'],
  [9, 'Beheira Water and Wastewater Company', 'شركة مياه الشرب والصرف الصحي بالبحيرة'],
  [10, 'Sharqia Water and Wastewater Company', 'شركة مياه الشرب والصرف الصحي بالشرقية'],
  [12, 'Gharbia Water and Wastewater Company', 'شركة مياه الشرب والصرف الصحي بالغربية'],
  [14, 'Alexandria Sanitary Drainage Company', 'شركة الصرف الصحي بالإسكندرية'],
  [15, 'Mechanical and Electrical Department, Ministry of Water Resources and Irrigation', 'وزارة الموارد المائية والري، مصلحة الميكانيكا والكهرباء'],
  [17, 'Alexandria Water Company', 'شركة مياه الشرب بالإسكندرية'],
  [18, 'Kafr El Sheikh Water and Wastewater Company', 'شركة مياه الشرب والصرف الصحي بكفر الشيخ'],
  [19, '', ''],
] as const

export function Partners() {
  const { lang, t } = useLocale()
  const [expanded, setExpanded] = useState(false)
  const strip = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = strip.current!
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const marks = customers.map(([id, en, ar]) =>
    <li key={id} className={[5, 20, 16].includes(id) ? 'wide-mark' : undefined}>
      <img src={`/partners-color/${id}.png`} width="260" height="260" alt={t(en, ar)} loading="lazy" />
    </li>)

  function logoList(copy = false) {
    return <ul aria-hidden={copy || undefined}>
      {marks[0]}
      {projects.filter(p => p.id !== 'med').map(p => <li key={p.id}>
        <a className="partner-link" href={p.website} target="_blank" rel="noopener noreferrer"
          tabIndex={copy ? -1 : undefined} title={t('Visit website', 'زيارة الموقع') + ' · ' + p.name[lang]}>
          <img src={`/partners-color/${p.id}.webp`} alt={p.name[lang]} loading="lazy" />
        </a>
      </li>)}
      {marks.slice(1)}
    </ul>
  }

  return <section className="clients wrap" id="partners">
    <div className="clients-heading" data-reveal>
      <div>
        <Label>{t('Trusted by industry leaders', 'محل ثقة روّاد الصناعة')}</Label>
        <h2>{t('Powering innovation', 'ندعم الابتكار')}<br />
          <span className="gradient">{t('across industries.', 'في مختلف القطاعات.')}</span>
        </h2>
      </div>
      <div>
        <p>{t('We collaborate with trusted organizations to deliver impactful digital transformation solutions.', 'نتعاون مع مؤسسات رائدة لتطوير حلول للتحول الرقمي تُحدث فرقًا في العمل اليومي.')}</p>
        <button className="text-action" aria-expanded={expanded} aria-controls="client-logos"
          onClick={() => setExpanded(!expanded)}>
          {expanded ? <>{t('Collapse logos', 'طيّ القائمة')}<Minus /></> : <>{t('See all partners', 'كل الشركاء')}<Grid2X2 /></>}
        </button>
      </div>
    </div>
    <div ref={strip} className={expanded ? 'client-grid' : 'client-marquee'} id="client-logos" dir="ltr">
      <div>
        {logoList()}
        {!expanded && logoList(true)}
      </div>
    </div>
  </section>
}

export function Stats() {
  const { t } = useLocale()
  const ref = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(1)
  const figures = [
    [200, '+', t('Projects delivered', 'مشروع مُنجز')],
    [150, '+', t('Happy clients', 'عميل راضٍ')],
    [engineers.length, '', t('Team members', 'أعضاء في الفريق')],
    [10, '+', t('Years of experience', 'سنوات من الخبرة')],
  ] as const
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setProgress(0)
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const update = (now: number) => {
        const elapsed = Math.min(1, Math.max(0, now - start) / 1350)
        setProgress(1 - (1 - elapsed) ** 3)
        if (elapsed < 1) frame = requestAnimationFrame(update)
      }
      frame = requestAnimationFrame(update)
    }, { threshold: 0.25 })
    observer.observe(ref.current!)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [])

  return <section ref={ref} className="figures wrap" aria-label={t('Seragit in numbers', 'سيراجيت بالأرقام')} data-reveal>
    {figures.map(([value, suffix, caption]) => <div key={caption}>
      <strong dir="ltr" aria-hidden="true">{Math.round(value * progress)}<em>{suffix}</em></strong>
      <span className="figure-value" dir="ltr">{value}{suffix}</span>
      <p>{caption}</p>
    </div>)}
  </section>
}

export function CompanyStory() {
  const { t } = useLocale()
  const values = [
    [Lightbulb, t('Innovation', 'الابتكار'), t('Pioneering the future with advanced technology and AI-driven solutions.', 'نطوّر حلولًا جديدة بتقنيات متقدمة تعتمد على الذكاء الاصطناعي.')],
    [Handshake, t('Collaboration', 'التعاون'), t('Fostering teamwork within our company and strong partnerships with our clients.', 'نعزّز العمل الجماعي داخل الشركة ونبني شراكات قوية مع عملائنا.')],
    [ShieldCheck, t('Security', 'الأمان'), t('Ensuring robust, secure, and high-performance solutions.', 'نصمّم أنظمة آمنة ومستقرة تحافظ على أدائها تحت ضغط الاستخدام.')],
    [BadgeCheck, t('Integrity', 'النزاهة'), t('Conducting business with transparency, ethics, and trust.', 'نتعامل مع عملائنا بشفافية واحترام لأخلاقيات المهنة والتزاماتنا.')],
  ] as const
  const people = [
    t('At Seragit, we firmly believe that the strength of our team lies in the unique talents and skills of each individual. We invest time in carefully selecting and hiring people who bring value to our clients and help their colleagues flourish.',
      'في سيراجيت، نؤمن بأن قوة فريقنا تنبع من المواهب والمهارات التي تميّز كل فرد فيه. نخصّص وقتًا لاختيار من يضيفون قيمة لعملائنا ويساعدون زملاءهم على التطوّر.'),
    t('We are committed to building a culture of innovation, collaboration, and excellence. We give our team the latest tools, continuous learning opportunities, and a supportive work environment so they can deliver solutions that exceed our clients’ expectations.',
      'نحرص على ترسيخ ثقافة الابتكار والتعاون والتميّز. نوفر لفريقنا أحدث الأدوات وفرص التعلّم المستمر وبيئة عمل داعمة تساعده على تقديم حلول تتجاوز توقعات عملائنا.'),
    t('We work to create a dynamic and inspiring workplace where talent thrives, ideas flourish, and innovation drives progress. By embracing diversity and fostering teamwork, we build a strong foundation for both individual and collective success.',
      'نعمل على خلق بيئة ملهمة تنمو فيها المواهب وتزدهر الأفكار ويدفع فيها الابتكار عجلة التطور. وباحترام التنوع وتشجيع العمل الجماعي نضع أساسًا متينًا لنجاح كل فرد ونجاح الفريق معًا.'),
  ]
  return <section className="company-story wrap block">
    <div className="story-intro" data-reveal>
      <div className="story-year">
        <div className="orbital-lines" aria-hidden="true"><i /><i /><i /></div>
        <span>{t('Founded in', 'تأسست عام')}</span>
        <strong className="gradient">2012</strong>
      </div>
      <div>
        <Label>{t('Our story', 'قصتنا')}</Label>
        <h2>{t('We build robust software solutions with creative, dedicated offshore teams.', 'نطوّر برمجيات موثوقة لعملائنا حول العالم بفرق مبدعة ومتفرغة.')}</h2>
        <p>{t('Founded in 2012, Seragit has been delivering advanced digital solutions for over ten years. We specialize in custom software, AI-powered automation, enterprise solutions, cybersecurity, and cloud integration, with a strong focus on industrial services.',
          'تأسست سيراجيت عام 2012، ومنذ أكثر من عشر سنوات نقدّم حلولًا رقمية متقدمة. نتخصص في البرمجيات المخصصة والأتمتة بالذكاء الاصطناعي وأنظمة المؤسسات والأمن السيبراني والتكامل السحابي، مع اهتمام خاص بالخدمات الصناعية.')}</p>
        <p>{t('Our expertise spans frontend development, backend development, AI development, sales, IT and cybersecurity, digital product design (UI/UX), and technical support. Together we build scalable, secure, high-performance applications that improve efficiency across industries.',
          'تشمل خبراتنا تطوير الواجهات الأمامية والأنظمة الخلفية والذكاء الاصطناعي والمبيعات وتكنولوجيا المعلومات والأمن السيبراني وتصميم المنتجات الرقمية وتجربة المستخدم والدعم الفني. وبتكامل هذه الخبرات نبني تطبيقات آمنة وعالية الأداء قابلة للتوسع، لرفع كفاءة العمل في مختلف القطاعات.')}</p>
      </div>
    </div>
    <div className="story-aims" data-reveal>
      <div>
        <Label>{t('Our mission', 'مهمتنا')}</Label>
        <p>{t('To be a global leader in AI-powered industrial solutions, transforming businesses with smart, secure, and efficient digital technologies.',
          'أن نكون من روّاد الحلول الصناعية المعتمدة على الذكاء الاصطناعي عالميًا، وأن نطوّر أساليب عمل المؤسسات بتقنيات رقمية ذكية وآمنة وفعّالة.')}</p>
      </div>
      <div>
        <Label>{t('Our vision', 'رؤيتنا')}</Label>
        <p>{t('We empower businesses with intelligent, data-driven solutions that enhance efficiency, reduce costs, and improve operational performance. By integrating AI, automation, and cybersecurity, we help industries adapt as their needs change.',
          'نزوّد الشركات بحلول ذكية تعتمد على البيانات لرفع الكفاءة وخفض التكاليف وتحسين الأداء التشغيلي. ونجمع بين الذكاء الاصطناعي والأتمتة والأمن السيبراني لمواكبة احتياجات القطاعات المختلفة.')}</p>
      </div>
    </div>
    <div className="story-values" data-reveal>
      <Label>{t('Seragit values', 'قيم سيراجيت')}</Label>
      <ul>{values.map(([Icon, title, description]) => <li key={title}>
        <Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p>
      </li>)}</ul>
    </div>
    <div className="story-people" data-reveal>
      <div>
        <Label>{t('Our culture', 'ثقافة العمل')}</Label>
        <h2>{t('People are the key to success', 'فريقنا سرّ نجاحنا')}<em>.</em></h2>
      </div>
      <ol>{people.map((text, i) => <li key={i}><span className="mono">0{i + 1}</span><p>{text}</p></li>)}</ol>
    </div>
  </section>
}

export function Expertise() {
  const { t } = useLocale()
  const [selected, setSelected] = useState(0)
  const services = [
    {
      icon: CodeXml, tab: t('Software', 'البرمجيات'), title: t('Software development', 'تطوير البرمجيات'),
      description: t('Our custom software development service is where lines of code merge with creativity. From conceptualisation to coding, testing, and deployment, our developers craft robust and user-friendly custom software tailored to your needs. Our hybrid systems work across web and mobile platforms.',
        'نمزج البرمجة بالإبداع في تطوير البرمجيات المخصصة. من وضع التصور الأولي إلى كتابة الكود والاختبار والنشر، يطوّر فريقنا برمجيات متينة وسهلة الاستخدام تلائم احتياجاتك. ونصمّم أنظمة هجينة تتكامل عبر منصات الويب والموبايل.'),
      items: [
        t('Web development', 'تطوير مواقع وتطبيقات الويب'),
        t('Mobile app development', 'تطوير تطبيقات الموبايل'),
        t('Customer relationship management (CRM)', 'إدارة علاقات العملاء (CRM)'),
        t('Enterprise resource planning (ERP)', 'تخطيط موارد المؤسسات (ERP)'),
        t('Website maintenance and support', 'صيانة المواقع ودعمها الفني'),
        t('Hybrid system design', 'تصميم الأنظمة الهجينة'),
      ],
    },
    {
      icon: Cpu, tab: t('AI', 'الذكاء الاصطناعي'), title: t('Artificial intelligence', 'الذكاء الاصطناعي'),
      description: t('We tailor our artificial intelligence app development services to your specific requirements, from automating routine work to analysing data and predicting what your business will need next.',
        'نطوّر تطبيقات ذكاء اصطناعي مصممة خصيصًا لاحتياجاتك، من أتمتة المهام المتكررة إلى تحليل البيانات والتنبؤ باحتياجات العمل المقبلة.'),
      items: [
        t('Machine learning model development and deployment', 'تطوير نماذج تعلّم الآلة ونشرها'),
        t('Optical character recognition (OCR)', 'التعرّف الضوئي على الحروف (OCR)'),
        t('Natural language processing (NLP) solutions', 'حلول معالجة اللغات الطبيعية (NLP)'),
        t('Chatbot and virtual assistant development', 'تطوير روبوتات المحادثة والمساعدات الافتراضية'),
        t('Computer vision and image recognition', 'الرؤية الحاسوبية والتعرّف على الصور'),
        t('Voice and speech recognition applications', 'تطبيقات التعرّف على الصوت والكلام'),
        t('Predictive analytics and data forecasting', 'التحليلات التنبؤية والتوقّع بالاعتماد على البيانات'),
        t('AI-driven automation and process optimisation', 'الأتمتة وتحسين الإجراءات بالذكاء الاصطناعي'),
        t('Data mining and pattern recognition', 'التنقيب في البيانات والتعرّف على الأنماط'),
        t('Sentiment analysis and opinion mining', 'تحليل المشاعر واستخراج الآراء'),
        t('AI-powered IoT solutions', 'حلول إنترنت الأشياء المدعومة بالذكاء الاصطناعي'),
        t('AI integration with existing systems', 'دمج الذكاء الاصطناعي في الأنظمة القائمة'),
      ],
    },
    {
      icon: PenTool, tab: t('Design', 'التصميم'), title: t('Digital product design', 'تصميم المنتجات الرقمية'),
      description: t('We turn ideas into immersive digital experiences. Our designers blend aesthetics and functionality, from initial brainstorming to user-focused prototypes that bring your vision to life.',
        'نحوّل الأفكار إلى تجارب رقمية جذّابة. يجمع مصمّمونا بين جمال الشكل وسهولة الاستخدام، من جلسات العصف الذهني الأولى إلى بناء نماذج تفاعلية تنطلق من احتياجات المستخدم.'),
      items: [
        t('User experience design (UX)', 'تصميم تجربة المستخدم (UX)'),
        t('User interface design (UI)', 'تصميم واجهة المستخدم (UI)'),
        t('Design systems', 'أنظمة التصميم'),
        t('Prototyping', 'إعداد النماذج الأولية'),
        t('Branding', 'بناء الهوية البصرية'),
      ],
    },
    {
      icon: Cloud, tab: t('Cloud', 'السحابة'), title: t('Cloud solutions & system integration', 'الحلول السحابية وتكامل الأنظمة'),
      description: t('We help businesses migrate to the cloud, optimize cloud infrastructure, and integrate various software systems for smooth operations.',
        'نساعد الشركات على الانتقال إلى السحابة وتحسين بنيتها التحتية وربط الأنظمة البرمجية المختلفة لضمان سلاسة التشغيل.'),
      items: [
        t('Cloud migration', 'الانتقال إلى السحابة'), 'NGINX', 'Docker & Kubernetes',
        t('API development and integration', 'تطوير واجهات برمجة التطبيقات وربطها'),
        t('Microservices architecture', 'معمارية الخدمات المصغّرة'),
        t('DevOps implementation', 'تطبيق ممارسات التطوير والتشغيل (DevOps)'),
      ],
    },
    {
      icon: ShieldCheck, tab: t('Security', 'الأمان'), title: t('Cybersecurity', 'الأمن السيبراني'),
      description: t('We use robust security protocols to protect your digital assets and critical infrastructure. We work with your team to define who can access each system, how information moves and where it is stored.',
        'نطبّق بروتوكولات أمان لحماية أصولك الرقمية وبنيتك التحتية الحيوية. نحدّد مع فريقك من يمكنه الوصول إلى كل نظام وكيف تنتقل البيانات وأين تُخزّن.'),
      items: [
        t('Data encryption', 'تشفير البيانات'),
        t('Role-based access control', 'صلاحيات الوصول حسب الدور'),
        t('Sophos firewall protection', 'الحماية بجدار Sophos الناري'),
        t('Secure cloud environments', 'تأمين البيئات السحابية'),
        t('Compliance policies', 'سياسات الامتثال'),
      ],
    },
    {
      icon: Headset, tab: t('Support', 'الدعم'), title: t('Project support', 'دعم المشاريع'),
      description: t('We provide comprehensive technical assistance to ensure smooth project execution. Our dedicated support team is here to help you at every stage.',
        'نقدّم مساعدة فنية شاملة لضمان تنفيذ المشروع بسلاسة، وفريق الدعم مستعد لمساعدتك في كل مرحلة.'),
      items: [
        t('Technical consulting', 'الاستشارات التقنية'),
        t('System maintenance and updates', 'صيانة الأنظمة وتحديثها'),
        t('Performance optimization', 'تحسين الأداء'),
        t('Bug fixes and troubleshooting', 'تشخيص الأعطال وإصلاحها'),
        t('Training and documentation', 'التدريب والتوثيق'),
        t('24/7 technical support', 'الدعم الفني على مدار الساعة'),
      ],
    },
  ]
  const service = services[selected]
  return <section className="expertise wrap block" id="expertise">
    <div className="expertise-intro" data-reveal>
      <div>
        <Label>{t('Our work speaks for itself', 'أعمالنا تتحدّث عنّا')}</Label>
        <h2>{t('Your digital backbone for', 'أساسك الرقمي لتحقيق')}{' '}
          <span className="gradient">{t('industrial transformation.', 'التحوّل الصناعي.')}</span>
        </h2>
      </div>
      <div>
        <p>{t('We design, build, and scale industrial software solutions that optimize operations, enhance efficiency, and accelerate business growth.',
          'نصمّم ونطوّر برمجيات صناعية تتوسّع مع احتياجاتك، لتحسين العمليات ورفع الكفاءة وتسريع نمو أعمالك.')}</p>
      </div>
    </div>
    <div className="expertise-switch" role="group" aria-label={t('Explore a service', 'استكشف إحدى الخدمات')}>
      {services.map(({ icon: Icon, tab }, i) => <button key={i} aria-pressed={i === selected}
        aria-controls="service-details" onClick={() => setSelected(i)}>
        <Icon aria-hidden="true" />{tab}
      </button>)}
    </div>
    <div aria-live="polite" id="service-details">
      <div className="expertise-content" key={selected}>
        <div>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
        <ul>{service.items.map(text => <li key={text}><Check aria-hidden="true" />{text}</li>)}</ul>
      </div>
    </div>
  </section>
}

type Technology = [name: string, asset?: number]

export function Tools() {
  const { t } = useLocale()
  const [filter, setFilter] = useState(0)
  const groups: [string, Technology[]][] = [
    [t('Web & mobile', 'الويب والموبايل'), [['HTML5', 17], ['CSS3', 16], ['JavaScript', 4], ['TypeScript'], ['React'], ['React Native', 1], ['Vue.js'], ['Webform', 20]]],
    [t('Backend', 'الأنظمة الخلفية'), [['Python', 6], ['Node.js', 10], ['FastAPI', 21], ['.NET', 23], ['C#'], ['PHP'], ['Laravel'], ['Java']]],
    [t('Data & industry', 'البيانات والصناعة'), [['SQL Server', 2], ['MySQL'], ['PostgreSQL'], ['MongoDB', 8], ['Firebase', 7], ['Stimulsoft', 14], ['SCADA', 24], ['Power BI', 26]]],
    [t('Cloud & security', 'السحابة والأمان'), [[t('Cloud monitoring', 'مراقبة الخدمات السحابية'), 18], ['NGINX', 9], ['IIS', 11], ['Sophos', 13], ['Docker'], ['Kubernetes']]],
    [t('Design & workflow', 'التصميم وأدوات العمل'), [['Figma', 3], ['Miro', 22], ['Git', 12], ['GitHub', 15], ['Postman', 25]]],
  ]
  const visible = filter ? groups[filter - 1][1] : groups.flatMap(([, tools]) => tools)
  return <section className="tech block" id="tools">
    <div className="wrap">
      <div data-reveal>
        <Label>{t('Technology and tools', 'التقنيات والأدوات')}</Label>
        <h2>{t('Tools we use in Seragit projects', 'أدوات نستخدمها في مشاريع سيراجيت')}<em>.</em></h2>
      </div>
      <div className="tech-switch" role="group" aria-label={t('Filter tools by field', 'تصفية الأدوات حسب المجال')}>
        {[t('All', 'الكل'), ...groups.map(([name]) => name)].map((name, i) =>
          <button className="pill" key={i} aria-pressed={filter === i} aria-controls="tech-list" onClick={() => setFilter(i)}>{name}</button>)}
      </div>
      <ul id="tech-list" aria-live="polite" className="tech-grid">
        {visible.map(([name, id], i) => <li key={name} title={name} dir="auto" style={{animationDelay: (i % 7) * 45 + 'ms'}}>
          {id ? <img src={new URL(`../assets/images/Tools/tool${id}.png`, import.meta.url).href} alt={name}
            width="260" height="260" loading="lazy" /> : <span>{name}</span>}
        </li>)}
      </ul>
    </div>
  </section>
}

export function FAQ() {
  const { t } = useLocale()
  const questions = [
    [t('Where do we start?', 'من أين نبدأ؟'),
      t('Send us the problem you want to solve, the people who will use the product and any deadlines. We’ll use those details to plan the first conversation.', 'أرسل لنا وصف المشكلة والفئة التي ستستخدم المنتج وأي مواعيد مستهدفة، لنحضّر معك أول جلسة تخطيط.')],
    [t('What industries and businesses do you collaborate with?', 'ما القطاعات والمؤسسات التي تتعاونون معها؟'),
      t('We partner with industrial service providers, manufacturing firms, government organizations, and enterprises that require advanced maintenance management (CMMS), risk-based asset management (EAM), AI-driven automation, and cybersecurity solutions. Our expertise spans sectors where operational efficiency and security are critical.',
        'نتعاون مع مقدمي الخدمات الصناعية والمصانع والجهات الحكومية والمؤسسات التي تحتاج إلى أنظمة إدارة الصيانة المحوسبة (CMMS)، وإدارة أصول المؤسسات وفق المخاطر (EAM)، والأتمتة بالذكاء الاصطناعي وحلول الأمن السيبراني. وتمتد خبرتنا إلى القطاعات التي تعتمد على كفاءة التشغيل والأمان.')],
    [t('How do you ensure confidentiality and security?', 'كيف تحافظون على سرية البيانات وأمانها؟'),
      t('Security is at the core of everything we build. We implement enterprise-grade encryption, strict access controls, firewall protection (Sophos), secure cloud environments, and compliance-driven policies to safeguard client data and maintain regulatory standards.',
        'نضع الأمان في صميم كل ما نطوّره. نستخدم التشفير المخصص للمؤسسات وضوابط وصول صارمة وجدران حماية Sophos وبيئات سحابية آمنة، ونطبّق سياسات تحمي بيانات العملاء وتراعي المتطلبات التنظيمية.')],
    [t('What is the ideal team size for a project?', 'ما حجم الفريق المناسب للمشروع؟'),
      t('The team size varies with the project’s scale and complexity. A customized digital solution may involve a project manager, CMMS/EAM specialists, AI engineers, frontend and backend developers, UI/UX designers, cybersecurity experts, and quality assurance (QA) specialists.',
        'يتحدد حجم الفريق وفق نطاق المشروع ودرجة تعقيده. قد يشمل مدير مشروع ومتخصصين في إدارة الصيانة والأصول ومهندسي ذكاء اصطناعي ومطوري الواجهات والأنظمة الخلفية ومصممي تجربة المستخدم وخبراء الأمن السيبراني ومتخصصي ضمان الجودة.')],
    [t('How do you ensure successful project execution?', 'كيف تضمنون نجاح تنفيذ المشروع؟'),
      t('We follow a structured methodology that includes needs assessment, agile development, performance testing, regular client collaboration, and post-deployment support.',
        'نبدأ بتقييم الاحتياجات، ثم نتّبع منهجية التطوير المرن مع اختبار الأداء والمراجعة المنتظمة مع العميل، ونستمر في تقديم الدعم بعد الإطلاق.')],
    [t('Can you work with our existing system?', 'هل يمكنكم الربط مع نظامنا الحالي؟'),
      t('Yes. We review the system, available APIs and data structure with your team before proposing an integration or a phased migration.', 'نعم، نراجع مع فريقك النظام وواجهات البرمجة المتاحة وهيكل البيانات قبل اقتراح طريقة للربط أو الانتقال التدريجي.')],
    [t('Do you rely on third-party outsourcing for development?', 'هل تستعينون بشركات خارجية في التطوير؟'),
      t('No, we maintain complete in-house control over development, security, and project execution. This lets us manage quality, confidentiality, and collaboration throughout the project lifecycle.',
        'لا، يتولى فريقنا الداخلي إدارة التطوير والأمان وتنفيذ المشروع بالكامل. يتيح لنا ذلك متابعة الجودة والسرية والتنسيق بين أعضاء الفريق طوال مراحل المشروع.')],
    [t('Do you provide technical support and maintenance after project completion?', 'هل تقدّمون الدعم الفني والصيانة بعد انتهاء المشروع؟'),
      t('Yes, we offer long-term support, system upgrades, and technical maintenance to ensure performance, security, and adaptability. We agree on a plan with your team for monitoring, training and future releases.',
        'نعم، نقدّم دعمًا طويل الأمد وترقيات للأنظمة وصيانة فنية للحفاظ على الأداء والأمان والقدرة على مواكبة التغيير. ونتفق مع فريقك على خطة للمتابعة والتدريب والإصدارات المقبلة.')],
  ]
  return <section className="wrap block faq company-faq" id="faq" data-reveal>
    <Label>{t('Working together', 'العمل معنا')}</Label>
    <h2>{t('Frequently asked questions', 'الأسئلة الشائعة')}<em>.</em></h2>
    {questions.map(([question, answer], i) => <details key={i}>
      <summary>{question}<Plus aria-hidden="true" /></summary>
      <p>{answer}</p>
    </details>)}
  </section>
}
