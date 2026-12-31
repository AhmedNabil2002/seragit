import { useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, AppWindow, BrainCircuit, Check, CodeXml, PenTool, Play, Radio, RotateCcw, ShieldCheck } from 'lucide-react'
import { useLocale } from './locale'
import { Label } from './Shared'
import { ServiceArt } from './ServiceArt'
import '../styles/services.css'

// Positions are relative to the illustrated city, independent of reading direction.
const sites = [
  { x: 245, y: 300, icon: CodeXml },
  { x: 296, y: 610, icon: AppWindow },
  { x: 764, y: 211, icon: BrainCircuit },
  { x: 1268, y: 148, icon: ShieldCheck },
  { x: 1300, y: 510, icon: PenTool },
]

export function Services({ full = false }: { full?: boolean }) {
  const { lang, t } = useLocale()
  const [active, select] = useState(0)
  const [run, setRun] = useState(0)
  const [finished, setFinished] = useState(false)
  const Heading = full ? 'h1' : 'h2'
  const items = [
    [t('Custom software','البرمجيات المخصصة'), t('We build asset registers, maintenance systems and internal tools around the way your team works. Your people can track an issue from its first report to the final repair.', 'نبني أنظمة لإدارة الأصول والصيانة وأدوات داخلية تتوافق مع طريقة عمل فريقك، ليتمكن من تتبّع الأعطال من لحظة البلاغ وحتى إتمام الإصلاح.')],
    [t('Web & mobile apps','تطبيقات الويب والموبايل'), t('We build bilingual websites, booking platforms and mobile apps. We test critical steps like comparing plans, requesting a quote and completing a booking across screen sizes.', 'نطوّر مواقع ثنائية اللغة ومنصات حجز وتطبيقات موبايل. نختبر خطوات مقارنة الباقات وطلب عروض الأسعار وإتمام الحجز على مختلف الشاشات.')],
    [t('AI & automation','الذكاء الاصطناعي والأتمتة'), t('We connect existing data to recommendation tools, early warnings and automated workflows. Your team sets the rules for when a person needs to review a decision.', 'نربط بياناتك بأدوات التوصية والتنبيه المبكر وأتمتة المهام، ويضع فريقك قواعد واضحة للقرارات التي تحتاج إلى مراجعة بشرية.')],
    [t('Cloud & security','السحابة والأمن السيبراني'), t('We plan cloud migrations, configure access by role and monitor the services your product depends on. Our team stays involved after launch for updates and support.', 'نخطط للانتقال إلى السحابة، ونضبط صلاحيات الوصول حسب الدور، ونتابع الخدمات التي يعتمد عليها منتجك. ونواصل تقديم التحديثات والدعم بعد الإطلاق.')],
    [t('UI/UX design','تصميم تجربة المستخدم'), t('We prototype the steps customers take, test them with real content and turn the design into reusable components that work in Arabic and English.', 'نصمّم نماذج تفاعلية لمسارات العملاء ونختبرها بمحتوى فعلي ثم نحوّل التصميم إلى مكوّنات قابلة لإعادة الاستخدام بالعربية والإنجليزية.')],
  ]
  const demos = [
    {
      tab: t('Software', 'برمجيات'), place: t('Water station', 'محطة المياه'),
      action: t('Restart the pump', 'شغّل المضخّة'),
      working: t('Sending a maintenance order…', 'جارٍ إرسال أمر الصيانة…'),
      result: t('Pump online. Maintenance order closed.', 'عادت المضخّة للعمل وأُغلق بلاغ الصيانة.'),
    },
    {
      tab: t('Apps', 'تطبيقات'), place: t('Freight terminal', 'ميناء الشحن'),
      action: t('Track a shipment', 'تتبّع شحنة'),
      working: t('Shipment crossing the Nile…', 'الشحنة تعبر النيل…'),
      result: t('Delivered. Customer notified.', 'وصلت الشحنة وأُرسل إشعار للعميل.'),
    },
    {
      tab: t('AI', 'ذكاء'), place: t('Traffic observatory', 'مركز مراقبة المرور'),
      action: t('Scan for traffic', 'افحص حركة المرور'),
      working: t('Analysing traffic patterns…', 'جارٍ تحليل حركة السيارات…'),
      result: t('Congestion detected at the bridge.', 'رصد النظام تكدّسًا على الكوبري.'),
    },
    {
      tab: t('Cloud', 'سحابة'), place: t('Data centre', 'مركز البيانات'),
      action: t('Protect the servers', 'فعّل الحماية'),
      working: t('Checking access requests…', 'جارٍ فحص طلبات الدخول…'),
      result: t('Unauthorised access blocked.', 'منع النظام محاولة دخول غير مصرّح بها.'),
    },
    {
      tab: t('UI/UX', 'تصميم'), place: t('Design studio', 'استوديو التصميم'),
      action: t('Redesign the display', 'غيّر الواجهة'),
      working: t('Arranging the new layout…', 'جارٍ ترتيب عناصر الواجهة…'),
      result: t('A new layout for the studio façade.', 'ظهرت الهوية الجديدة على واجهة الاستوديو.'),
    },
  ]
  const demo = demos[active]

  function choose(index: number, play = false) {
    select(index)
    setRun(previous => play ? previous + 1 : 0)
    setFinished(false)
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const forward = lang === 'ar' ? -1 : 1
    let next: number
    switch (event.key) {
      case 'ArrowRight': next = index + forward; break
      case 'ArrowLeft': next = index - forward; break
      case 'Home': next = 0; break
      case 'End': next = sites.length - 1; break
      default: return
    }
    event.preventDefault()
    next = (next + sites.length) % sites.length
    choose(next)
    document.getElementById('service-tab-' + next)?.focus({ preventScroll: true })
  }

  const title = t('Our services', 'خدماتنا')
  return <section id="services" aria-labelledby="services-title" className={'services block' + (full ? ' page' : '')}>
    <div className="wrap services-layout">
      <div className="service-intro" data-reveal>
        <Label>{title}</Label>
        <Heading id="services-title">{t('Power the ', 'شغّل ')}<span className="gradient">{t('city.', 'المدينة.')}</span></Heading>
        <p>{t('Five services, one connected city. Pick a glowing point to see what our software does.', 'خمس خدمات في مدينة واحدة. اختَر نقطة مضيئة وجرّب بنفسك كيف تعمل برمجياتنا.')}</p>
      </div>

      <div className="city-scene" data-reveal>
        <div className="city-map" role="group" aria-label={t('Interactive Cairo map', 'خريطة القاهرة التفاعلية')}>
          <img src="/cairo-night.webp" srcSet="/cairo-night-small.webp 864w, /cairo-night.webp 1536w"
            sizes="(max-width: 900px) 98vw, (max-width: 1920px) 56vw, 1070px"
            width="1536" height="1024" alt="" loading={full ? 'eager' : 'lazy'} />
          <ServiceArt active={active} run={run} onComplete={setFinished} />
          {sites.map(({ x, y, icon: Icon }, index) =>
            <button type="button" key={index} className="city-pin"
              style={{ left: x / 1536 * 100 + '%', top: y / 1024 * 100 + '%' }}
              aria-label={demos[index].place + ' · ' + demos[index].action}
              aria-pressed={active === index} onClick={() => choose(index, true)}>
              <span><Icon aria-hidden="true" /></span>
              <b>{demos[index].place}</b>
            </button>)}
        </div>
        <div className="city-caption" role="status" aria-atomic="true">
          {finished ? <Check size={17} /> : <Radio size={17} />}
          <span>{!run ? t('Simulation', 'محاكاة') + ' · ' + demo.place : finished ? demo.result : demo.working}</span>
        </div>
      </div>

      <div className="service-panel" data-reveal>
        <div className="service-tabs" role="tablist" aria-label={title}>
          {sites.map(({ icon: Icon }, i) => <button type="button" role="tab" id={'service-tab-' + i} key={i}
            tabIndex={i === active ? 0 : -1} aria-selected={i === active}
            aria-controls="service-description" aria-label={items[i][0]} onClick={() => choose(i)} onKeyDown={e => navigate(e, i)}>
            <Icon aria-hidden="true" />{demos[i].tab}
          </button>)}
        </div>
        <div id="service-description" className="service-detail" role="tabpanel" aria-labelledby={'service-tab-' + active}>
          <div key={active} className="service-text">
            <h3>{items[active][0]}</h3>
            <p>{items[active][1]}</p>
          </div>
          <div className="service-actions">
            <button className="city-action pill primary" onClick={() => choose(active, true)} type="button">
              {run ? <RotateCcw /> : <Play fill="currentColor" />}
              {run ? t('Replay', 'أعد التجربة') : demo.action}
            </button>
            <Link to={full ? '/services#contact' : '/services'} className="text-action">
              {full ? t('Discuss a project', 'ناقش مشروعك') : t('All services', 'كل الخدمات')} <ArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
}
