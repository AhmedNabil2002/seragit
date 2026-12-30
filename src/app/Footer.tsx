import { useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Check, Clock3, Copy, Facebook, Mail, MapPin, Phone } from 'lucide-react'
import { nav, useLocale } from './locale'
import { Label, Logo } from './Shared'
import { RestingAtef } from './Characters'
import '../styles/footer.css'

const inbox = 'info@seragit.com'
const officeMap = 'https://maps.app.goo.gl/unGvX3mUvghXVZtp8'
const coordinates = '30.058643,31.327304'

function ProjectBrief() {
  const { t } = useLocale()
  const [status, setStatus] = useState<'ready' | 'draft' | 'copied' | 'manual'>('ready')
  const [manualCopy, setManualCopy] = useState('')
  const [hasText, setHasText] = useState(false)

  async function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const value = (key: string) => String(fields.get(key)).trim()
    const name = value('firstName') + ' ' + value('lastName')
    const brief = [value('message'), '', name, value('email'), value('phone')].join('\r\n')
    const button = (event.nativeEvent as SubmitEvent).submitter
    if (button?.getAttribute('value') === 'copy') {
      try {
        await navigator.clipboard.writeText(brief)
        setStatus('copied')
      } catch {
        setManualCopy(brief)
        setStatus('manual')
      }
      return
    }
    const subject = t('New project enquiry', 'استفسار عن مشروع جديد')
    setStatus('draft')
    window.location.href = `mailto:${inbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`
  }

  function onInput(event: FormEvent<HTMLFormElement>) {
    const field = event.target
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
      const empty = field.value && !field.value.trim()
      const invalidPhone = field.name === 'phone' && field.value &&
        (!/^[+\d٠-٩۰-۹().\s-]+$/.test(field.value) || field.value.replace(/[^\d٠-٩۰-۹]/g, '').length < 7)
      field.setCustomValidity(empty ? t('Please complete this field.', 'يرجى ملء هذا الحقل.')
        : invalidPhone ? t('Enter a valid phone number.', 'يرجى إدخال رقم هاتف صحيح.') : '')
    }
    setHasText([...new FormData(event.currentTarget).values()].some(value => String(value).trim()))
    setStatus('ready')
  }

  return <form className="brief" onSubmit={prepare} onInput={onInput} aria-labelledby="contact-title">
    {hasText && <div className="brief-rest" aria-hidden="true"><RestingAtef /></div>}
    <label>
      {t('First name', 'الاسم الأول')}
      <input required name="firstName" autoComplete="given-name" dir="auto" />
    </label>
    <label>
      {t('Last name', 'اسم العائلة')}
      <input required name="lastName" autoComplete="family-name" dir="auto" />
    </label>
    <label>
      {t('Email address', 'البريد الإلكتروني')}
      <input required type="email" name="email" autoComplete="email" dir="ltr" />
    </label>
    <label>
      {t('Phone number', 'رقم الهاتف')}
      <input required type="tel" name="phone" autoComplete="tel" dir="ltr" />
    </label>
    <label className="brief-wide">
      {t('Your message', 'رسالتك')}
      <textarea required name="message" rows={3} dir="auto"
        placeholder={t('Who is it for and what should it do?', 'لمن نصمّم المشروع؟ وما الذي تريد تحقيقه؟')} />
    </label>
    <div className="brief-wide">
      <div className="brief-actions">
        <button className="pill primary" type="submit" value="draft" aria-describedby="brief-help">
          {t('Draft email', 'تجهيز الرسالة')} <ArrowUpRight />
        </button>
        <button className="text-action" type="submit" value="copy">
          {status === 'copied' ? <Check size={18} /> : <Copy size={18} />}
          {t('Copy brief', 'نسخ الملخص')}
        </button>
      </div>
      <p id="brief-help" role="status">
        {status === 'ready' && t('You can review and send the draft in your email app.', 'يمكنك مراجعة المسودة وإرسالها من تطبيق البريد الإلكتروني.')}
        {status === 'draft' && t('If your email app didn’t open, copy the brief and email it to info@seragit.com.', 'إذا لم يفتح تطبيق البريد، انسخ الملخص وأرسله إلى info@seragit.com.')}
        {status === 'copied' && t('Brief copied. Paste it into an email to info@seragit.com.', 'تم نسخ الملخص. ألصقه في رسالة إلى info@seragit.com.')}
        {status === 'manual' && t('Copy the text below and email it to info@seragit.com.', 'انسخ النص التالي وأرسله إلى info@seragit.com.')}
      </p>
      {status === 'manual' && <textarea readOnly autoFocus dir="auto" value={manualCopy} rows={4}
        aria-label={t('Brief to copy', 'النص المطلوب نسخه')} onFocus={event => event.currentTarget.select()} />}
    </div>
  </form>
}

function CairoOffice() {
  const { lang, t } = useLocale()
  return <section className="cairo-office" aria-labelledby="office-title" data-reveal>
    <div>
      <Label>{t('Seragit HQ · Cairo', 'مقر سيراجيت · القاهرة')}</Label>
      <address id="office-title">
        {t('5 Ismail El Kabany St', '٥ شارع إسماعيل القباني')}<br />
        <span>{t('Nasr City, Cairo', 'مدينة نصر، القاهرة')}</span>
      </address>
      <p className="contact-intro">{t('Visit our industrial digital solutions and software services hub for a cup of coffee and a chat about your next big project.',
        'تفضّل بزيارة مقرّنا للحلول الرقمية الصناعية وخدمات البرمجيات لنتحدّث عن مشروعك المقبل على فنجان قهوة.')}</p>
      <div className="office-info">
        <p><Clock3 size={18} /> {t('Sun–Thu, 9 am – 6 pm', 'الأحد إلى الخميس، ٩ ص – ٦ م')}</p>
        <p><MapPin size={18} /><bdi dir="ltr">{coordinates.replace(',', ', ')}</bdi></p>
      </div>
      <a href={officeMap} target="_blank" rel="noopener noreferrer" className="pill">
        {t('Get directions on Google Maps', 'الاتجاهات على خرائط جوجل')} <ArrowUpRight />
      </a>
    </div>
    <iframe className="office-map" title={t('Seragit office in Nasr City, Cairo', 'موقع مكتب سيراجيت في مدينة نصر، القاهرة')}
      loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
      src={`https://www.google.com/maps?q=${coordinates}&t=m&z=17&hl=${lang}&output=embed`} />
  </section>
}

export function Footer() {
  const { lang, t } = useLocale()
  const { pathname } = useLocation()
  return <footer id="contact">
    <div className="wrap">
      <div className="contact-main block" data-reveal>
        <div>
          <Label>{t('Ready to start a project?', 'هل أنت مستعد لبدء مشروع؟')}</Label>
          <h2 id="contact-title">{t('What should we', 'ما الذي تودّ')}<br />
            <span className="gradient">{t('build next?', 'أن نبنيه معًا؟')}</span>
          </h2>
          <p className="contact-intro">{t('Whether you need a custom solution or have a question about our services, our team is ready to help you achieve your goals.',
            'سواء كنت تحتاج إلى حلّ مخصّص أو لديك سؤال عن خدماتنا، فريقنا مستعد لمساعدتك في تحقيق أهدافك.')}</p>
          <div className="contact-direct">
            <a href={'mailto:' + inbox}><Mail size={20} /><bdi>{inbox}</bdi></a>
            <a href="tel:+201555720405"><Phone size={19} /><bdi dir="ltr">+20 155 572 0405</bdi></a>
          </div>
        </div>
        <ProjectBrief />
      </div>
      <CairoOffice />
      <div className="contact-links">
        <div className="footer-brand">
          <Logo />
          <p>{t('Building innovative software solutions for tomorrow’s challenges.', 'نبتكر حلولًا برمجية لتحديات الغد.')}</p>
        </div>
        <ul>{nav.slice(1).map(link => <li key={link.path}><Link to={link.path}>{link[lang]}</Link></li>)}</ul>
        <a className="text-action" href="mailto:support@seragit.com"><bdi>support@seragit.com</bdi> <ArrowUpRight size={17} /></a>
      </div>
      <div className="contact-end">
        <small>© {new Date().getFullYear()} {t('Seragit. All rights reserved.', 'سيراجيت. جميع الحقوق محفوظة.')}</small>
        <a className="footer-facebook" href="https://www.facebook.com/profile.php?id=61574656877733" target="_blank" rel="noopener noreferrer"
          aria-label={t('Seragit on Facebook', 'سيراجيت على فيسبوك')} title={t('Facebook', 'فيسبوك')}>
          <Facebook aria-hidden="true" size={26} fill="currentColor" />
        </a>
        <Link className="text-action" to={pathname}>{t('Back to top', 'أعلى الصفحة')} <ArrowUp size={17} /></Link>
      </div>
    </div>
  </footer>
}
