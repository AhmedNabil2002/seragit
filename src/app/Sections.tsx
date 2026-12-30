import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, Maximize2, Plus } from 'lucide-react'
import { Label, Dialog, ProjectWebsite } from './Shared'
import { useLocale } from './locale'
import { archiveCategories, projectArchive, projects, type Project } from './projects'
import { news } from './news'
import { ServiceArt } from './ServiceArt'
import medCover from '../assets/images/Project1.png'
import '../styles/sections.css'
import '../styles/archive.css'

function ProjectCard({ project }: { project: Project }) {
  const { lang } = useLocale()
  const image = '/work/' + project.id + '.webp'
  return <article data-reveal>
    <Link to={'/projects/' + project.id} className={'work-card ' + project.id}>
      <div className="work-art">
        <img className="backdrop" src={image} loading="lazy" alt="" />
        <img className="screenshot" src={image} loading="lazy" alt={project.alt[lang][0]} />
      </div>
      <div className="work-title">
        <div><h3>{project.name[lang]}</h3><p>{project.category[lang]} <em> / </em> {project.product[lang]}</p></div>
        <span className="round"><ArrowUpRight /></span>
      </div>
    </Link>
    {project.id !== 'med' && <ProjectWebsite project={project} />}
  </article>
}

function ProjectArchive() {
  const { t, lang } = useLocale()
  const [active, setActive] = useState('all')
  const filters = { all: { en: 'All', ar: 'الكل' }, ...archiveCategories }
  const rows = projectArchive.filter(p => active === 'all' || p.group === active)
  return <section className="archive" data-reveal>
    <Label>{t('More projects', 'مشاريع أخرى')}</Label>
    <div className="archive-filters" role="group" aria-label={t('Filter by project type', 'تصفية حسب نوع المشروع')}>
      {Object.entries(filters).map(([id, name]) =>
        <button key={id} aria-pressed={active === id} onClick={() => setActive(id)}>{name[lang]}</button>
      )}
    </div>
    <ul aria-live="polite" aria-atomic="true">
      {rows.map(item => <li key={item.name.en}>
        <h3>{item.name[lang]}</h3>
        <p>{item.description[lang]}</p>
        <span>{archiveCategories[item.group][lang]}</span>
      </li>)}
    </ul>
  </section>
}

export function Work({ full = false, onReplayIntro }: { full?: boolean; onReplayIntro?: () => void }) {
  const { t, lang } = useLocale()
  const Heading = full ? 'h1' : 'h2'
  const med = projects[2]
  return <section id="projects" className={'block wrap' + (full ? ' page' : '')}>
    <div className="section-top" data-reveal>
      <div>
        <Label>{t('Portfolio', 'أعمالنا')}</Label>
        <Heading>{full ? t('Our projects', 'مشاريعنا') : t('Featured projects', 'مشاريع مختارة')}<em>.</em></Heading>
        <p className="work-lead">{t('We consistently deliver cutting-edge software solutions that drive innovation, streamline operations, and elevate user experiences.',
          'نقدّم حلولًا برمجية متقدمة تدعم الابتكار وتبسّط إجراءات العمل وتحسّن تجربة المستخدم.')}</p>
      </div>
      {!full ? (
        <Link className="text-action" to="/projects">{t('View all projects', 'عرض كل المشاريع')}<ArrowUpRight /></Link>
      ) : onReplayIntro ? (
        <button type="button" className="text-action replay" onClick={onReplayIntro}>
          {t('Replay Atef’s bug fix', 'إعادة مشهد عاطف وهو يصلح الخطأ')} <ArrowUpRight />
        </button>
      ) : null}
    </div>
    <div className="work-cards">
      {projects.slice(0, 2).map(p => <ProjectCard project={p} key={p.id} />)}
    </div>
    {full && <>
      <div className="more-work">
        <ProjectCard project={med} />
        <div data-reveal>
          <Label>{t('Enterprise software', 'أنظمة المؤسسات')}</Label>
          <h2>{med.name[lang]}</h2>
          <p>{med.intro[lang]}</p>
          <Link className="text-action" to="/projects/med">{t('Explore MED', 'استكشف النظام')} <ArrowUpRight /></Link>
        </div>
      </div>
      <ProjectArchive />
    </>}
  </section>
}

function MedOverview() {
  const { t } = useLocale()
  const stats = [
    ['500+', t('Equipment tracked', 'معدّة قيد المتابعة')],
    ['50+', t('Active users', 'مستخدمًا نشطًا')],
    ['20+', t('Facilities managed', 'منشأة تحت الإدارة')],
    ['99.9%', t('System uptime', 'نسبة توافر النظام')],
  ]
  return <section className="med-overview" data-reveal>
    <div className="case-text">
      <div>
        <Label>{t('The client', 'الجهة المستفيدة')}</Label>
        <div className="med-client">
          <img src="/partners/8.webp" alt="" loading="lazy" />
          <h3>{t('Mechanical and Electrical Department', 'مصلحة الميكانيكا والكهرباء')}</h3>
        </div>
        <p>{t('The department has operated since the early 1950s. Its maintenance workforce of over 380 looks after pumping stations, drainage stations and irrigation channels across Egypt.', 'تعمل المصلحة منذ أوائل خمسينيات القرن الماضي، ويضم فريق الصيانة أكثر من ٣٨٠ شخصًا يتولّون صيانة محطات الرفع والصرف وقنوات الري في أنحاء مصر.')}</p>
      </div>
      <dl className="med-facts">
        {[
          [t('Client', 'العميل'), t('Ministry of Water Resources and Irrigation', 'وزارة الموارد المائية والري')],
          [t('Sector', 'القطاع'), t('Government infrastructure', 'البنية التحتية الحكومية')],
          [t('Platform', 'المنصة'), t('Web application', 'تطبيق ويب')],
          [t('Delivery', 'مدة التنفيذ'), t('8 months', '٨ أشهر')],
          [t('Team', 'الفريق'), t('12 professionals', '١٢ متخصصًا')],
        ].map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
      </dl>
    </div>
    <Label>{t('Deployment figures', 'أرقام التطبيق')}</Label>
    <ul className="med-stats">{stats.map(([value, label]) =>
      <li key={value}><bdi dir="ltr" className="gradient">{value}</bdi>{label}</li>)}</ul>
  </section>
}

function MedDelivery() {
  const { t } = useLocale()
  const services = [
    [t('Web application', 'تطبيق الويب'), t('We designed a responsive interface for government facilities and built real-time synchronisation so teams see the latest changes.', 'صممنا واجهة تناسب الشاشات المختلفة في المنشآت الحكومية، وطوّرنا مزامنة لحظية للبيانات تتيح للفرق الاطّلاع على آخر التغييرات.')],
    [t('Asset database', 'قاعدة بيانات الأصول'), t('We migrated mechanical and electrical equipment records into a shared PostgreSQL database and consolidated data from different departments.', 'نقلنا سجلات المعدات الميكانيكية والكهربائية وجمعنا بيانات الإدارات المختلفة في قاعدة بيانات PostgreSQL موحّدة.')],
    [t('Access and security', 'الصلاحيات والأمان'), t('The application authenticates users and limits the data and actions available to them according to their roles.', 'يتحقق التطبيق من هوية المستخدم ويحدّد البيانات والإجراءات المتاحة له وفقًا لدوره الوظيفي.')],
    [t('Cloud infrastructure', 'البنية السحابية'), t('The system runs on Microsoft Azure so the infrastructure can grow as more facilities and users come online.', 'يعمل النظام على سحابة Microsoft Azure لتوسيع الموارد مع انضمام منشآت ومستخدمين جدد.')],
    [t('System integration', 'تكامل الأنظمة'), t('We connected the application to existing ministry systems and developed APIs for integration with third-party tools.', 'ربطنا التطبيق بأنظمة الوزارة الحالية وطوّرنا واجهات برمجة للربط بأدوات خارجية.')],
  ]
  return <section className="case-text med-delivery" data-reveal>
    <div>
      <Label>{t('The result', 'النتيجة')}</Label>
      <p>{t('The ministry now has a single view of assets and maintenance across facilities. Teams can use performance data to anticipate repairs, plan interventions and limit downtime.', 'تتابع الوزارة الآن الأصول وأعمال الصيانة في مختلف المنشآت من مكان واحد. وتستعين الفرق ببيانات الأداء لتوقّع الإصلاحات وتخطيط التدخلات وتقليل فترات التوقّف.')}</p>
      <ul className="tags">{['React', 'Node.js', 'PostgreSQL', 'Azure Cloud', 'TypeScript', 'Express.js'].map(item =>
        <li key={item} dir="ltr">{item}</li>)}</ul>
      <Link className="text-action" to="/services#contact">{t('Discuss a similar project', 'ناقشنا في مشروع مماثل')} <ArrowUpRight /></Link>
    </div>
    <div>
      <Label>{t('Services provided', 'الخدمات المقدّمة')}</Label>
      {services.map(([name, description]) => <details key={name}>
        <summary>{name}<Plus size={20} /></summary>
        <p>{description}</p>
      </details>)}
    </div>
  </section>
}

export function CaseStudy() {
  const { t, lang } = useLocale()
  const { id } = useParams()
  const [slide, setSlide] = useState<number | null>(null)
  const index = projects.findIndex(p => p.id === id)
  const project = projects[index]
  if (!project) return <NotFound />
  const next = projects[(index + 1) % projects.length]
  const views: { src: string, alt: string }[] = [
    { src: '/work/' + id + '.webp', alt: project.alt[lang][0] },
    { src: '/work/' + id + '-detail.webp', alt: project.alt[lang][1] },
  ]
  if (id === 'med') views.push({ src: medCover, alt: t('MED sign-in page on a laptop', 'صفحة دخول نظام المصلحة على حاسوب محمول') })

  function preview(i: number) {
    const view = views[i]
    return <button className="case-picture" aria-haspopup="dialog"
      aria-label={t('Enlarge ', 'تكبير ') + view.alt} onClick={() => setSlide(i)}>
      <img loading={i === 0 ? 'eager' : 'lazy'} alt={view.alt} src={view.src} />
      <span className="round"><Maximize2 /></span>
    </button>
  }

  return <article className={'page wrap block case ' + id}>
    <Link to="/projects" className="text-action return"><ArrowLeft />{t('Projects', 'المشاريع')}</Link>
    <div className="case-top">
      <div><Label>{project.category[lang]}</Label><h1>{project.name[lang]}</h1></div>
      <div>
        <p>{project.intro[lang]}</p>
        <div className="case-links">
          <ProjectWebsite project={project} />
          {'companySite' in project && <a href={project.companySite} target="_blank" rel="noopener noreferrer" className="text-action">
            {t('Company website', 'موقع الشركة')} <ArrowUpRight size={17} />
          </a>}
        </div>
      </div>
    </div>
    {preview(0)}
    {id === 'med' && <MedOverview />}
    <div className="case-text" data-reveal>
      <div><Label>{t('The challenge', 'التحدي')}</Label><p>{project.challenge[lang]}</p></div>
      <div><Label>{t('The solution', 'الحل')}</Label><p>{project.solution[lang]}</p>
        <ul className="tags">{project.features[lang].map(f => <li key={f}>{f}</li>)}</ul>
      </div>
    </div>
    <div className="case-images" data-reveal>
      {preview(1)}
      {id === 'med' && preview(2)}
    </div>
    {id === 'med' && <MedDelivery />}
    <Link className="next-work" to={'/projects/' + next.id}><Label>{t('Next project', 'المشروع التالي')}</Label><h2>{next.name[lang]} <ArrowUpRight /></h2></Link>
    {slide !== null && <Dialog className="case-viewer" label={project.name[lang]} onClose={() => setSlide(null)}>
      <figure>
        <img key={slide} src={views[slide].src} alt={views[slide].alt} />
        <figcaption>
          <button className="round" aria-label={t('Previous image', 'الصورة السابقة')} onClick={() => setSlide((slide + views.length - 1) % views.length)}><ArrowLeft /></button>
          <span aria-live="polite"><bdi dir="ltr">{slide + 1} / {views.length}</bdi>{views[slide].alt}</span>
          <button className="round" aria-label={t('Next image', 'الصورة التالية')} onClick={() => setSlide((slide + 1) % views.length)}><ArrowRight /></button>
        </figcaption>
      </figure>
    </Dialog>}
  </article>
}

export function Services({full = false}) {
  const { t } = useLocale()
  const [active, setActive] = useState(0)
  const Heading = full ? 'h1' : 'h2'
  const items = [
    [t('Custom software','البرمجيات المخصصة'), t('We build asset registers, maintenance systems and internal tools around the way your team works. Your people can track an issue from its first report to the final repair.', 'نبني أنظمة لإدارة الأصول والصيانة وأدوات داخلية تتوافق مع طريقة عمل فريقك، ليتمكن من تتبّع الأعطال من لحظة البلاغ وحتى إتمام الإصلاح.')],
    [t('Web & mobile apps','تطبيقات الويب والموبايل'), t('We build bilingual websites, booking platforms and mobile apps. We test critical steps like comparing plans, requesting a quote and completing a booking across screen sizes.', 'نطوّر مواقع ثنائية اللغة ومنصات حجز وتطبيقات موبايل. نختبر خطوات مقارنة الباقات وطلب عروض الأسعار وإتمام الحجز على مختلف الشاشات.')],
    [t('AI & automation','الذكاء الاصطناعي والأتمتة'), t('We connect existing data to recommendation tools, early warnings and automated workflows. Your team sets the rules for when a person needs to review a decision.', 'نربط بياناتك بأدوات التوصية والتنبيه المبكر وأتمتة المهام، ويضع فريقك قواعد واضحة للقرارات التي تحتاج إلى مراجعة بشرية.')],
    [t('Cloud & security','السحابة والأمن السيبراني'), t('We plan cloud migrations, configure access by role and monitor the services your product depends on. Our team stays involved after launch for updates and support.', 'نخطط للانتقال إلى السحابة، ونضبط صلاحيات الوصول حسب الدور، ونتابع الخدمات التي يعتمد عليها منتجك. ونواصل تقديم التحديثات والدعم بعد الإطلاق.')],
    [t('UI/UX design','تصميم تجربة المستخدم'), t('We prototype the steps customers take, test them with real content and turn the design into reusable components that work in Arabic and English.', 'نصمّم نماذج تفاعلية لمسارات العملاء ونختبرها بمحتوى فعلي ثم نحوّل التصميم إلى مكوّنات قابلة لإعادة الاستخدام بالعربية والإنجليزية.')],
  ]
  return <section className={'services block' + (full ? ' page' : '')}>
    <div className="wrap services-layout">
      <div data-reveal>
        <Label>{t('Capabilities','قدراتنا')}</Label>
        <Heading>{t('Our services','خدماتنا')}<em>.</em></Heading>
        <p className="services-intro">{t('At Seragit, we provide a comprehensive range of IT services designed to enhance operations, optimize performance, and drive sustainable growth.',
          'نقدّم في سيراجيت مجموعة متكاملة من خدمات تكنولوجيا المعلومات لتحسين سير العمل ورفع كفاءة الأداء ودعم النمو المستدام.')}</p>
        <div className="sculpture"><ServiceArt index={Math.max(0,active)} /></div>
      </div>
      <div className="service-list" data-reveal>
        {items.map(([title,desc],i) => <div key={i} className={active === i ? 'chosen' : ''}>
          <button aria-expanded={active===i} aria-controls={'service-'+i} onClick={() => setActive(active === i ? -1 : i)}>
            <span className="mono">0{i+1}</span>{title}<Plus />
          </button>
          <div id={'service-'+i} aria-hidden={active!==i}><div><p>{desc}</p></div></div>
        </div>)}
        <Link to={full ? '/services#contact' : '/services'} className="text-action">
          {full ? t('Discuss a project','ناقش مشروعك معنا') : t('View all services','عرض كل الخدمات')} <ArrowUpRight />
        </Link>
      </div>
    </div>
  </section>
}

export function About() {
  const { t } = useLocale()
  return <section className="wrap page about">
    <Label>{t('About Seragit','عن سيراجيت')}</Label>
    <h1>{t('Built in Egypt.', 'صُنع في مصر.')}<br/><span className="gradient">{t('Built together.', 'بأيدٍ تعمل معًا.')}</span></h1>
    <div className="about-text">
      <p>{t('Seragit is a software engineering company headquartered in Cairo, Egypt. Since 2012, we have built platforms that help institutions run essential infrastructure, coordinate freight logistics, and guide travelers.', 'سيراجيت شركة هندسة برمجيات مقرّها الرئيسي في القاهرة، مصر. منذ عام ٢٠١٢ نطوّر منصات تعتمد عليها المؤسسات في تشغيل المرافق الحيوية وإدارة سلاسل الإمداد وتنظيم الرحلات.')}</p>
      <p>{t('Our analysts, designers and developers work side by side from discovery to production. An operator’s maintenance log or a pilgrim’s itinerary gives us a practical starting point for every engineering decision.', 'يعمل المحللون والمصممون والمطورون معًا من جلسة الاستكشاف الأولى حتى الإطلاق والتشغيل. نبدأ من التفاصيل اليومية الواقعية، مثل سجل صيانة محطة أو برنامج رحلة معتمر، ونبني عليها قراراتنا الهندسية.')}</p>
    </div>
    <div className="about-resources">
      <Link className="text-action" to="/solutions#tools">{t('Technology and tools', 'التقنيات والأدوات')} <ArrowUpRight /></Link>
      <Link className="text-action" to="/services#faq">{t('Frequently asked questions', 'الأسئلة الشائعة')} <ArrowUpRight /></Link>
      <Link className="text-action" to="/about#team">{t('Meet our team', 'تعرّف على فريقنا')} <ArrowUpRight /></Link>
    </div>
    <Label>{t('Clients & partners','عملاء وشركاء')}</Label>
    <div className="partners">{[[5,'Schneider Electric'],[13,'Metito'],[20,'GOPA Infra'],[8,'MED'],[11,'HCWW'],[16,'WMRA']].map(([i,alt]) =>
      <img key={i} src={'/partners/'+i+'.webp'} alt={String(alt)} />)}</div>
  </section>
}

function Newsletter() {
  const { t } = useLocale()
  const subject = t('Seragit newsletter subscription', 'الاشتراك في نشرة سيراجيت')
  const message = t('Please subscribe this email address to the Seragit newsletter.', 'أرغب في الاشتراك بنشرة سيراجيت عبر هذا البريد الإلكتروني.')
  return <section className="newsletter" data-reveal>
    <div>
      <Label>{t('Newsletter', 'النشرة البريدية')}</Label>
      <h2>{t('Updates from the team', 'جديد الفريق')}</h2>
      <p>{t('Request project news, tutorials and water management insights by email.', 'اطلب أخبار المشروعات والشروحات وأحدث تجارب إدارة المياه على بريدك الإلكتروني.')}</p>
    </div>
    <a className="pill" href={'mailto:info@seragit.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message)}>
      <Mail size={18} /> {t('Request by email', 'اطلب الاشتراك بالبريد')}
    </a>
  </section>
}

export function News({ full = false }) {
  const { t, lang } = useLocale()
  const [story, setStory] = useState<typeof news[number] | null>(null)
  const Heading = full ? 'h1' : 'h2'
  const articles = full ? news : news.filter(item => ['kitchener', 'jcar', 'cairo-water-week'].includes(item.slug))
  const next = story && news[(news.indexOf(story) + 1) % news.length]
  return <section className={'news wrap block' + (full ? ' page' : '')}>
    <div className="section-top" data-reveal>
      <div><Label>{t('News', 'الأخبار')}</Label><Heading>{full ? t('News & insights', 'أخبار ومقالات') : t('Latest news & updates', 'آخر الأخبار والمستجدات')}<em>.</em></Heading></div>
      {!full && <Link className="text-action" to="/news">{t('View all news', 'عرض كل الأخبار')} <ArrowUpRight /></Link>}
    </div>
    <div className="stories">
      {articles.map((item, i) => <button data-reveal key={item.slug} onClick={() => setStory(item)} aria-haspopup="dialog">
        <span className="news-art"><img src={item.image} alt="" loading={full && !i ? 'eager' : 'lazy'} /></span>
        <span className="news-copy">
          {full && i === 0 && <span className="news-featured">{t('Featured', 'الخبر الرئيسي')}</span>}
          <small>{full && <span>{item.category[lang]}</span>}{item.date[lang]} {!full && <ArrowUpRight />}</small>
          <strong>{item.title[lang]}</strong>
          {full && i === 0 && <span className="news-standfirst">{item.paragraphs[lang][0]}</span>}
        </span>
        {full && <span className="round"><ArrowUpRight /></span>}
      </button>)}
    </div>
    {full && <Newsletter />}
    {story && next && <Dialog key={story.slug} className="article" label={story.title[lang]} onClose={() => setStory(null)}>
      <img src={story.image} alt="" />
      <div>
        <Label>{story.category[lang]} · {story.date[lang]}</Label>
        <h2>{story.title[lang]}</h2>
        {story.paragraphs[lang].map(p => <p key={p}>{p}</p>)}
        <h3>{story.heading[lang]}</h3>
        <ul>{story.highlights[lang].map(point => <li key={point}>{point}</li>)}</ul>
        <p>{story.closing[lang]}</p>
        <button className="article-next" onClick={() => setStory(next)}>
          <span>{t('Next article', 'المقال التالي')}</span>
          {next.title[lang]}<ArrowUpRight />
        </button>
      </div>
    </Dialog>}
  </section>
}

export function NotFound() {
  const { t } = useLocale()
  return <section className="page wrap block"><Label>404</Label>
    <h1>{t('Page not found.','الصفحة غير موجودة.')}</h1>
    <Link className="text-action" to="/">{t('Back to home','العودة للرئيسية')}<ArrowUpRight /></Link>
  </section>
}
