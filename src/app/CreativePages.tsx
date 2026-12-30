import { useState } from 'react'
import { Activity, AlertTriangle, ArrowUpRight, CheckCircle2, Cpu, Database, Layers, Lock, Play, Rocket, Server, ShieldCheck, Sparkles, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Label } from './Shared'
import { Tools } from './Company'
import { useLocale } from './locale'
import '../styles/creative.css'

export function ProcessPage() {
  const { lang, t } = useLocale()
  const [active, setActive] = useState(0)

  const phases = [
    {
      num: '01',
      icon: Workflow,
      owner: { en: 'Led by Ahmed Mosalam · Business Analysis', ar: 'بقيادة أحمد مسلم · تحليل الأعمال' },
      title: { en: 'Discovery & Process Mapping', ar: 'الاستكشاف وتحليل العمليات' },
      summary: {
        en: 'We shadow real workflows before writing a single line of code, mapping approvals, edge cases, and operational bottlenecks.',
        ar: 'نبدأ بفهم سير العمل الفعلي قبل كتابة أي سطر كود، ونوثّق الصلاحيات والحالات الاستثنائية ونقاط الاختناق اليومية.',
      },
      deliverables: {
        en: ['Stakeholder workshops & field observation', 'User stories & acceptance criteria', 'Data flow & permission matrix'],
        ar: ['ورش عمل ومقابلات ميدانية مع فرق التشغيل', 'قصص المستخدمين ومعايير القبول الواضحة', 'مصفوفة الصلاحيات وتدفق البيانات'],
      },
      artifact: {
        en: 'Requirements · Verified user stories',
        ar: 'وثيقة المتطلبات · سيناريوهات استخدام معتمدة',
      },
    },
    {
      num: '02',
      icon: Layers,
      owner: { en: 'Led by Atef Zaky · System Architecture', ar: 'بقيادة عاطف زكي · معمارية الأنظمة' },
      title: { en: 'Architecture & Technical Blueprint', ar: 'المعمارية التقنية وخطة البناء' },
      summary: {
        en: 'We define each service’s responsibilities, database schemas, API contracts, and the steps that keep the system running if a server goes offline.',
        ar: 'نحدّد مسؤوليات كل خدمة وهيكل قواعد البيانات وعقود واجهات البرمجة وخطوات استمرار التشغيل عند تعطل أحد الخوادم.',
      },
      deliverables: {
        en: ['Database schema & indexing strategy', 'API contract & third-party integration map', 'High-availability & disaster recovery plan'],
        ar: ['تصميم قاعدة البيانات وفهرسة الاستعلامات', 'خريطة التكامل وواجهات البرمجة (APIs)', 'خطة التوافر العالي والتعافي من الأعطال'],
      },
      artifact: {
        en: 'Architecture · Availability targets',
        ar: 'المخطط المعماري · أهداف توافر الخدمة',
      },
    },
    {
      num: '03',
      icon: Sparkles,
      owner: { en: 'Bilingual Design System · RTL & LTR', ar: 'نظام تصميم ثنائي اللغة · عربي وإنجليزي' },
      title: { en: 'Interactive Prototyping & UI Systems', ar: 'النماذج التفاعلية وأنظمة الواجهات' },
      summary: {
        en: 'Every journey is prototyped in Arabic and English first, validating readability, contrast, and responsive flow on real devices.',
        ar: 'نصمّم ونختبر كل مسار باللغتين العربية والإنجليزية أولًا لضمان وضوح القراءة وسلاسة الاستخدام على كل الشاشات.',
      },
      deliverables: {
        en: ['Interactive Figma prototypes', 'Reusable RTL/LTR component library', 'WCAG accessibility & touch ergonomics'],
        ar: ['نماذج تفاعلية قابلة للتجربة المباشرة', 'مكتبة مكوّنات تدعم العربية والإنجليزية', 'اختبار سهولة الوصول وتجربة الهواتف'],
      },
      artifact: {
        en: 'Design system · Bilingual components',
        ar: 'نظام التصميم · مكوّنات ثنائية اللغة',
      },
    },
    {
      num: '04',
      icon: Cpu,
      owner: { en: 'Amr & Fares · Full stack / Ibrahim & Ahmed Nabil · Web development', ar: 'عمرو وفارس · التطوير المتكامل / إبراهيم وأحمد نبيل · تطوير الويب' },
      title: { en: 'Full-Stack & AI Implementation', ar: 'التطوير المتكامل والذكاء الاصطناعي' },
      summary: {
        en: 'In two-week sprints, our engineers ship production features, predictive AI models, and automated tests with transparent demos.',
        ar: 'نعمل في دورات تطوير مدّتها أسبوعان لبناء الواجهات والخدمات ونماذج التنبؤ واختبارها آليًا، ونعرض النتائج على العميل في نهاية كل دورة.',
      },
      deliverables: {
        en: ['Type-safe React, Node.js, .NET & Python services', 'Predictive analytics & OCR/NLP pipelines', 'Peer code reviews & automated test suites'],
        ar: ['خدمات React وNode.js و.NET وPython موثوقة', 'نماذج تنبؤ وأتمتة ذكية للبيانات', 'مراجعة الكود والاختبارات الآلية المستمرة'],
      },
      artifact: {
        en: 'Release candidate · Automated test report',
        ar: 'إصدار تجريبي · تقرير الاختبارات الآلية',
      },
    },
    {
      num: '05',
      icon: ShieldCheck,
      owner: { en: 'Led by Seif Taha · Infrastructure & Security', ar: 'بقيادة سيف طه · البنية التحتية والأمان' },
      title: { en: 'Cloud Hardening & Security Audit', ar: 'التأمين السحابي واختبارات الأمان' },
      summary: {
        en: 'Before launch, we configure role-based access control, Sophos firewall rules, TLS encryption, and containerized cloud scaling.',
        ar: 'قبل الإطلاق نضبط صلاحيات الأدوار وجدران الحماية Sophos وتشفير البيانات والبيئة السحابية القابلة للتوسع.',
      },
      deliverables: {
        en: ['Role-based access & audit logging', 'Sophos firewall & Azure/Docker hardening', 'Load testing under peak traffic'],
        ar: ['صلاحيات دقيقة وسجلات تدقيق شاملة', 'تأمين الخوادم عبر Sophos وDocker وAzure', 'اختبار التحمّل تحت أقصى ضغط تشغيل'],
      },
      artifact: {
        en: 'Security audit · Risk review',
        ar: 'تدقيق الأمان · مراجعة المخاطر',
      },
    },
    {
      num: '06',
      icon: Rocket,
      owner: { en: '24/7 Operations · Training & Evolution', ar: 'تشغيل ٢٤/٧ · التدريب والتطوير المستمر' },
      title: { en: 'Launch, Training & Continuous Support', ar: 'الإطلاق والتدريب والدعم المستمر' },
      summary: {
        en: 'We train field technicians and managers on-site, monitor telemetry 24/7, and keep evolving the platform as your business grows.',
        ar: 'ندرب فرق التشغيل ميدانيًا، ونتابع أداء المنصة على مدار الساعة، ونطوّر قدراتها باستمرار مع نمو أعمالكم.',
      },
      deliverables: {
        en: ['On-site staff training & playbooks', 'Real-time uptime & alert monitoring', 'Iterative feature releases & SLA support'],
        ar: ['تدريب عملي للفرق وأدلة تشغيل واضحة', 'مراقبة لحظية للأداء والتنبيهات المبكرة', 'تحديثات مستمرة ودعم فني مضمون'],
      },
      artifact: {
        en: 'Production · 24/7 monitoring',
        ar: 'التشغيل الفعلي · متابعة على مدار الساعة',
      },
    },
  ] as const

  const current = phases[active]
  const ActiveIcon = current.icon

  return (
    <div className="page wrap block creative-page">
      <div className="creative-hero" data-reveal>
        <div>
          <Label>{t('Engineering methodology', 'منهجية الهندسة')}</Label>
          <h1>
            {t('From first sketch to', 'من الفكرة الأولى إلى')}{' '}
            <span className="gradient">{t('production scale.', 'منظومة متكاملة.')}</span>
          </h1>
          <p className="creative-lead">
            {t(
              'Explore the six stages of a Seragit project. See who takes part, what we test and what your team receives at each step.',
              'استكشف المراحل الست لتنفيذ مشروعك في سيراجيت، وتعرّف على المشاركين والاختبارات وما يتسلّمه فريقك في كل مرحلة.'
            )}
          </p>
        </div>
        <div className="process-pulse-card">
          <div className="pulse-row">
            <span className="studio-dot" />
            <strong>{t('SERAGIT DELIVERY STAGES', 'مراحل التنفيذ في سيراجيت')}</strong>
          </div>
          <div className="pulse-bars">
            {phases.map((p, i) => (
              <button
                key={p.num}
                type="button"
                className={'pulse-bar' + (i <= active ? ' lit' : '')}
                onClick={() => setActive(i)}
                aria-label={p.title[lang]}
                aria-pressed={i === active}
                aria-controls="phase-details"
              >
                <span>{p.num}</span>
              </button>
            ))}
          </div>
          <code>{current.artifact[lang]}</code>
        </div>
      </div>

      <div className="process-grid" data-reveal>
        <div className="process-steps" role="group" aria-label={t('Delivery phases', 'مراحل التنفيذ')}>
          {phases.map((p, i) => {
            const Icon = p.icon
            const chosen = i === active
            return (
              <button
                key={p.num}
                aria-pressed={chosen}
                aria-controls="phase-details"
                className={'process-tab' + (chosen ? ' active' : '')}
                onClick={() => setActive(i)}
              >
                <span className="mono">{p.num}</span>
                <Icon size={20} />
                <span>
                  <strong>{p.title[lang]}</strong>
                  <small>{p.owner[lang]}</small>
                </span>
              </button>
            )
          })}
        </div>

        <div className="process-detail" id="phase-details" aria-labelledby="phase-title" role="region" key={active}>
          <div className="detail-badge">
            <ActiveIcon size={22} />
            <span>{current.owner[lang]}</span>
          </div>
          <h2 id="phase-title">{current.title[lang]}</h2>
          <p>{current.summary[lang]}</p>
          <Label>{t('Key deliverables', 'المخرجات الرئيسية')}</Label>
          <ul className="detail-list">
            {current.deliverables[lang].map(item => (
              <li key={item}>
                <CheckCircle2 size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="detail-footer">
            <span className="artifact-chip">{current.artifact[lang]}</span>
            <Link className="pill primary" to="/services#contact">
              {t('Start a project with us', 'ابدأ مشروعك معنا')} <ArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SolutionsPage() {
  const { lang, t } = useLocale()
  const [station, setStation] = useState(0)
  const [simulatedFault, setSimulatedFault] = useState(false)

  const stations = [
    {
      name: { en: 'El-Max Pumping Station · Unit 04', ar: 'محطة رفع المكس · وحدة ٠٤' },
      flow: t('4.8 m³/s', '٤٫٨ م³/ث'),
      temp: simulatedFault ? t('94 °C', '٩٤ °م') : t('62 °C', '٦٢ °م'),
      vibration: simulatedFault ? t('7.9 mm/s', '٧٫٩ مم/ث') : t('1.4 mm/s', '١٫٤ مم/ث'),
      uptime: simulatedFault ? '96.4%' : '99.94%',
      labels: [t('Flow rate', 'معدل التدفّق'), t('Temperature', 'الحرارة'), t('Vibration', 'الاهتزاز')],
      status: simulatedFault
        ? { en: 'Bearing vibration exceeded the normal range. The system issued work order WO-419.', ar: 'تجاوز اهتزاز المحمل المعدل الطبيعي، فأصدر النظام أمر الصيانة WO-419 تلقائيًا.' }
        : { en: 'All SCADA sensor readings are within their normal ranges.', ar: 'جميع قراءات حسّاسات نظام SCADA ضمن المعدلات الطبيعية.' },
    },
    {
      name: { en: 'Alexandria Logistics Hub · Fleet Gate', ar: 'مركز لوجستيات الإسكندرية · بوابة الأسطول' },
      flow: t('128 containers/day', '١٢٨ حاوية يوميًا'),
      temp: simulatedFault ? t('42 min late', 'تأخير ٤٢ دقيقة') : t('On schedule', 'في الموعد'),
      vibration: simulatedFault ? t('Berth B2 busy', 'الرصيف B2 مشغول') : t('Gate clear', 'البوابة متاحة'),
      uptime: simulatedFault ? '97.1%' : '99.98%',
      labels: [t('Throughput', 'حجم المناولة'), t('Schedule', 'الجدول الزمني'), t('Gate status', 'حالة البوابة')],
      status: simulatedFault
        ? { en: 'Route congestion detected — AI rerouted 6 trucks via Gate 4', ar: 'ازدحام في الرصيف — أعاد الذكاء الاصطناعي توجيه ٦ شاحنات عبر بوابة ٤' }
        : { en: 'Live GPS, customs clearance & container telemetry synced', ar: 'مزامنة لحظية لمسارات الشاحنات والتخليص الجمركي والحاويات' },
    },
    {
      name: { en: 'Enterprise SOC & Cloud Cluster', ar: 'مركز الأمن السيبراني والسحابة المؤسسية' },
      flow: t('14,200 req/min', '١٤٬٢٠٠ طلب بالدقيقة'),
      temp: simulatedFault ? t('38 IPs blocked', 'حظر ٣٨ عنوانًا') : t('No threats', 'لا تهديدات'),
      vibration: simulatedFault ? t('Sophos WAF active', 'جدار Sophos نشط') : t('TLS 1.3 verified', 'تشفير TLS 1.3 فعّال'),
      uptime: '99.99%',
      labels: [t('Requests', 'الطلبات'), t('Threats', 'التهديدات'), t('Protection', 'الحماية')],
      status: simulatedFault
        ? { en: 'Anomalous login burst neutralized by role-based zero-trust policy', ar: 'تم إحباط محاولة دخول غير طبيعية تلقائيًا عبر سياسات الصلاحيات' }
        : { en: 'PostgreSQL replicas, Kubernetes pods & firewall healthy', ar: 'قواعد البيانات وخوادم السحابة وجدار الحماية تعمل بكفاءة كاملة' },
    },
  ] as const

  const current = stations[station]

  return (
    <div className="creative-page">
      <section className="page wrap block">
        <div className="creative-hero" data-reveal>
          <div>
            <Label>{t('Industrial & AI Solutions Lab', 'مختبر الحلول الصناعية والذكاء الاصطناعي')}</Label>
            <h1>
              {t('Software engineered for', 'برمجيات تدعم')}{' '}
              <span className="gradient">{t('critical operations.', 'العمليات الحيوية.')}</span>
            </h1>
            <p className="creative-lead">
              {t(
                'Explore how Seragit connects SCADA telemetry, CMMS maintenance, fleet logistics, and cybersecurity into unified real-time command centers.',
                'استكشف كيف تربط سيراجيت حساسات التشغيل وأنظمة الصيانة واللوجستيات والأمن السيبراني في لوحة تحكم لحظية متكاملة.'
              )}
            </p>
          </div>
        </div>

        <section className="lab-console" data-reveal>
          <Label>{t('Interactive simulation · Sample data', 'محاكاة تفاعلية ببيانات توضيحية')}</Label>
          <div className="lab-top">
            <div className="lab-tabs">
              {stations.map((s, i) => (
                <button
                  key={s.name.en}
                  type="button"
                  aria-pressed={i === station}
                  onClick={() => { setStation(i); setSimulatedFault(false) }}
                >
                  {s.name[lang]}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={'pill ' + (simulatedFault ? '' : 'primary')}
              onClick={() => setSimulatedFault(f => !f)}
            >
              {simulatedFault ? <Play size={16} /> : <AlertTriangle size={16} />}
              {simulatedFault ? t('Reset to normal', 'العودة للوضع الطبيعي') : t('Simulate an incident', 'محاكاة حالة طارئة')}
            </button>
          </div>

          <div className="lab-metrics">
            <div className="lab-card">
              <span><Activity size={16} /> {current.labels[0]}</span>
              <strong>{current.flow}</strong>
            </div>
            <div className={'lab-card' + (simulatedFault ? ' warn' : '')}>
              <span><Cpu size={16} /> {current.labels[1]}</span>
              <strong>{current.temp}</strong>
            </div>
            <div className={'lab-card' + (simulatedFault ? ' warn' : '')}>
              <span><Server size={16} /> {current.labels[2]}</span>
              <strong>{current.vibration}</strong>
            </div>
            <div className="lab-card">
              <span><Lock size={16} /> {t('Availability', 'توافر الخدمة')}</span>
              <strong><bdi dir="ltr">{current.uptime}</bdi></strong>
            </div>
          </div>

          <div role="status" className={'lab-status' + (simulatedFault ? ' warn' : '')}>
            <span className="studio-dot" />
            <p>{current.status[lang]}</p>
          </div>
        </section>

        {/* Solution Pillars */}
        <div className="solution-pillars" data-reveal>
          {[
            {
              icon: Database,
              title: t('CMMS & Asset Lifecycle', 'أنظمة إدارة الأصول والصيانة'),
              text: t(
                'Unified equipment registries, preventive maintenance calendars, spare-parts inventory, and technician mobile logs built for national infrastructure.',
                'سجلات موحدة للمعدات وجداول الصيانة الوقائية وإدارة قطع الغيار وتقارير الفنيين الميدانيين.'
              ),
            },
            {
              icon: Cpu,
              title: t('Predictive AI & Analytics', 'الذكاء الاصطناعي والتنبؤ بالأعطال'),
              text: t(
                'Machine learning models that analyse vibration, temperature, and water-quality streams to warn teams before costly breakdowns occur.',
                'نماذج تعلم آلي تحلل القراءات اللحظية وتتنبأ بالأعطال قبل حدوثها لتقليل فترات التوقف والتكاليف.'
              ),
            },
            {
              icon: ShieldCheck,
              title: t('Zero-Trust Enterprise Security', 'الأمن السيبراني للمؤسسات'),
              text: t(
                'Role-based access control, Sophos firewall orchestration, encrypted backups, and continuous compliance auditing across every endpoint.',
                'تحكم صارم في الصلاحيات وحماية بجدار Sophos الناري وتشفير شامل للبيانات ومراقبة مستمرة.'
              ),
            },
          ].map(card => {
            const Icon = card.icon
            return (
              <div key={card.title} className="pillar-card">
                <div className="pillar-icon"><Icon size={24} /></div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            )
          })}
        </div>
      </section>

      <Tools />
    </div>
  )
}
