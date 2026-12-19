import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import {
  Accessibility,
  ArrowLeft,
  Blinds,
  BookOpen,
  ClipboardCheck,
  DoorOpen,
  Factory,
  FileText,
  Frame,
  Layers,
  ListChecks,
  Mail,
  PanelTop,
  ReceiptText,
  Ruler,
  SquareSplitHorizontal,
  Wrench,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import { articles, articleRoute, getArticle } from './content/articles'
import { courtyardHomeProject, galleryItems, herzliyaRenovationProject, petahTikvaProject } from './content/gallery'
import { homeContent, pages, sharedCta } from './content/pages'
import * as catalog from './content/solutions'
import {
  asset,
  defaultSeo,
  footerNavItems,
  href,
  navItems,
  routes,
  siteInfo,
  whatsappHref,
  whatsappMessages,
} from './content/siteInfo'
import './App.css'
import './Editorial.css'

const { processIntro, processSteps, solutions } = catalog

const topicIcons = {
  windows: PanelTop,
  vitrines: SquareSplitHorizontal,
  doors: DoorOpen,
  shading: Blinds,
  outdoor: Layers,
  factory: Factory,
  plans: FileText,
  quote: ReceiptText,
  measure: Ruler,
  glass: Frame,
  finish: Wrench,
  checklist: ListChecks,
  handover: ClipboardCheck,
}

function TopicIcon({ kind, className = 'topic-icon' }) {
  const Icon = topicIcons[kind] || BookOpen
  return <span className={className} aria-hidden="true"><Icon /></span>
}

function articleIcon(article) {
  const slug = article.slug
  if (slug.includes('תריס')) return 'shading'
  if (slug.includes('זכוכית')) return 'glass'
  if (slug.includes('קבלן-אלומיניום')) return 'quote'
  if (slug.includes('תכנון-מוכן')) return 'plans'
  if (slug.includes('ייצור-חלונות')) return 'checklist'
  if (slug.includes('בחבילה')) return 'measure'
  if (slug.includes('פרופילים') || slug.includes('סדרות')) return 'windows'
  return 'plans'
}

const aboutInstallation = {
  image: 'media/site/herzliya-installation.webp',
  mediumImage: 'media/site/herzliya-installation-640.webp',
  width: 1440,
  height: 864,
  alt: 'צוות אשבל בזמן התקנת ויטרינות אלומיניום בבית בהרצליה',
}

const ContentEditor = import.meta.env.DEV ? lazy(() => import('./ContentEditor')) : null

const legacyAliases = {
  '/about': routes.about,
  '/process': routes.process,
  '/knowledge': routes.knowledge,
  '/מרכז-הידע-שלנו': routes.knowledge,
  '/contact': routes.contact,
  '/השאירו-פרטים-ונחזור-אליכם': routes.contact,
  '/solutions': routes.systems,
  '/מערכות': routes.systems,
  '/projects': routes.projects,
  '/knowledge/aluminum-pergolas': routes.knowledge,
  '/knowledge/profiles-and-openings': `${routes.knowledge}/סוגי-פרופילים-ופתחים-המדריך-המלא-לבחירה-חכמה-בבית-הפרטי`,
  '/knowledge/after-architect': `${routes.knowledge}/אחרי-שהתכנון-מוכן-כך-תוודאו-שהתכניות-שלכם-מתורגמות-לביצוע-אלומיניום-מדויק-ומקצועי`,
  '/knowledge/one-supplier': `${routes.knowledge}/בונים-בית-פרטי-כך-תשלבו-את-כל-פתרונות-האלומיניום-בחבילה-אחת-וחסכונית`,
  '/knowledge/glass-choice': `${routes.knowledge}/מדריך-מקצועי-לבחירה-מדויקת-של-זכוכית-לכל-חלון-ופתח`,
  '/knowledge/technical-consultation': `${routes.knowledge}/איך-לבחור-קבלן-אלומיניום-לבית-הפרטי-שלכם`,
}

function normalizeRoute() {
  const requested = typeof window === 'undefined'
    ? globalThis.__ASHBEL_PRERENDER_PATH__ || routes.home
    : (() => {
        const hash = decodeURIComponent(window.location.hash.replace(/^#/, ''))
        return hash.startsWith('/') ? hash : decodeURIComponent(window.location.pathname || routes.home)
      })()
  const route = requested.length > 1 ? requested.replace(/\/+$/, '') : requested
  return legacyAliases[route] || route
}

function getInitialRoute() {
  if (typeof window === 'undefined') return normalizeRoute()
  const prerenderedRoute = document.getElementById('root')?.dataset.prerenderRoute
  return prerenderedRoute || normalizeRoute()
}

function useRoute() {
  const [route, setRoute] = useState(getInitialRoute)

  useEffect(() => {
    const onLocationChange = () => setRoute(normalizeRoute())
    onLocationChange()
    window.addEventListener('hashchange', onLocationChange)
    window.addEventListener('popstate', onLocationChange)
    return () => {
      window.removeEventListener('hashchange', onLocationChange)
      window.removeEventListener('popstate', onLocationChange)
    }
  }, [])

  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1))
    if (hash && !hash.startsWith('/')) {
      const target = document.getElementById(hash)
      if (target) {
        target.scrollIntoView({ block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [route])

  return route
}

function setMeta(page) {
  const title = page.seoTitle || page.title || defaultSeo.title
  const description = page.description || defaultSeo.description
  const routePath = page.route || routes.home
  const canonicalUrl = new URL(routePath === '/' ? '/' : `${routePath.replace(/\/+$/, '')}/`, siteInfo.url).href
  const imagePath = typeof page.image === "string" ? page.image : page.hero?.image || page.image?.src
  const imageUrl = imagePath ? new URL(asset(imagePath), siteInfo.url).href : undefined
  document.title = title

  const updates = [
    ['meta[name="description"]', 'content', description],
    ['meta[property="og:title"]', 'content', title],
    ['meta[property="og:description"]', 'content', description],
    ['meta[property="og:url"]', 'content', canonicalUrl],
    ['link[rel="canonical"]', 'href', canonicalUrl],
    ['meta[name="twitter:title"]', 'content', title],
    ['meta[name="twitter:description"]', 'content', description],
  ]
  if (imageUrl) {
    updates.push(['meta[property="og:image"]', 'content', imageUrl])
    updates.push(['meta[property="og:image:alt"]', 'content', page.imageAlt || page.hero?.alt || title])
    updates.push(['meta[name="twitter:image"]', 'content', imageUrl])
  }

  updates.forEach(([selector, attr, value]) => {
    const node = document.querySelector(selector)
    if (node) node.setAttribute(attr, value)
  })
}

function App() {
  const route = useRoute()
  const page = useMemo(() => resolvePage(route), [route])

  useEffect(() => {
    setMeta(page.meta)
  }, [page.meta])

  const immersive = route === routes.home || solutions.some((item) => route === productRoute(item) && item.image && item.showHeroImage !== false)

  return (
    <div className="site-shell">
      {page.isEditor ? null : <a className="ed-skip" href="#main-content">דילוג לתוכן הראשי</a>}
      {page.isEditor ? null : <Header route={route} immersive={immersive} />}
      <main id="main-content" tabIndex={-1}>{page.node}</main>
      {page.isEditor ? null : <Footer contactInPage={route !== routes.home && route !== routes.knowledge} />}
    </div>
  )
}

function resolvePage(route) {
  if (import.meta.env.DEV && route === '/content-editor' && ContentEditor) {
    return {
      isEditor: true,
      meta: {
        route,
        title: 'עורך תוכן מקומי',
        seoTitle: 'עורך תוכן מקומי | אשבל',
        description: 'עורך תוכן מקומי לאתר אשבל.',
      },
      node: (
        <Suspense fallback={<div className="editor-loading">טוען עורך תוכן...</div>}>
          <ContentEditor />
        </Suspense>
      ),
    }
  }

  const solutionMatch = route.match(/^\/(?:מוצרים|מערכות)\/(.+)$/)
  if (solutionMatch) {
    const solution = solutions.find((item) => item.slug === solutionMatch[1] || item.legacySlugs?.includes(solutionMatch[1]))
    if (solution) {
      return {
        meta: {
          route: productRoute(solution),
          seoTitle: solution.seoTitle || `${solution.title} | אשבל אלומיניום`,
          description: solution.seoDescription || solution.text,
          image: solution.image,
          imageAlt: solution.alt,
        },
        node: <ProductPage solution={solution} />,
      }
    }
  }

  const articleMatch = route.match(/^\/(?:מהשטח|מרכז-הידע-שלנו)\/(.+)$/)
  if (articleMatch) {
    const article = getArticle(articleMatch[1])
    if (article) {
      return {
        meta: {
          route: articleRoute(article),
          seoTitle: `${article.title} | אשבל אלומיניום`,
          description: article.description,
          image: article.image,
          imageAlt: article.alt,
        },
        node: <ArticlePage article={article} />,
      }
    }
  }

  if (route === routes.systems) return { meta: pages[routes.systems], node: <SystemsPage /> }
  if (route === routes.projects) return { meta: pages[routes.projects], node: <ProjectsPage /> }
  if (route === routes.about) return { meta: pages[routes.about], node: <AboutPage /> }
  if (route === routes.process) return { meta: pages[routes.process], node: <ProcessPage /> }
  if (route === routes.knowledge) return { meta: pages[routes.knowledge], node: <KnowledgePage /> }
  if (route === routes.contact) return { meta: pages[routes.contact], node: <ContactPage /> }
  if (route === routes.accessibility) return { meta: pages[routes.accessibility], node: <AccessibilityPage /> }

  return { meta: pages[routes.home], node: <HomePage /> }
}

function WhatsAppLink({ message, label = 'שלחו לנו הודעה בוואטסאפ', onClick, wide = false }) {
  return (
    <a className={wide ? "wa-icon-link wa-wide" : "wa-icon-link"} href={whatsappHref(message)} aria-label={label} title={label} onClick={onClick}>
      <img src={asset('media/site/whatsapp.svg')} alt="" width="40" height="40" />
      {wide ? <span>{label}</span> : null}
    </a>
  )
}

const accessibilitySettings = [
  { id: 'strong-contrast', label: 'ניגודיות גבוהה' },
  { id: 'link-underlines', label: 'הדגשת קישורים' },
  { id: 'no-motion', label: 'צמצום תנועה' },
]

function readAccessibility() {
  try {
    const raw = JSON.parse(window.localStorage.getItem('ashbel-accessibility') || '{}')
    return Object.fromEntries(accessibilitySettings.map(({ id }) => [id, raw?.[id] === true]))
  } catch {
    return {}
  }
}

function applyAccessibility(preferences) {
  accessibilitySettings.forEach(({ id }) => document.documentElement.classList.toggle('a11y-' + id, preferences[id] === true))
}

function AccessibilityControl() {
  const dialog = useRef(null)
  const opener = useRef(null)
  const [preferences, setPreferences] = useState({})
  const [open, setOpen] = useState(false)
  useEffect(() => { applyAccessibility(readAccessibility()) }, [])
  function update(next) {
    setPreferences(next)
    applyAccessibility(next)
    try { window.localStorage.setItem('ashbel-accessibility', JSON.stringify(next)) } catch { /* Preferences still apply on this page. */ }
  }
  return (
    <>
      <button ref={opener} type="button" className="ed-access-button" aria-label="אפשרויות נגישות" title="אפשרויות נגישות" aria-haspopup="dialog" aria-controls="ed-access-dialog" aria-expanded={open}
        onClick={() => { setPreferences(readAccessibility()); dialog.current.showModal(); setOpen(true) }}>
        <Accessibility aria-hidden="true" />
      </button>
      <dialog ref={dialog} id="ed-access-dialog" className="ed-access-dialog" aria-labelledby="ed-access-title"
        onClose={() => { setOpen(false); opener.current?.focus({ preventScroll: true }) }}>
        <div className="ed-access-title"><h2 id="ed-access-title">אפשרויות נגישות</h2><button type="button" className="ed-access-close" aria-label="סגירה" onClick={() => dialog.current.close()}><X aria-hidden="true" /></button></div>
        <div className="ed-access-options">{accessibilitySettings.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={preferences[id] === true} onClick={() => update({ ...preferences, [id]: !preferences[id] })}>
            {label}<span aria-hidden="true">{preferences[id] ? 'פעיל' : 'כבוי'}</span>
          </button>
        ))}</div>
        <div className="ed-access-bottom">
          <button type="button" onClick={() => update({})}>איפוס העדפות</button>
          <a href={href(routes.accessibility)} onClick={() => dialog.current.close()}>הצהרת נגישות</a>
        </div>
      </dialog>
    </>
  )
}

function AccessibilityPage() {
  return (
    <article className="section ed-policy-page">
      <h1>הצהרת נגישות</h1>
      <p>אנחנו רוצים שכל מי שמחפש מידע על עבודות האלומיניום שלנו יוכל לקרוא באתר ולפנות אלינו בדרך שנוחה לו.</p>
      <h2>אפשרויות השימוש באתר</h2>
      <p>אפשר לנווט באמצעות המקלדת, לדלג ישירות לתוכן ולהגדיל את התצוגה באמצעות הדפדפן. בתפריט הנגישות אפשר להפעיל ניגודיות גבוהה, להדגיש קישורים ולצמצם תנועה. לתמונות המציגות מידע באתר יש תיאורים טקסטואליים.</p>
      <h2>נתקלתם בקושי?</h2>
      <p>אם רכיב או עמוד לא נגישים לכם, אפשר לפנות אלינו. כדאי לציין את כתובת הדף, מה ניסיתם לעשות ואיך נוח לחזור אליכם. אם אין לכם אפשרות להשתמש בוואטסאפ, אפשר להתקשר או לשלוח מייל.</p>
      <ul>
        <li>טלפון: <a href={`tel:${siteInfo.phone}`} dir="ltr">{siteInfo.phoneDisplay}</a></li>
        <li>דוא״ל: <a href={`mailto:${siteInfo.email}`} dir="ltr">{siteInfo.email}</a></li>
      </ul>
      <p>עודכן ב־19 בדצמבר 2026.</p>
    </article>
  )
}

function Brand({ onClick }) {
  return <a className="ed-brand" href={href(routes.home)} onClick={onClick}>
    <img src={asset(siteInfo.logo)} alt="" width="37" height="37" />
    <span>אשבל <small>מערכות אלומיניום</small></span>
  </a>
}

const editorialNav = [
  { label: 'תיק עבודות', route: routes.projects },
  { label: 'מוצרים', route: routes.systems },
  { label: 'מרכז ידע', route: routes.knowledge },
  { label: 'אודותינו', route: routes.about },
]

function Header({ route, immersive }) {
  const dialog = useRef(null)
  const trigger = useRef(null)
  const [open, setOpen] = useState(false)
  const close = () => dialog.current?.close()
  const links = (items, mobile = false) => items.map((item) => (
    <a key={item.route} href={href(item.route)} onClick={mobile ? close : undefined} aria-current={route === item.route ? 'page' : undefined}>{item.label}</a>
  ))

  return (
    <header className={`ed-head${immersive ? ' ed-overlay' : ''}`}>
      <Brand />
      <nav className="ed-desktop-nav" aria-label="ניווט ראשי">{links(editorialNav)}</nav>
      <div className="ed-head-tools">
      <a className="ed-headcontact" dir="ltr" href={`tel:${siteInfo.phone}`}>{siteInfo.phoneDisplay}</a>
      <AccessibilityControl />
      <button ref={trigger} type="button" className="ed-menu-btn" aria-label="פתיחת תפריט" aria-controls="ed-menu" aria-expanded={open}
        onClick={() => { dialog.current.showModal(); setOpen(true) }}><Menu aria-hidden="true" /></button>
      </div>
      <dialog ref={dialog} className="ed-drawer" id="ed-menu" aria-label="תפריט"
        onClose={() => { setOpen(false); trigger.current?.focus({ preventScroll: true }) }}>
        <div className="ed-drawer-head"><Brand onClick={close} /><button type="button" aria-label="סגירת תפריט" onClick={close}><X aria-hidden="true" /></button></div>
        <nav aria-label="תפריט מובייל">{links([...editorialNav, ...navItems.filter((item) => [routes.process, routes.contact].includes(item.route))], true)}</nav>
        <WhatsAppLink onClick={close} wide />
      </dialog>
    </header>
  )
}

const projectCases = [
  { ...petahTikvaProject, id: 'petah-tikva' },
  { ...courtyardHomeProject, id: 'belgian-home' },
  { ...herzliyaRenovationProject, id: 'herzliya' },
]
const featuredCases = [projectCases[1], projectCases[2], projectCases[0]]
const caseHref = (project) => `${href(routes.projects)}#${project.id}`

function HomePage() {
  const [selected, setSelected] = useState(0)
  const project = featuredCases[selected]
  const [wide] = petahTikvaProject.photos
  const mobile = petahTikvaProject.photos[4]

  return (
    <>
      <section className="ed-hero ed-home-hero">
        <picture>
          <source media="(max-width: 760px)" srcSet={`${asset(mobile.mediumImage)} 640w, ${asset(mobile.image)} ${mobile.width}w`} sizes="100vw" />
          <img src={asset(wide.image)} alt={wide.alt} fetchPriority="high" />
        </picture>
        <div className="ed-hero-inner">
          <h1>מערכות אלומיניום <small>לבתים פרטיים ולבנייני מגורים</small></h1>
          <div style={{ gridColumn: 2, justifySelf: 'end' }}>
            <WhatsAppLink />
          </div>
        </div>
      </section>
      <section className="ed-chapter" id="works">
        <div className="ed-rail">
          <span className="ed-kicker">תיק עבודות</span>
          <h2>עבודות לדוגמה</h2>
          <ol>{featuredCases.map((item, index) => (
            <li key={item.id}><button type="button" aria-pressed={selected === index} aria-controls="ed-feature" onClick={() => setSelected(index)}>
              <span aria-hidden="true">0{index + 1}</span><strong>{item.title}</strong>
            </button></li>
          ))}</ol>
          <a className="ed-all" href={href(routes.projects)}>לתיק העבודות המלא</a>
        </div>
        <a className="ed-feature" id="ed-feature" data-project={project.id} href={caseHref(project)}>
          <ProjectPhoto item={project.photos[0]} sizes="(max-width: 760px) 100vw, 66vw" />
          <span aria-live="polite">{project.title}</span>
        </a>
      </section>
      <section className="ed-items ed-wrap" id="products">
        <div><span className="ed-kicker">מוצרים</span><h2>מערכות ופתרונות</h2></div>
        <ul className="ed-list">
          {getProductFinder().map((group) => {
            const entry = group.links[0]
            return <li key={group.id}><a href={`${href(`${routes.systems}/${entry.slug}`)}${entry.anchor ? `#${entry.anchor.replace(/^#/, '')}` : ''}`}>{group.id === 'outdoors' ? 'מסתורי כביסה' : group.title}</a></li>
          })}
          <li><a href={href(routes.systems)}>לכל הפתרונות</a></li>
        </ul>
      </section>
      <section className="ed-information" id="about">
        <ProjectPhoto item={aboutInstallation} sizes="(max-width: 760px) 100vw, 55vw" />
        <div className="ed-info"><span className="ed-kicker">אודותינו</span>
          <h2>אנשי מקצוע עם ניסיון בשטח</h2>
          <p>הצוות שלנו מלווה את העבודה מבדיקת התוכניות ועד ההתקנה. אנחנו בודקים מה מתאים לכל פתח, מודדים באתר לפני הייצור ובודקים את הפתיחה והגמר במסירה.</p>
          <div className="ed-info-links"><a className="ed-line" href={href(routes.about)}>אודותינו</a><a className="ed-line" href={href(routes.process)}>שלבי העבודה</a></div>
        </div>
      </section>
    </>
  )
}

function productRoute(solution) {
  return `${routes.systems}/${solution.slug}`
}

function SectionTitle({ title, text, align = 'center' }) {
  return (
    <div className={`section-title align-${align}`}>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  )
}

const homeProcessImages = {
  3: { image: 'media/projects/home-step-03-shell.webp', alt: 'חלל בבנייה עם תקרת בטון חשופה ופתחי אלומיניום' },
  4: { image: 'media/projects/home-step-04-tilt-window.webp', alt: 'חלון קיפ פתוח עם מסגרת אלומיניום שחורה וזכוכית חלבית' },
}


function ProcessSection({ preview = false }) {
  return (
    <section className="section process-layout">
      {preview ? <SectionTitle title={processIntro.title} text={processIntro.subtitle} /> : null}
      <ol className="process-steps">
        {sortByOrder(processSteps).map((step, index) => {
          const photo = homeProcessImages[step.order]
          return (
            <li key={step.title}>
              <span className="process-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2>{step.title}</h2>
                <p>{step.text}</p>
              </div>
              {photo
                ? <img src={asset(photo.image)} alt={photo.alt} loading="lazy" />
                : <TopicIcon kind={['plans', 'checklist', 'measure', 'finish', 'handover'][index]} className="topic-icon process-icon" />}
            </li>
          )
        })}
      </ol>
      {preview ? <a className="text-link" href={href(routes.process)}>{homeContent.processPreviewLinkLabel}<ArrowLeft aria-hidden="true" /></a> : null}
    </section>
  )
}

const fallbackFinder = [
  { id: 'windows', title: 'חלונות', links: [{ slug: 'סגנון-מודרני', title: 'חלונות בקווים נקיים' }, { slug: 'סגנון-כפרי-בלגי', title: 'חלונות בלגיים' }] },
  { id: 'vitrines', title: 'ויטרינות והזזה', links: [{ slug: 'סגנון-מודרני', title: 'ויטרינות רחבות' }] },
  { id: 'doors', title: 'דלתות', links: [{ slug: 'סגנון-כפרי-בלגי', title: 'דלתות אלומיניום' }] },
  { id: 'shading', title: 'תריסים והצללה', links: [{ slug: 'תריסים-ופתרונות-הצללה', title: 'תריסים ופתרונות הצללה' }] },
  { id: 'outdoors', title: 'מסתורי כביסה ופתרונות חוץ', links: [{ slug: 'פתרונות-היקפיים-מאלומיניום', title: 'מסתורי כביסה ופתרונות חוץ' }] },
]

function getProductFinder() {
  return catalog.productFinder || fallbackFinder
}

function ProductLink({ entry }) {
  const target = `${href(`${routes.systems}/${entry.slug}`)}${entry.anchor ? `#${entry.anchor.replace(/^#/, '')}` : ''}`
  return <a href={target}>{entry.title} <ArrowLeft aria-hidden="true" /></a>
}

function SystemsPage() {
  const groups = getProductFinder()
  const factory = catalog.factoryLink || solutions.find((item) => item.id === 'factory')
  return (
    <>
      <section className="editorial-intro">
        <h1>מוצרי אלומיניום לפי סוג הפתח</h1>
        <p>התחילו ממה שאתם צריכים. בכל עמוד תמצאו מה אפשר לבחור ומה בודקים לפני שמזמינים.</p>
      </section>
      <section className="section product-finder" aria-label="מוצרים לפי שימוש">
        {groups.map((group) => (
          <div key={group.id} id={group.id} className="product-finder-row">
            <h2><TopicIcon kind={group.id} />{group.title}</h2>
            <div>
              {group.text ? <p>{group.text}</p> : null}
              <div className="inline-links">{group.links.map((entry) => <ProductLink key={entry.title} entry={entry} />)}</div>
            </div>
          </div>
        ))}
        {factory ? (
          <div className="product-finder-row" id="factory">
            <h2><TopicIcon kind="factory" />שירותי מפעל</h2>
            <div><p>{factory.text}</p><div className="inline-links"><ProductLink entry={factory} /></div></div>
          </div>
        ) : null}
      </section>
      <ContactCta />
    </>
  )
}

function ProductPage({ solution }) {
  const shutterPhoto = solution.id === 'shading' ? herzliyaRenovationProject.photos[1] : null
  const options = sortByOrder(solution.options || [])
  const relatedArticles = articles.filter((article) => article.productSlugs?.includes(solution.slug)).slice(0, 3)
  const dedupedGallery = sortByOrder(solution.gallery || []).filter((item, index, all) =>
    item.image !== solution.image && all.findIndex((entry) => entry.image === item.image) === index,
  )
  return (
    <>
      {solution.image && solution.showHeroImage !== false ? (
        <>
          <section className="ed-hero ed-internal">
            <img className="ed-heroimage" src={asset(shutterPhoto?.image || solution.image)} alt={shutterPhoto?.alt || solution.alt} fetchPriority="high" />
            <div className="ed-hero-inner"><h1>{shutterPhoto ? 'תריסים והצללה' : solution.title}{shutterPhoto ? <small>תריסי גלילה חשמליים עם ארגז סמוי או חיצוני</small> : null}</h1><WhatsAppLink message={whatsappMessages.plans} /></div>
          </section>
          <div className="ed-product-caption ed-wrap"><a className="ed-line" href={href(routes.systems)}>למוצרים ←</a>{shutterPhoto ? <span>ויטרינה עם ארגז תריס חיצוני, הרצליה</span> : solution.imageCaption ? <span>{solution.imageCaption}</span> : null}</div>
          {shutterPhoto ? <section className="ed-product-copy ed-wrap">
            <h2>מה נכנס בפתח?</h2>
            <div>
              <details open><summary>מה ההבדל בין ארגז סמוי לחיצוני?</summary><p>ארגז סמוי משתלב בגמר מעל הפתח, וצריך לתכנן לו מקום וגישה לתחזוקה. ארגז חיצוני נשאר גלוי ועשוי להתאים כשאין הכנה לסמוי.</p></details>
              <details><summary>מה קובע את גודל הארגז?</summary><p>גובה הפתח וסוג השלבים משפיעים על נפח הגלילה. בודקים את רוחב התריס ואת העומק הפנוי לפי המערכת שנבחרה, לא לפי עובי הקיר לבדו.</p></details>
              <details><summary>מה נכלל בהצעה?</summary><p>מפרטים את הארגז, התריס, המסילות, המנוע וההתקנה לפי הפתרון. את ההכנה ואת חיבור החשמל מתאמים בנפרד עם החשמלאי.</p></details>
            </div>
          </section> : <div className="ed-product-opening ed-wrap"><p>{solution.text}</p></div>}

        </>
      ) : (
        <section className="editorial-intro product-intro product-intro-text">
          <a className="text-link" href={href(routes.systems)}>כל המוצרים <ArrowLeft aria-hidden="true" /></a>
          <h1>{solution.title}</h1><p>{solution.text}</p>
          <WhatsAppLink message={solution.id === 'factory' ? whatsappMessages.b2b : whatsappMessages.plans} />
        </section>
      )}
      <section className="section decision-section">
        <h2>{solution.id === 'factory' ? 'מה אפשר להזמין?' : shutterPhoto ? 'אפשרויות הצללה' : 'מה נכנס בפתח?'}</h2>
        <div className="decision-list">
          {options.map((option) => (
            <article id={option.id} key={option.id || option.title} className="product-option-row">
              <div><h3>{option.title}</h3><p>{option.text}</p></div>
              {option.image && option.image !== solution.image && !dedupedGallery.some((item) => item.image === option.image) ? (
                <img src={asset(option.image)} alt={option.alt} width="144" height="104" loading="lazy" />
              ) : null}
            </article>
          ))}
        </div>
      </section>
      {solution.seriesGuide?.length ? (
        <section className="section decision-section series-section">
          <h2>סדרות שכדאי להכיר</h2>
          <p>{solution.seriesNote || "מספר הסדרה הוא נקודת התחלה. ההתאמה נקבעת לפי מידות הפתח, אופן הפתיחה והזיגוג בפועל."}</p>
          <div className="decision-list">{solution.seriesGuide.map((entry) => (
            <article key={entry.title}>
              <h3>{entry.title}</h3>
              <p>{entry.text}</p>
              {entry.url ? <a href={entry.url}>מפרט היצרן <ArrowLeft aria-hidden="true" /></a> : null}
            </article>
          ))}</div>
        </section>
      ) : null}
      <section className="section decision-section">
        <h2>מה בודקים לפני ביצוע</h2>
        <ul className="plain-checks">{solution.checks.map((item) => <li key={item}>{item}</li>)}</ul>
        {solution.includes?.length ? <p className="decision-includes">פרטים לתיאום: {solution.includes.join(' · ')}</p> : null}
      </section>
      {dedupedGallery.length ? (
        <section className="section product-examples">
          <h2>דוגמאות לעבודות אלומיניום</h2>
          <ProjectGrid items={dedupedGallery} showCaptions={false} />
          <a className="text-link" href={href(routes.projects)}>לתיק העבודות <ArrowLeft aria-hidden="true" /></a>
        </section>
      ) : null}
      {relatedArticles.length ? <ArticleLinks items={relatedArticles} title="כדאי לבדוק לפני שמזמינים" /> : null}
      <ContactCta />
    </>
  )
}

const renovationImageFolder = 'media/projects/herzliya-pituach/'

function ProjectsPage() {
  const [category, setCategory] = useState('הכל')
  const taggedItems = sortByOrder(galleryItems)
    .filter((item) => !item.image.startsWith(renovationImageFolder) && item.image !== pages[routes.home].hero.image)
    .map((item) => ({ ...item, category: item.category || 'מודרני' }))
  const categories = ['הכל', ...new Set(taggedItems.map((item) => item.category))]
  const items = category === 'הכל' ? taggedItems : taggedItems.filter((item) => item.category === category)

  return (
    <>
      <section className="editorial-intro">
        <h1>תיק עבודות</h1>
        <p>בתים שביצענו בהם עבודות אלומיניום. בחרו פרויקט כדי לראות את התמונות המלאות.</p>
      </section>
      <div className="section portfolio-cases">
        {projectCases.map((project) => <ProjectCase project={project} key={project.id} />)}
      </div>
      <section className="section section-light">
        <SectionTitle title="דוגמאות לעבודות אלומיניום" />
        <div className="project-filters" aria-label="סינון תמונות לפי סוג עבודה">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <ProjectGrid items={items} showCaptions={false} />
      </section>
      <ContactCta />
    </>
  )
}


function ProjectCase({ project }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    function openFromHash() {
      if (window.location.hash === `#${project.id}`) setOpen(true)
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [project.id])
  const [first, ...rest] = project.photos
  return (
    <details className="portfolio-case" id={project.id} open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>
        <ProjectPhoto item={first} sizes="(max-width: 760px) calc(100vw - 2rem), (max-width: 1100px) 45vw, 360px" />
        <div>
          <h2>{project.title}</h2>
          <p>{project.text}</p>
          <span className="portfolio-expand"><span className="portfolio-open-label">לכל תמונות הפרויקט</span><span className="portfolio-close-label">סגירת האלבום</span><ArrowLeft aria-hidden="true" /></span>
        </div>
      </summary>
      <div className="case-photo-grid portfolio-photos">
        {rest.map((photo) => (
          <figure key={photo.image} className={photo.height > photo.width ? 'case-photo-portrait' : undefined}>
            <ProjectPhoto item={photo} sizes="(max-width: 700px) calc(100vw - 2rem), 46vw" />
          </figure>
        ))}
      </div>
    </details>
  )
}

function ProjectGrid({ items, showCaptions = true }) {
  if (!items.length) {
    return <p className="project-empty">אין תמונות זמינות בקטגוריה הזו כרגע.</p>
  }

  return (
    <div className="project-grid">
      {items.map((item) => (
        <figure key={item.image}>
          <img src={asset(item.image)} alt={item.alt} loading="lazy" />
          {showCaptions ? <figcaption>{item.title}</figcaption> : null}
        </figure>
      ))}
    </div>
  )
}

function ProjectPhoto({ item, sizes }) {
  return (
    <img
      src={asset(item.image)}
      srcSet={item.mediumImage ? `${asset(item.mediumImage)} 640w, ${asset(item.image)} ${item.width}w` : undefined}
      sizes={item.mediumImage ? sizes : undefined}
      width={item.width}
      height={item.height}
      alt={item.alt}
      loading="lazy"
    />
  )
}


function AboutPage() {
  return (
    <>
      <section className="editorial-intro about-direct">
        <div>
          <h1>אודותינו</h1>
          <p>אנחנו מביאים ותק וניסיון בייצור ובהתקנה של חלונות, ויטרינות, דלתות ותריסים לבתים פרטיים ולבנייני מגורים.</p>
          <p>יש תוכנית? נעבור עליה יחד. אין עדיין? אפשר להתחיל בשיחה. לפני הייצור נסביר מה מתאים לפתחים שלכם ומה כלול בהצעה.</p>
        </div>
        <figure>
          <ProjectPhoto item={aboutInstallation} sizes="(max-width: 760px) calc(100vw - 2rem), 44vw" />
          <figcaption>התקנת ויטרינות בבית בשיפוץ בהרצליה. <a href={caseHref(projectCases[2])}>לפרויקט בהרצליה</a></figcaption>
        </figure>
      </section>
      <section className="section decision-section">
        <h2>מהתוכנית עד המסירה</h2>
        <div className="decision-list">
          <article><h3>מתאימים את המפרט</h3><p>כדאי להבין מה ההבדל בין האפשרויות לפני שבוחרים. אם משהו בתוכנית לא מתאים לפתח בפועל, נסביר מה אפשר לעשות אחרת.</p></article>
          <article><h3>מודדים ומתאמים</h3><p>לפני הייצור נבדוק את המידות באתר ונתאם עם בעלי המקצוע את ההכנות הנדרשות.</p></article>
          <article><h3>מייצרים, מתקינים ומוסרים</h3><p>הייצור וההתקנה נעשים לפי המידות והמפרט שסיכמנו. במסירה נעבור איתכם על הפתיחה, הסגירה והגימור.</p></article>
        </div>
        <a className="text-link" href={href(routes.process)}>לשלבי העבודה <ArrowLeft aria-hidden="true" /></a>
      </section>
      <ContactCta />
    </>
  )
}

function ProcessPage() {
  return (
    <>
      <section className="editorial-intro">
        <h1>תהליך העבודה</h1>
        <p>מה אתם שולחים, מה אנחנו בודקים, ומתי אפשר לעבור לייצור ולהתקנה.</p>
      </section>
      <ProcessSection />
      <ArticleLinks items={articles.slice(0, 2)} title="לפני ששולחים תוכניות" />
      <ContactCta />
    </>
  )
}


function KnowledgePage() {
  const [featured, ...guides] = articles
  const page = pages[routes.knowledge]
  return (
    <>
      <section className="editorial-intro knowledge-direct">
        <div><h1>מרכז ידע</h1><p>מה לבדוק בתוכנית, איך להשוות הצעות ואיך לבחור חלונות, זכוכית ותריסים בלי ללכת לאיבוד במפרט.</p></div>
        <img src={asset(page.hero.image)} alt={page.hero.alt} />
      </section>
      <section className="section knowledge-index">
        <a className="knowledge-feature" href={href(articleRoute(featured))}>
          <div className="knowledge-feature-line"><TopicIcon kind="plans" /><div><span>מתחילים כאן</span><h2>{featured.title}</h2><p>{featured.description}</p></div></div>
        </a>
        <h2>מדריכים לפי שאלה</h2>
        <ul className="knowledge-list">
          {guides.map((article) => (
            <li key={article.slug}><a href={href(articleRoute(article))}>
              <TopicIcon kind={articleIcon(article)} /><div><h3>{article.title}</h3><p>{article.description}</p></div><ArrowLeft aria-hidden="true" />
            </a></li>
          ))}
        </ul>
      </section>
    </>
  )
}

function ArticleLinks({ items, title = 'מדריכים קשורים', products = [] }) {
  if (!items.length && !products.length) return null
  return (
    <section className="section related-content">
      <h2>{title}</h2>
      <ul>
        {items.map((article) => <li key={article.slug}><a href={href(articleRoute(article))}>{article.title}<ArrowLeft aria-hidden="true" /></a></li>)}
        {products.map((product) => <li key={product.slug}><a href={href(productRoute(product))}>{product.title}<ArrowLeft aria-hidden="true" /></a></li>)}
      </ul>
    </section>
  )
}

function ArticlePage({ article }) {
  const related = (article.related || []).map(getArticle).filter(Boolean)
  const products = (article.productSlugs || []).map((slug) => solutions.find((item) => item.slug === slug)).filter(Boolean)
  return (
    <>
      <section className="article-hero">
        <div>
          <a href={href(routes.knowledge)}>מרכז ידע</a>
          <h1>{article.title}</h1>
          <p>{article.description}</p>
        </div>
        <img src={asset(article.image)} alt={article.alt} />
      </section>
      <article className="section section-light article-body">
        {article.sections.map((section, index) => (
          <section key={section.title || index}>
            {section.title ? <h2>{section.title}</h2> : null}
            {section.image ? <ArticleMedia section={section} /> : null}
            {section.body.map((paragraph) => (
              <p className={paragraph.startsWith('•') ? 'bullet-line' : undefined} key={paragraph}>
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </article>
      {article.sources?.length ? (
        <section className="section related-content article-sources">
          <h2>קישורים למפרטי היצרן</h2>
          <ul>{article.sources.map((source) => <li key={source.href}><a href={source.href}>{source.label}<ArrowLeft aria-hidden="true" /></a></li>)}</ul>
        </section>
      ) : null}
      <ArticleLinks items={related} products={products} />
      <ArticleCta />
    </>
  )
}

function ArticleMedia({ section }) {
  return (
    <figure className="article-media">
      <img src={asset(section.image)} alt={section.imageAlt} loading="lazy" />
      {section.caption ? <figcaption>{section.caption}</figcaption> : null}
    </figure>
  )
}

function ArticleCta() {
  return (
    <section className="article-cta">
      <div>
        <h2>{sharedCta.title}</h2>
        <p>{sharedCta.text}</p>
      </div>
      <CtaActions />
    </section>
  )
}


function ContactPage() {
  return (
    <section className="contact-direct section">
      <div>
        <h1>הצעת מחיר או פגישת ייעוץ</h1>
        <p>יש לכם תוכנית אלומיניום או מפרט? שלחו אותם בוואטסאפ לקבלת הצעת מחיר. אין עדיין תוכנית? אפשר לתאם פגישת ייעוץ.</p>
        <WhatsAppLink wide />
        <p className="contact-direct-note">הכפתור פותח שיחה. ההודעה לא נשלחת עד שלוחצים על שליחה בוואטסאפ.</p>
      </div>
      <aside>
        <h2>פרטי קשר</h2>
        <ul>
          <li><Phone aria-hidden="true" /><a href={`tel:${siteInfo.phone}`}>{siteInfo.phoneDisplay}</a></li>
          <li><Mail aria-hidden="true" /><a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></li>
          <li><MapPin aria-hidden="true" /><span>{siteInfo.location}</span></li>
          <li><span>{siteInfo.hours}</span></li>
        </ul>
      </aside>
    </section>
  )
}

function ContactCta() {
  return (
    <section className="contact-cta">
      <div>
        <h2>{sharedCta.title || homeContent.contactCtaTitle}</h2>
        <p>{sharedCta.text || homeContent.contactCtaText}</p>
      </div>
      <CtaActions />
    </section>
  )
}

function CtaActions({ className = 'contact-cta-actions' }) {
  return (
    <div className={className}>
      <WhatsAppLink wide />
      <a className="button button-outline" href={`tel:${siteInfo.phone}`}>
        {sharedCta.phoneButton}
      </a>
      <a className="button button-outline" href={`mailto:${siteInfo.email}`}>
        {sharedCta.emailButton}
      </a>
    </div>
  )
}

function Footer({ contactInPage }) {
  return <footer className="ed-foot">
    <div><Brand /><p>{siteInfo.location}</p><div className="ed-policy"><a href={href(routes.accessibility)}>הצהרת נגישות</a></div></div>
    <nav aria-label="קישורי תחתית">{footerNavItems.filter((item) => item.route !== routes.home).map((item) => (
      <a key={item.route} href={href(item.route)}>{item.label}</a>
    ))}</nav>
    <div className="ed-foot-contact">
      {contactInPage ? null : <p>יש תוכנית? שלחו אותה להצעת מחיר או תאמו פגישת ייעוץ.</p>}
      <div>{contactInPage ? null : <WhatsAppLink />}
        <a dir="ltr" href={`tel:${siteInfo.phone}`}>{siteInfo.phoneDisplay}</a>
        <a href={`mailto:${siteInfo.email}`}>מייל</a>
      </div>
    </div>
  </footer>
}

function sortByOrder(items = []) {
  return [...items].sort((a, b) => Number(a.order || 0) - Number(b.order || 0))
}



export default App
