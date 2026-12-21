import { stylePhotos } from './content/families'
import { FamilyPage, FamilyMenu, CombinedModernPage, ProductFamilyPage, ProductTechnicalRows, SeriesStyleLabel } from './Family'
import { lazy, Suspense, useEffect, useId, useMemo, useRef, useState } from 'react'
import {
  Accessibility,
  ArrowLeft,
  Blinds,
  BookOpen,
  ClipboardCheck,
  ChevronLeft,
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
  ZoomIn,
} from 'lucide-react'
import { articles, articleRoute, getArticle } from './content/articles'
import { guideSlugs, knowledgeStages, nextGuide } from './content/knowledgeJourney'
import { familySeries } from './content/familySeries'
import Opening from './Opening'
import { recordWhatsAppClick } from './siteMeasurement'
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
import './HomeProducts.css'

const { processSteps, solutions } = catalog
const seriesGuideHref = href(`${routes.knowledge}/${guideSlugs.series}`)
const quoteHref = `${href(routes.contact)}#quote-or-consultation`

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

const aboutInstallation = {
  image: 'media/site/herzliya-vitrine-installation.webp',
  mediumImage: 'media/site/herzliya-vitrine-installation-640.webp',
  width: 1152,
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
    <div className={`site-shell${[routes.home, routes.systems].includes(route) ? " reference-sketch" : ""}`}>
      <BrandFilters />
      {page.isEditor ? null : <a className="ed-skip" href="#main-content">דילוג לתוכן הראשי</a>}
      {page.isEditor ? null : <Header route={route} immersive={immersive} />}
      <main id="main-content" tabIndex={-1}>{page.node}</main>
      {page.isEditor ? null : <Footer contactInPage={route !== routes.home} />}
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
  const project = projectCases.find((entry) => entry.route === route)
  if (project) return { meta: pages[route], node: <ProjectDetailPage project={project} /> }
  if (route === routes.about) return { meta: pages[routes.about], node: <AboutPage /> }
  if (route === routes.process) return { meta: pages[routes.process], node: <ProcessPage /> }
  if (route === routes.knowledge) return { meta: pages[routes.knowledge], node: <KnowledgePage /> }
  if (route === routes.contact) return { meta: pages[routes.contact], node: <ContactPage /> }
  if (route === routes.accessibility) return { meta: pages[routes.accessibility], node: <AccessibilityPage /> }

  return { meta: pages[routes.home], node: <HomePage /> }
}

function WhatsAppLink({ message, label = 'שלחו לנו הודעה בוואטסאפ', onClick, wide = false, outline = false, intent = 'general' }) {
  function handleClick(event) {
    onClick?.(event)
    if (!event.defaultPrevented && event.nativeEvent.isTrusted) recordWhatsAppClick(intent)
  }
  return (
    <a className={wide ? "wa-icon-link wa-wide" : "wa-icon-link"} href={whatsappHref(message)} aria-label={label} title={label} onClick={handleClick}>
      <img src={asset(outline ? 'media/site/whatsapp-outline-white.svg' : 'media/site/whatsapp.svg')} alt="" width="40" height="40" />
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
      <p>עדכון אחרון: 19 בדצמבר 2026.</p>
    </article>
  )
}

function BrandFilters() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <defs>
        {[['ashbel-mark-ink', '#262628'], ['ashbel-mark-light', '#ffffff']].map(([id, color]) => (
          <filter key={id} id={id} colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
            <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.2126 -0.7152 -0.0722 1 0" result="mask" />
            <feComponentTransfer in="mask" result="ink">
              <feFuncA type="linear" slope="2.65" intercept="-0.055" />
            </feComponentTransfer>
            <feFlood floodColor={color} result="tone" />
            <feComposite in="tone" in2="ink" operator="in" />
          </filter>
        ))}
      </defs>
    </svg>
  )
}

function Brand({ onClick, light = false }) {
  return <a className="ed-brand" href={href(routes.home)} onClick={onClick}>
    <img src={asset(siteInfo.logo)} alt="" width="37" height="37" style={{ background: 'transparent', clipPath: 'inset(12%)', transform: 'scale(1.24)', filter: `url(#ashbel-mark-${light ? 'light' : 'ink'})` }} />
    <span>אשבל <small>מערכות אלומיניום</small></span>
  </a>
}

const editorialNav = [
  { label: 'עבודות לדוגמה', route: routes.projects },
  { label: 'מוצרים', route: routes.systems },
  { label: 'מרכז ידע', route: routes.knowledge },
  { label: 'אודותינו', route: routes.about },
]

function Header({ route, immersive }) {
  const dialog = useRef(null)
  const trigger = useRef(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const onHome = route === routes.home
  useEffect(() => {
    if (!onHome) return
    const sync = () => setScrolled(window.scrollY > 40)
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    return () => window.removeEventListener('scroll', sync)
  }, [onHome])
  const close = () => dialog.current?.close()
  const links = (items, mobile = false) => items.map((item) => (
    <a key={item.route} href={href(item.route)} onClick={mobile ? close : undefined} aria-current={route === item.route ? 'page' : undefined}>{item.label}</a>
  ))

  return (
    <header className={`ed-head${immersive ? ' ed-overlay' : ''}${onHome ? ' ed-head-home' : ''}${onHome && scrolled ? ' ed-head-docked' : ''}`}>
      <Brand light />
      <nav className="ed-desktop-nav" aria-label="ניווט ראשי">{links(editorialNav)}</nav>
      <div className="ed-head-tools">
      <a className="ed-headcontact" dir="ltr" href={`tel:${siteInfo.phone}`}>{siteInfo.phoneDisplay}</a>
      <AccessibilityControl />
      <button ref={trigger} type="button" className="ed-menu-btn" aria-label="פתיחת תפריט" aria-controls="ed-menu" aria-expanded={open}
        onClick={() => { dialog.current.showModal(); setOpen(true) }}><Menu aria-hidden="true" /></button>
      </div>
      <dialog ref={dialog} className="ed-drawer" id="ed-menu" aria-label="תפריט"
        onClose={() => { setOpen(false); trigger.current?.focus({ preventScroll: true }) }}>
        <div className="ed-drawer-head"><Brand onClick={close} light /><button type="button" aria-label="סגירת תפריט" onClick={close}><X aria-hidden="true" /></button></div>
        <nav aria-label="תפריט מובייל">{links([...editorialNav, ...navItems.filter((item) => [routes.process, routes.contact].includes(item.route))], true)}</nav>
        <WhatsAppLink onClick={close} wide />
      </dialog>
    </header>
  )
}

const projectCases = [
  { ...petahTikvaProject, id: 'petah-tikva', route: `${routes.projects}/בית-פרטי-בפתח-תקווה` },
  { ...courtyardHomeProject, id: 'belgian-home', route: `${routes.projects}/בית-פרטי-עם-פרופיל-בלגי` },
  { ...herzliyaRenovationProject, id: 'herzliya', route: `${routes.projects}/בית-בשיפוץ-בהרצליה` },
]
const featuredCases = [projectCases[1], projectCases[0], projectCases[2]]
const caseHref = (project) => href(project.route)
const productThumbnails = {
  windows: 'media/projects/narrow-window-stone.webp',
  vitrines: 'media/projects/standalone/white-sliding-balcony.webp',
  doors: 'media/projects/ribbed-glass-door.webp',
  shading: 'media/projects/herzliya-pituach/herzliya-pituach-shutter-front-04.jpg',
  outdoor: 'media/site/laundry-screen-thumbnail.webp',
}

const homeProductTiles = [
  { title: 'סגנון קלאסי', slug: 'סגנון-מודרני', ...stylePhotos.modern },
  { title: 'סגנון כפרי בלגי', slug: 'סגנון-כפרי-בלגי', image: 'media/projects/courtyard-home/09.webp', medium: 'media/projects/courtyard-home/09-640.webp', width: 1448, height: 1086, position: '40% 43%' },
  { title: 'סגנון מודרני', slug: catalog.combinedModern.slug, ...stylePhotos['combined-modern'] },
  { title: 'מערכות הצללה', slug: 'תריסים-ופתרונות-הצללה', image: 'media/projects/petah-tikva/dining.webp', medium: 'media/projects/petah-tikva/dining-640.webp', width: 1152, height: 884, position: '46% 50%' },
  { title: 'מסתורי אלומיניום', slug: 'פתרונות-היקפיים-מאלומיניום', image: 'media/site/laundry-screen.webp', medium: 'media/site/laundry-screen-640.webp', width: 1448, height: 1086, position: '50% 48%' },
]

function HomeProductBands() {
  return <section className="home-product-bands" id="products" aria-labelledby="home-product-heading">
    <header className="ed-wrap home-product-heading">
      <h2 id="home-product-heading">מערכות אלומיניום לבית</h2>
      <p>הכירו את הסגנונות והסדרות ומצאו מה מתאים לבית שלכם.</p>
    </header>
    <ul className="home-product-band-list">
      {homeProductTiles.map(({ title, slug, image, medium, width, height, position }) => <li key={slug}>
        <a className={'home-product-band' + (image ? '' : ' home-product-band-text')} href={href(routes.systems + '/' + slug)}>
          {image && <img src={asset(image)} srcSet={medium ? `${asset(medium)} 640w, ${asset(image)} ${width}w` : undefined} sizes={medium ? (slug === 'פתרונות-היקפיים-מאלומיניום' ? '(max-width: 759px) 100vw, (max-width: 1099px) 94vw, min(47vw, 720px)' : '(max-width: 759px) 100vw, (max-width: 1099px) 48vw, min(32vw, 480px)') : undefined} width={width} height={height} style={{ objectPosition: position }} loading="lazy" decoding="async" alt="" />}
          <span className="home-product-band-caption"><strong>{title}</strong><span>לצפייה <ChevronLeft aria-hidden="true" /></span></span>
        </a>
      </li>)}
    </ul>
    <div className="ed-wrap home-product-all"><a href={href(routes.systems)}>כל המוצרים <ArrowLeft aria-hidden="true" /></a></div>
  </section>
}

function HomePage() {
  const [selected, setSelected] = useState(0)
  const project = featuredCases[selected]
  const featureIndex = project.id === 'petah-tikva' ? 2 : 0
  const viewer = usePhotoViewer(project.photos)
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
          <h1><span>ייצור מערכות אלומיניום</span>{' '}<span>לבתים פרטיים ולבנייני מגורים</span></h1>
          <div style={{ gridColumn: 2, justifySelf: 'end' }}>
            <WhatsAppLink outline />
          </div>
        </div>
      </section>
      <HomeProductBands />
      <section className="ed-chapter" id="works">
        <div className="ed-rail">
          <h2>עבודות לדוגמה</h2>
          <ol>{featuredCases.map((item, index) => (
            <li key={item.id}><button type="button" aria-pressed={selected === index} aria-controls="ed-feature" onClick={() => setSelected(index)}>
              <strong>{item.title}</strong>
            </button></li>
          ))}</ol>
        </div>
        <div className="ed-feature" id="ed-feature" data-project={project.id}>
          <PhotoTile item={project.photos[featureIndex]} sizes="(max-width: 760px) 100vw, 66vw" onClick={(event) => viewer.openAt(featureIndex, event)} />
          <div className="ed-feature-caption">
            <span aria-live="polite">{project.title}</span>
            <a className="ed-feature-link" href={caseHref(project)}>תמונות נוספות <ChevronLeft aria-hidden="true" /></a>
          </div>
          {viewer.modal}
        </div>
      </section>
      <section className="ed-information ed-home-approach" id="about" aria-labelledby="home-approach-title">
        <div className="ed-info">
          <h2 id="home-approach-title">הצעת מחיר או פגישת ייעוץ</h2>
          <p>שלחו לנו תוכנית או מפרט אלומיניום לקבלת הצעת מחיר. אם אתם צריכים עזרה בתכנון, אפשר לקבוע פגישת ייעוץ.</p>
          <a className="ed-line" href={href(routes.process)}>לשלבי העבודה <ArrowLeft aria-hidden="true" /></a>
        </div>
        <figure>
          <ProjectPhoto item={aboutInstallation} sizes="(max-width: 760px) calc(100vw - 2rem), 42vw" />
        </figure>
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

function ProcessSection() {
  return (
    <section className="section process-layout process-flow" aria-label="שלבי העבודה">
      <ol className="process-flow-steps">
        {sortByOrder(processSteps).map((step) => (
          <li key={step.title}>
            <span aria-hidden="true">{String(step.order).padStart(2, '0')}</span>
            <div><h2>{step.title}</h2><p>{step.text}</p></div>
          </li>
        ))}
      </ol>
      <figure className="process-flow-photo">
        <ProjectPhoto item={aboutInstallation} sizes="(max-width: 760px) calc(100vw - 2rem), 40vw" />
        <figcaption><a className="about-detail-link" href={caseHref(projectCases[2])}>לפרויקט בהרצליה <ArrowLeft aria-hidden="true" /></a></figcaption>
      </figure>
    </section>
  )
}

function getProductFinder() {
  return catalog.productFinder
}

function ProductLink({ entry }) {
  const target = `${href(`${routes.systems}/${entry.slug}`)}${entry.anchor ? `#${entry.anchor.replace(/^#/, '')}` : ''}`
  return <a href={target}>{entry.title} <ArrowLeft aria-hidden="true" /></a>
}

const catalogDescriptions = {
  windows: 'ציר, קיפ והזזה לחדרים, למטבח ולחדרי רחצה.',
  vitrines: 'פתרונות הזזה לפי גודל הפתח וחלוקת הכנפיים.',
  doors: 'דלתות ציר מזוגגות, עם סף ונעילה לפי השימוש.',
  shading: 'תריסי גלילה, רפפות ופתרונות הצללה.',
  outdoor: 'מסתורי כביסה לפי מידה, עם גישה לתחזוקה.',
}
const catalogAlt = {
  windows: 'חלון אלומיניום עם מסגרת כהה',
  vitrines: 'ויטרינת הזזה לבנה למרפסת',
  doors: 'דלת מזוגגת במסגרת כהה',
  shading: 'תריס גלילה עם שלבים אופקיים',
  outdoor: 'מסתור כביסה עם שלבים אופקיים',
}

function SystemsPage() {
  const groups = getProductFinder()
  const factory = catalog.factoryLink
  return (
    <>
      <article className="catalog-page">
        <header className="af-width catalog-heading">
          <h1>מוצרי אלומיניום</h1>
          <p>בחרו לפי סוג הפתח או לפי הסגנון של הבית.</p>
          <nav className="catalog-jump-nav" aria-label="ניווט בקטלוג"><a href="#by-product">לפי מוצר</a><a href="#by-style">לפי סגנון</a><a href={seriesGuideHref}>השוואת סדרות קליל</a></nav>
        </header>
        <section className="af-width catalog-block" id="by-product" aria-labelledby="catalog-products">
          <h2 id="catalog-products">לפי מוצר</h2>
          <div className="catalog-grid">
            {groups.map((group) => {
              const link = href(`${routes.systems}/${group.slug}`)
              return <article className="catalog-product" key={group.id} id={group.id} data-kind={group.id}>
                <img className="catalog-product-photo" src={asset(productThumbnails[group.id])} alt={catalogAlt[group.id]} loading="lazy" />
                <div className="catalog-product-text">
                  <h3>{group.title}</h3>
                  <p>{catalogDescriptions[group.id]}</p>
                  <a className="catalog-primary" href={link} aria-label={`למוצר: ${group.title}`}>למוצר <ArrowLeft aria-hidden="true" /></a>
                  {group.links.some(entry => entry.anchor) && <nav className="catalog-shortcuts" aria-label={`מעבר בתוך ${group.title}`}>{group.links.filter(entry => entry.anchor).map(entry=><ProductLink key={entry.anchor} entry={entry}/>)}</nav>}
                </div>
              </article>
            })}
            {factory && <article className="catalog-product catalog-factory" id="factory">
              <span className="catalog-factory-icon"><TopicIcon kind="factory" /></span>
              <div className="catalog-product-text"><h3>{factory.title}</h3><p>{factory.text}</p><a className="catalog-primary" href={href(`${routes.systems}/${factory.slug}`)}>לייצור וביצוע <ArrowLeft aria-hidden="true" /></a></div>
            </article>}
          </div>
        </section>
        <section className="catalog-style-section" id="by-style" aria-labelledby="catalog-styles">
          <div className="af-width catalog-block"><h2 id="catalog-styles">לפי סגנון</h2><p>אותו קו עיצובי בחלונות, בוויטרינות ובדלתות.</p><FamilyMenu combined /></div>
        </section>
      </article>
      <ContactCta />
    </>
  )
}

function ProductPage({ solution }) {
  if (solution.id === catalog.combinedModern.id) return <><CombinedModernPage /><ContactCta quoteFlow /></>
  if (solution.productFamily) {
    const guides = solution.guides.map(getArticle).filter(Boolean)
    const example = solution.id === 'windows' ? {
      image: 'media/projects/standalone/window-lower-fixed-panel.webp', alt: 'חלון עם חלק תחתון קבוע', label: 'חלון עם חלק תחתון קבוע'
    } : solution.id === 'vitrines' ? {
      image: 'media/projects/standalone/white-sliding-balcony.webp', alt: 'ויטרינת הזזה ביציאה למרפסת', label: 'ויטרינת הזזה למרפסת'
    } : null
    return <>
      <ProductFamilyPage product={solution} />
      {example && <section className="af-width af-example" aria-labelledby="product-example-heading">
        <h2 id="product-example-heading">דוגמה מהעבודה</h2>
        <figure><img src={asset(example.image)} alt={example.alt} loading="lazy" /><figcaption>{example.label}</figcaption></figure>
        <a className="text-link" href={href(routes.projects)}>לעבודות נוספות <ArrowLeft aria-hidden="true" /></a>
      </section>}
      <ArticleLinks items={guides} title="מה כדאי לבדוק לפני שמזמינים" />
      <ContactCta quoteFlow />
    </>
  }
  if (solution.entries) return <><FamilyPage family={solution} /><ContactCta quoteFlow /></>
  const isVitrinePage = solution.id === 'modern'
  const cover = isVitrinePage ? courtyardHomeProject.photos[0] : null
  const isShadingPage = solution.id === 'shading'
  const isFactoryPage = solution.id === 'factory'
  const gallery = isVitrinePage
    ? ['window-lower-fixed-panel.webp', 'home-step-04-tilt-window.webp'].map((image) => galleryItems.find((item) => item.image.endsWith('/' + image))).filter(Boolean)
    : sortByOrder(solution.gallery || [])
  const preferredGuides = isVitrinePage
    ? ['עומק-פתח-מסילות-רשת-ותריס', 'סוגי-פרופילים-ופתחים-המדריך-המלא-לבחירה-חכמה-בבית-הפרטי', 'סדרות-קליל-לפי-פתח'].map(getArticle).filter(Boolean)
    : solution.id === 'belgian' ? [getArticle('סדרות-קליל-לפי-פתח')].filter(Boolean) : []
  const options = sortByOrder(solution.options || [])
  const relatedArticles = [...new Set([...preferredGuides, ...articles.filter((article) => article.productSlugs?.includes(solution.slug))])].slice(0, 3)
  const dedupedGallery = gallery.filter((item, index, all) =>
    (isShadingPage || item.image !== solution.image) && all.findIndex((entry) => entry.image === item.image) === index,
  )
  return (
    <>
      {isShadingPage ? (
        <>
          <section className="editorial-intro product-intro product-intro-text">
            <a className="text-link" href={href(routes.systems)}>כל המוצרים <ArrowLeft aria-hidden="true" /></a>
            <h1>{solution.title}</h1>
            <p>תריסי גלילה, רפפות ופתרונות הצללה לפי הפתח וההכנות בשטח.</p>
            <WhatsAppLink message={whatsappMessages.plans} />
          </section>
          <section className="section product-examples shutter-portraits" aria-label="תמונות תריסי גלילה מהעבודה">
            <ProjectGrid items={dedupedGallery} nameImages />
            <a className="text-link" href={caseHref(projectCases[2])}>דוגמה לארגז תריס חיצוני בפרויקט בהרצליה <ArrowLeft aria-hidden="true" /></a>
          </section>
          <section className="ed-product-copy ed-wrap">
            <h2>מה נכנס בפתח?</h2>
            <div>
              <details open><summary>מה ההבדל בין ארגז סמוי לחיצוני?</summary><p>ארגז סמוי משתלב בגמר מעל הפתח, וצריך לתכנן לו מקום וגישה לתחזוקה. ארגז חיצוני נשאר גלוי ועשוי להתאים כשאין הכנה לסמוי.</p></details>
              <details><summary>מה קובע את גודל הארגז?</summary><p>גובה הפתח וסוג השלבים משפיעים על המקום שהתריס תופס כשהוא מגולגל. בודקים את רוחב התריס ואת העומק הפנוי לפי המערכת שנבחרה, לא לפי עובי הקיר לבדו.</p></details>
              <details><summary>מה נכלל בהצעה?</summary><p>מפרטים את הארגז, התריס, המסילות, המנוע וההתקנה לפי הפתרון. את ההכנה ואת חיבור החשמל מתאמים בנפרד עם החשמלאי.</p></details>
            </div>
          </section>
        </>
      ) : solution.image && solution.showHeroImage !== false ? (
        <>
          <section className="ed-hero ed-internal">
            <img className="ed-heroimage" src={asset(cover?.image || solution.image)} srcSet={cover ? `${asset(cover.mediumImage)} 640w, ${asset(cover.image)} ${cover.width}w` : undefined} sizes={cover ? '100vw' : undefined} alt={cover?.alt || solution.alt} fetchPriority="high" />
            <div className="ed-hero-inner"><h1>{cover ? 'ויטרינות הזזה וחלונות אלומיניום' : solution.title}</h1><WhatsAppLink message={whatsappMessages.plans} /></div>
          </section>
          <div className="ed-product-caption ed-wrap"><a className="ed-line" href={href(routes.systems)}>למוצרים ←</a>{cover ? <a href={caseHref(projectCases[1])}>לתמונות מהבית עם הפרופיל הבלגי</a> : solution.imageCaption ? <span>{solution.imageCaption}</span> : null}</div>
          <div className="ed-product-opening ed-wrap"><p>{solution.text}</p></div>

        </>
      ) : (
        <section className="editorial-intro product-intro product-intro-text">
          <a className="text-link" href={href(routes.systems)}>כל המוצרים <ArrowLeft aria-hidden="true" /></a>
          <h1>{solution.title}</h1><p>{solution.text}</p>
          {isFactoryPage ? <ContractorQuoteLink /> : <WhatsAppLink message={whatsappMessages.plans} />}
        </section>
      )}
      <section className="section decision-section">
        <h2>{isFactoryPage ? 'מה כולל הביצוע' : isShadingPage ? 'אפשרויות הצללה' : 'מה נכנס בפתח?'}</h2>
        <div className="decision-list">
          {options.map((option) => (
            <article id={option.id} key={option.id || option.title} className="product-option-row">
              <div><h3>{option.title}</h3><p>{option.text}</p></div>
              {option.id === 'modern-windows' && dedupedGallery.length ? (
                <div className="product-window-examples" aria-label="חלון עם קבוע תחתון וחלון קיפ">
                  <ProjectGrid items={dedupedGallery} showCaptions={false} nameImages />
                </div>
              ) : null}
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
              {entry.url ? <a href={`${href(`${routes.knowledge}/סדרות-קליל-לפי-פתח`)}#klil-${entry.title.match(/\d+/)?.[0]}`}>הסבר על הסדרה <ArrowLeft aria-hidden="true" /></a> : null}
            </article>
          ))}</div>
        </section>
      ) : null}
      <section className="section decision-section">
        <h2>{isFactoryPage ? 'מה לצרף להצעת מחיר' : 'מה בודקים לפני ביצוע'}</h2>
        <ul className="plain-checks">{solution.checks.map((item) => <li key={item}>{item}</li>)}</ul>
        {!isFactoryPage && solution.includes?.length ? <p className="decision-includes">פרטים לתיאום: {solution.includes.join(' · ')}</p> : null}
      </section>
      {!isVitrinePage && !isShadingPage && dedupedGallery.length ? (
        <section className="section product-examples" aria-label="תמונות מהעבודה">
          <ProjectGrid items={dedupedGallery} showCaptions={false} />
          <a className="text-link" href={href(routes.projects)}>תמונות מהשטח <ArrowLeft aria-hidden="true" /></a>
        </section>
      ) : null}
      {relatedArticles.length ? <ArticleLinks items={relatedArticles} title="כדאי לבדוק לפני שמזמינים" /> : null}
      {isFactoryPage ? <ContractorCta /> : <ContactCta />}
    </>
  )
}


function ProjectsPage() {
  const [category, setCategory] = useState('מבחר')
  useEffect(() => {
    function redirectLegacyProject() {
      const match = projectCases.find((project) => window.location.hash === `#${project.id}`)
      if (match) window.location.replace(caseHref(match))
    }
    redirectLegacyProject()
    window.addEventListener('hashchange', redirectLegacyProject)
    return () => window.removeEventListener('hashchange', redirectLegacyProject)
  }, [])
  const types = ['חלונות', 'ויטרינות והזזה', 'דלתות וזכוכית', 'תריסים והצללה']
  const projectImages = new Set(projectCases.flatMap((project) => project.photos.map((photo) => photo.image)))
  const taggedItems = sortByOrder(galleryItems)
    .filter((item) => types.includes(item.category) && !projectImages.has(item.image))
    .sort((a, b) => types.indexOf(a.category) - types.indexOf(b.category))
  const categories = ['מבחר', 'כל התמונות', ...types.filter((type) => taggedItems.some((item) => item.category === type))]
  const picker = useRef(null)
  const overview = category === 'מבחר'
  const shownTypes = overview || category === 'כל התמונות' ? categories.slice(2) : [category]
  const chosenFirst = {
    'חלונות': ['window-lower-fixed-panel.webp', 'home-step-04-tilt-window.webp'],
    'ויטרינות והזזה': ['corner-wide-glazing.webp', 'white-sliding-balcony.webp'],
    'דלתות וזכוכית': ['geometric-glass-door.webp', 'ribbed-glass-door.webp'],
    'תריסים והצללה': ['herzliya-pituach-louver-detail-07.jpg', 'roller-shutter-stone-facade.webp'],
  }
  function itemsFor(type) {
    const items = taggedItems.filter((item) => item.category === type)
    if (!overview) return items
    const lead = (chosenFirst[type] || []).map((name) => items.find((item) => item.image.endsWith('/' + name))).filter(Boolean)
    return [...lead, ...items.filter((item) => !lead.includes(item))].slice(0, 2)
  }
  const visibleCount = shownTypes.reduce((total, type) => total + itemsFor(type).length, 0)
  function showType(type) {
    setCategory(type)
    picker.current?.querySelectorAll('button').forEach((button) => {
      if (button.dataset.category === type) button.focus()
    })
  }

  return (
    <>
      <section className="editorial-intro">
        <h1>עבודות לדוגמה</h1>
        <p>כמה בתים שעבדנו בהם, מההתקנה ועד לפרטים הקטנים בגמר.</p>
      </section>
      <div className="section portfolio-cases">
        {featuredCases.map((project) => <ProjectCase project={project} key={project.id} />)}
      </div>
      <section className="section section-light">
        <SectionTitle title="חלונות ופתחים" align="start" />
        <div className="project-filters" ref={picker} aria-label="סינון תמונות לפי סוג עבודה">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              data-category={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="ed-gallery-count" role="status">{visibleCount} תמונות</p>
        {shownTypes.map((type) => (
          <section className="ed-standalone-group" key={type} aria-label={type}>
            {shownTypes.length > 1 ? <h3>{type}</h3> : null}
            <ProjectGrid items={itemsFor(type)} showCaptions={false} nameImages />
            {overview && taggedItems.filter((item) => item.category === type).length > 2 ? (
              <button type="button" className="ed-gallery-expand" onClick={() => showType(type)}>עוד תמונות: {type}</button>
            ) : null}
          </section>
        ))}
      </section>
      <ContactCta />
    </>
  )
}


function usePhotoViewer(items, showName = false) {
  const dialog = useRef(null)
  const lastTrigger = useRef(null)
  const [selected, setSelected] = useState(0)
  const heading = useId()
  const active = items[selected] || items[0]
  function openAt(index, event) {
    lastTrigger.current = event.currentTarget
    setSelected(index)
    if (!dialog.current.open) dialog.current.showModal()
  }
  function move(delta) {
    setSelected((index) => (index + delta + items.length) % items.length)
  }
  const modal = (
    <dialog ref={dialog} className="ed-photo-dialog" aria-labelledby={heading}
      onKeyDown={(event) => {
        if (items.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? 1 : -1)
      }}
      onClose={() => lastTrigger.current?.focus({ preventScroll: true })}>
      <div className="ed-photo-toolbar">
        <strong id={heading}>{showName && active?.title ? active.title : 'צפייה בתמונה'}</strong>
        <button type="button" onClick={() => dialog.current.close()} aria-label="סגירת תמונה"><X aria-hidden="true" /></button>
      </div>
      {active ? <img src={asset(active.image)} alt={active.alt} loading="lazy" /> : null}
      {items.length > 1 ? <div className="ed-photo-navigation">
        <button type="button" onClick={() => move(-1)}>התמונה הקודמת</button>
        <span className="ed-photo-position" aria-live="polite" aria-atomic="true">{Math.min(selected + 1, items.length)} מתוך {items.length}</span>
        <button type="button" onClick={() => move(1)}>התמונה הבאה</button>
      </div> : null}
    </dialog>
  )
  return { openAt, openFirst: (event) => openAt(0, event), modal }
}

function PhotoTile({ item, sizes, onClick }) {
  return <button type="button" className="ed-photo-tile" onClick={onClick} aria-label={`הגדלת תמונה: ${item.alt}`}>
    <ProjectPhoto item={item} sizes={sizes} />
    <span className="ed-photo-mark" aria-hidden="true"><ZoomIn /></span>
  </button>
}

function ProjectCase({ project }) {
  return (
    <article className="portfolio-case ed-project-case" id={project.id}>
      <a className="ed-case-head ed-case-link" href={caseHref(project)}>
        <ProjectPhoto item={project.photos[0]} sizes="(max-width: 760px) calc(100vw - 2rem), (max-width: 1100px) 45vw, 360px" />
        <div><h2>{project.title}</h2><p>{project.text}</p></div>
        <ChevronLeft aria-hidden="true" />
      </a>
    </article>
  )
}

function ProjectDetailPage({ project }) {
  return (
    <>
      <section className="editorial-intro ed-project-detail">
        <a className="text-link" href={href(routes.projects)}>חזרה לבתים <ArrowLeft aria-hidden="true" /></a>
        <h1>{project.title}</h1>
        <p>{project.text}</p>
      </section>
      <section className="section product-examples" aria-label="תמונות הבית">
        <ProjectGrid items={project.photos} showCaptions={false} detailCaptions />
      </section>
      <div className="section inline-links project-product-links" aria-label="מוצרים שמופיעים בבית">
        {project.id === 'petah-tikva' ? <a href={href(`${routes.systems}/תריסים-ופתרונות-הצללה`)}>לתריסים ופתרונות הצללה <ArrowLeft aria-hidden="true" /></a> : null}
        {project.id === 'belgian-home' ? <a href={href(`${routes.systems}/ויטרינות-הזזה`)}>לכל ויטרינות ההזזה <ArrowLeft aria-hidden="true" /></a> : null}
        {project.id === 'herzliya' ? <a href={href(`${routes.systems}/תריסים-ופתרונות-הצללה`)}>לתריסי גלילה וארגזי תריס <ArrowLeft aria-hidden="true" /></a> : null}
      </div>
      <ContactCta quoteFlow />
    </>
  )
}

function ProjectGrid({ items, showCaptions = true, detailCaptions = false, nameImages = false }) {
  const viewer = usePhotoViewer(items, nameImages)
  if (!items.length) {
    return <p className="project-empty">אין תמונות זמינות בקטגוריה הזו כרגע.</p>
  }

  return (
    <>
      <div className="project-grid">
        {items.map((item, index) => (
          <figure key={item.image}>
            <PhotoTile item={item} onClick={(event) => viewer.openAt(index, event)} />
            {detailCaptions && item.detailCaption ? <figcaption className="project-opening-caption">{item.detailCaption}</figcaption> : showCaptions ? <figcaption>{item.title}</figcaption> : null}
          </figure>
        ))}
      </div>
      {viewer.modal}
    </>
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


const aboutWorkPhotos = [
  {
    image: 'media/site/aluminum-production-equipment.webp',
    mediumImage: 'media/site/aluminum-production-equipment-720.webp',
    width: 1402,
    height: 1071,
    title: 'עיבוד אלומיניום',
    alt: 'מכבש לעיבוד אלומיניום עם מיגון צהוב',
  },
  { ...aboutInstallation, title: 'התקנת ויטרינות בהרצליה' },
]

const aboutSteps = [
  { title: 'בדיקת המפרט והצעת מחיר', text: 'לפני אישור ההצעה נערכת בדיקה הנדסית של התאמת הסדרות לתוכניות, למידות הפתחים ולדרישות התקינה הרלוונטיות. הצעת המחיר מפרטת את המערכות ואת היקף העבודה.' },
  { title: 'מדידה ותיאום', text: 'מאמתים מידות בשטח ומתאמים את ההכנות לפני הייצור.' },
  { title: 'ייצור, התקנה ומסירה', text: 'מייצרים לפי המפרט שאושר ובודקים את התפעול והגימור במסירה.' },
]

function AboutPage() {
  const viewer = usePhotoViewer(aboutWorkPhotos, true)
  return (
    <>
      <section className="editorial-intro about-intro">
        <h1>אודותינו</h1>
        <p>אשבל אלומיניום מייצרת ומתקינה חלונות, ויטרינות, דלתות ותריסים לבתים פרטיים ולבנייני מגורים.</p>
        <p>החברה מלווה בעלי בתים, קבלנים ויזמים בייעוץ מקצועי ובתיאום עם אדריכלים ובעלי המקצוע בפרויקט.</p>
      </section>
      <section className="section about-method" aria-labelledby="about-production-title">
        <h2 id="about-production-title">מהתוכנית עד המסירה</h2>
        <ol className="about-method-steps">
          {aboutSteps.map(({ title, text }, index) => (
            <li key={title}>
              <span className="about-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
        <a className="text-link about-detail-link" href={href(routes.process)}>לשלבי העבודה <ArrowLeft aria-hidden="true" /></a>
      </section>
      <section className="section about-gallery" aria-labelledby="about-gallery-title">
        <h2 id="about-gallery-title">ייצור והתקנה</h2>
        <div className="about-gallery-grid">
          {aboutWorkPhotos.map((item, index) => (
            <figure key={item.image}>
              <PhotoTile item={item} sizes="(max-width: 760px) 45vw, 500px" onClick={(event) => viewer.openAt(index, event)} />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
        <a className="text-link about-detail-link" href={caseHref(projectCases[2])}>לפרויקט בהרצליה <ArrowLeft aria-hidden="true" /></a>
        {viewer.modal}
      </section>
      <ContactCta />
    </>
  )
}

function ProcessPage() {
  return (
    <>
      <section className="editorial-intro process-intro">
        <h1>תהליך העבודה</h1>
        <p>מהייעוץ ובדיקת התוכניות ועד לייצור, להתקנה ולמסירה.</p>
      </section>
      <ProcessSection />
      <ArticleLinks items={articles.slice(0, 2)} title="לפני ששולחים תוכניות" />
      <ContactCta />
    </>
  )
}


function KnowledgePage() {
  const plans = getArticle(guideSlugs.plans)
  const jobs = [
    { project: projectCases[1], text: 'בבית עם הפרופיל הבלגי אפשר לראות איך ויטרינה לחצר וחלון פינתי עובדים באותו חלל.' },
    { project: projectCases[0], text: 'בפתח תקווה רואים איך צלונים משתלבים בחלונות ואפשר לכוון אותם מהטלפון.' },
    { project: projectCases[2], text: 'בהרצליה רואים איך נראה ארגז תריס חיצוני מעל ויטרינה בבית בשיפוץ.' },
  ]
  return (
    <>
      <section className="editorial-intro knowledge-journey-intro">
        <a className="text-link" href={href(routes.knowledge)} aria-current="page">מרכז ידע</a>
        <h1>בונים בית? כך בוחרים אלומיניום</h1>
        <p>לא צריך לדעת מספרי סדרות כדי להתחיל. רציתם חלון למטבח, ויטרינה לחצר או דלת כניסה? בוחרים לפי השימוש, משווים אפשרויות ורואים מה קבלן האלומיניום צריך לבדוק לפני ההצעה.</p>
        <nav className="knowledge-shortcuts" aria-label="שלבים בבחירת אלומיניום">
          {knowledgeStages.map((stage) => <a key={stage.id} href={`#guide-${stage.id}`}>{stage.title}</a>)}
        </nav>
        <a className="text-link knowledge-plan-link" href={href(articleRoute(plans))}>כבר יש לכם תוכנית או כתב כמויות? התחילו כאן <ArrowLeft aria-hidden="true" /></a>
      </section>
      <section className="section knowledge-journey" aria-label="מדריכים לפי שלב">
        {knowledgeStages.map((stage, index) => (
          <section className="knowledge-stage" key={stage.id} id={`guide-${stage.id}`}>
            <div>
              <span className="knowledge-stage-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h2>{stage.title}</h2><p>{stage.text}</p>
            </div>
            <ul className="knowledge-stage-links">
              {stage.links.map(getArticle).filter(Boolean).map((guide) => (
                <li key={guide.slug}><a href={href(articleRoute(guide))}><span><strong>{guide.title}</strong><small>{guide.description}</small></span><ChevronLeft aria-hidden="true" /></a></li>
              ))}
            </ul>
          </section>
        ))}
      </section>
      <section className="section knowledge-cases">
        <h2>איך זה נראה בעבודות שלנו</h2>
        <div>
          {jobs.map(({ project, text }) => <a key={project.id} href={caseHref(project)}>
            <ProjectPhoto item={project.photos[0]} sizes="(max-width: 760px) calc(100vw - 2rem), 30vw" />
            <strong>{project.title}</strong><p>{text}</p>
          </a>)}
        </div>
      </section>
      <section className="section decision-section knowledge-assurance">
        <h2>מה אנחנו בודקים בשבילכם?</h2>
        <p>אתם בוחרים איך הפתח צריך לשמש אתכם. אנחנו בודקים מול התוכנית ובשטח אילו מערכות מתאימות למידות, לזכוכית ולפרזול, כמה מקום נשאר למעבר, ומה נדרש מהקבלן או מהחשמלאי. בהצעה תראו מה כלול לפי פתחים ומה החלופה אם משהו לא מתאים.</p>
        <a className="text-link" href={href(routes.process)}>איך מתקדמים מהתוכנית להתקנה <ArrowLeft aria-hidden="true" /></a>
        <details><summary>כבר בשלב התיאום ובדיקת המידות?</summary><ul>
          {[guideSlugs.trades, guideSlugs.production].map(getArticle).map((guide) => <li key={guide.slug}><a href={href(articleRoute(guide))}>{guide.title}</a></li>)}
        </ul></details>
      </section>
      <ContactCta />
    </>
  )
}

const nextGuideLabels = {
  [guideSlugs.series]: 'השוואת סדרות קליל',
  [guideSlugs.depth]: 'מה בודקים בעומק הפתח',
  [guideSlugs.shutters]: 'בחירת תריס ומנוע',
  [guideSlugs.glass]: 'בחירת זכוכית לחלונות',
  [guideSlugs.finish]: 'בחירת גוון וגימור',
  [guideSlugs.plans]: 'בדיקת תוכניות לפני הצעת מחיר',
  [guideSlugs.quote]: 'איך משווים הצעות מחיר',
  [guideSlugs.production]: 'בדיקות לפני הייצור',
}

function KnowledgeNext({ article }) {
  const next = getArticle(nextGuide[article.slug])
  if (!next && article.slug !== guideSlugs.production) return null
  return (
    <nav className="section knowledge-next knowledge-next-single" aria-label="השלב הבא במדריך">
      <a href={next ? href(articleRoute(next)) : href(routes.process)}>
        <span><small>להמשך הקריאה</small>{next ? nextGuideLabels[next.slug] || next.title : 'איך מתקדמים לביצוע'}</span>
        <ArrowLeft aria-hidden="true" />
      </a>
    </nav>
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
  const sources = article.sources?.filter(({href: source}) => !/(^|\.)klil\.co\.il$/i.test(new URL(source).hostname))
  if (article.seriesGroups?.length) return <SeriesGuide article={article} />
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
        {article.slug === guideSlugs.finish && <FinishPalette />}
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
      {sources?.length ? (
        <section className="section related-content article-sources">
          <h2>קישורים למפרטי היצרן</h2>
          <ul>{sources.map((source) => <li key={source.href}><a href={source.href}>{source.label}<ArrowLeft aria-hidden="true" /></a></li>)}</ul>
        </section>
      ) : null}
      <KnowledgeNext article={article} />
      <ArticleCta />
    </>
  )
}

function SeriesGuide({ article }) {
  return (
    <>
      <article className="section series-guide series-spec-guide">
        <header className="series-intro">
          <a className="text-link" href={href(routes.knowledge)}>מרכז ידע</a>
          <h1>{article.title}</h1>
          <p>{article.description}</p>
          <nav className="series-index" aria-label="מעבר לפי סוג פתח">
            {article.seriesGroups.map((group) => <a key={group.id} href={`#series-${group.id}`}>{group.title}<ChevronLeft aria-hidden="true" /></a>)}
          </nav>
          <nav className="inline-links" aria-label="השוואות נפוצות">
            <a href="#compare-9000-9200"><bdi dir="ltr">9000</bdi> מול <bdi dir="ltr">9200</bdi></a>
            <a href="#compare-1700-7000"><bdi dir="ltr">1700</bdi> מול <bdi dir="ltr">7000</bdi></a>
            <a href="#compare-belgian">מערכות בסגנון כפרי בלגי</a>
            <a href={quoteHref}>להצעת מחיר או לפגישת ייעוץ <ArrowLeft aria-hidden="true" /></a>
          </nav>
        </header>
        {article.seriesGroups.map((group) => (
          <section className="series-group" key={group.id} id={`series-${group.id}`}>
            <div className="series-group-heading"><h2>{group.title}</h2><p>{group.intro}</p></div>
            <div className="series-spec-records">
              {article.sections.filter((entry) => entry.group === group.id).map((item) => (
                <SeriesSpecCard key={item.series} item={item} />
              ))}
            </div>
          </section>
        ))}
        <section className="series-note" id="compare-9000-9200">
          <h2>קליל 9000 או 9200 לוויטרינה בסלון?</h2>
          <p>קליל 9000 מיועדת למפתחים בינוניים וגדולים. בפתח גדול וחשוף לרוח או כשמתכננים צלון בתוך הזכוכית, כדאי לבדוק גם את 9200. כדי להבין מה מקבלים בתוספת המחיר, בקשו שתי הצעות לאותה חלוקת כנפיים ולאותו הרכב זכוכית. אם אחת המערכות אינה מתאימה, בקשו לציין איזו דרישה חייבה את השינוי.</p>
          <p>השוו גם את <a className="text-link" href={href(articleRoute(getArticle('עומק-פתח-מסילות-רשת-ותריס')))}>העומק הדרוש למסילות, לרשת ולתריס</a>.</p>
        </section>
        <section className="series-note" id="compare-1700-7000">
          <h2>קליל 1700 או 7000 לחלון בחדר?</h2>
          <p>שתיהן מערכות הזזה. סדרה 1700 מציעה מראה בלגי, ואילו סדרה 7000 מציעה קווים ישרים. נניח שבתוכנית נדרשת יחידת זכוכית בידודית בעובי 18 מ״מ. בנתונים הטכניים שלמעלה העובי הזה מופיע בטווח של 7000, ואילו בסדרה 1700 מוצגת יחידה של 14 מ״מ. במקרה כזה בדקו את הדגם עם הספק לפני שינוי במפרט הזכוכית.</p>
        </section>
        <section className="series-note" id="compare-belgian">
          <h2>איך שומרים על מראה בלגי במטבח וביציאה לחצר?</h2>
          <p>בחלון ציר אפשר לבחון את 4300, בחלון הזזה מעל השיש את 1700 ובוויטרינת הזזה את 7300. בקשו חזית אחת של כל הפתחים הסמוכים. סמנו עליה את גובה הקווים האופקיים ביחס לריצוף, כדי לראות אם החלוקות ממשיכות זו את זו גם כשאדן החלון גבוה מסף הדלת.</p>
        </section>
        <section className="series-note"><h2>ממשיכים לפי סוג הפתח</h2><nav className="inline-links" aria-label="מוצרים לפי סוג פתח"><a href={href(routes.systems+'/חלונות')}>חלונות</a><a href={href(routes.systems+'/ויטרינות-הזזה')}>ויטרינות הזזה</a><a href={href(routes.systems+'/דלתות')}>דלתות</a></nav><h2>חלונות ודלתות לפי סגנון</h2><FamilyMenu compact /><a className="text-link" href={href(routes.knowledge+'/גימור-וצבע-לאלומיניום')}>מדריך לבחירת גוון וגימור</a></section>
        <section className="series-note">
          <h2>מה לבקש בהצעת המחיר לכל פתח?</h2>
          <p>מבקשים מידת פתח גמורה, חלוקת כנפיים והרכב זכוכית. מוסיפים לשרטוט רשת, תריס או קבועים לפי הצורך. לפני הזמנה מאשרים את היצרן, הדגם והתצורה לפי הפתח בפועל.</p>
        </section>
      </article>
      <KnowledgeNext article={article} />
      <ArticleCta />
    </>
  )
}

function SeriesSpecCard({ item }) {
  const spec = familySeries[item.series]
  return (
    <section className="series-record series-spec-record" id={`klil-${item.series}`}>
      <h3><SeriesStyleLabel n={Number(item.series)} />קליל <bdi dir="ltr">{item.series}</bdi></h3>
      <p>{spec.copy}</p>
      <div className="series-spec-layout">
        <figure className="series-render-preview">
          <Opening n={Number(item.series)} tall={item.group === 'door'} />
        </figure>
        <div className="series-spec-data">
          <details className="af-details series-technical-details"><summary>נתונים טכניים</summary><ProductTechnicalRows n={Number(item.series)} /></details>
        </div>
      </div>
    </section>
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

const commonRalColors = [
  ['9016', 'לבן', '#f1f0e9'],
  ['9001', 'שמנת', '#e9e0d2'],
  ['7035', 'אפור בהיר', '#c8cbc7'],
  ['7016', 'אפור אנתרציט', '#383e42'],
  ['9005', 'שחור', '#111212'],
  ['6021', 'ירוק מרווה', '#8b9977'],
]

function FinishPalette() {
  return (
    <section className="finish-palette" aria-labelledby="finish-palette-heading">
      <h2 id="finish-palette-heading">גוונים נפוצים לאלומיניום</h2>
      <p>אלה רק דוגמאות. אפשר לבחור כל גוון ממניפת <bdi dir="ltr">RAL Classic</bdi>.</p>
      <ul className="finish-swatches">
        {commonRalColors.map(([code, name, color]) => (
          <li key={code}>
            <span className="finish-swatch" style={{ backgroundColor: color }} aria-hidden="true" />
            <span className="finish-swatch-name">{name}</span>
            <bdi dir="ltr">RAL {code}</bdi>
          </li>
        ))}
      </ul>
      <p className="finish-swatch-note">הגוונים על המסך משוערים. לפני הזמנה מאשרים דוגמה צבועה בגוון ובגימור שנבחרו.</p>
    </section>
  )
}

function ArticleCta() {
  return (
    <section className="article-cta">
      <div>
        <h2>{sharedCta.title}</h2>
        <p>{sharedCta.text}</p>
      </div>
      <QuoteActions />
    </section>
  )
}



function ContactPage() {
  return (
    <section className="contact-direct section" id="quote-or-consultation">
      <div>
        <h1>{sharedCta.title}</h1>
        <p>{sharedCta.text}</p>
        <QuoteActions utilities />
        <p className="contact-direct-note">וואטסאפ ייפתח עם הודעה מוכנה. ההודעה תישלח רק אחרי שתלחצו על שליחה.</p>
      </div>
      <aside>
        <h2>פרטי קשר</h2>
        <ul>
          <li><MapPin aria-hidden="true" /><span>{siteInfo.location}</span></li>
          <li><span>{siteInfo.hours}</span></li>
        </ul>
      </aside>
    </section>
  )
}

function ContractorQuoteLink() {
  return <WhatsAppLink wide message={whatsappMessages.b2b} intent="quote_with_plans" label="שלחו מפרט או כתב כמויות" />
}

function ContractorCta() {
  return <section className="contact-cta">
    <div>
      <h2>הצעת מחיר לפרויקט</h2>
      <p>שלחו את החומר הקיים וציינו אם נדרשים ייצור ואספקה בלבד או גם התקנה.</p>
    </div>
    <div className="ed-contact-actions" aria-label="פנייה לפרויקט">
      <ContractorQuoteLink />
      <ContactUtilityLinks />
    </div>
  </section>
}

function ContactCta({ quoteFlow = false } = {}) {
  return (
    <section className="contact-cta" id={quoteFlow ? 'series-quote' : undefined}>
      <div>
        <h2>{sharedCta.title || homeContent.contactCtaTitle}</h2>
        <p>{quoteFlow ? 'יש לכם תוכנית או מפרט? אפשר לצרף אותם בוואטסאפ. אם אתם עדיין בשלב הבחירה, אפשר לתאם פגישת ייעוץ ותכנון.' : sharedCta.text || homeContent.contactCtaText}</p>
      </div>
      {quoteFlow ? <QuoteActions utilities /> : <CtaActions />}
    </section>
  )
}

function QuoteActions({ utilities = false }) {
  return (
    <div className="ed-contact-actions quote-actions" aria-label="הצעת מחיר או פגישת ייעוץ">
      <WhatsAppLink wide message={whatsappMessages.quote} intent="quote_with_plans" label="שלחו מפרט לקבלת הצעה" />
      <a href={whatsappHref(whatsappMessages.consultation)} className="ed-contact-utility quote-consult"
        onClick={event => { if (event.nativeEvent.isTrusted) recordWhatsAppClick('planning_consultation') }}>
        תאמו פגישת ייעוץ <ArrowLeft aria-hidden="true" />
      </a>
      {utilities && <ContactUtilityLinks />}
    </div>
  )
}

function ContactUtilityLinks({ compact = false }) {
  return <>
    <a href={`tel:${siteInfo.phone}`} className="ed-contact-utility"><Phone aria-hidden="true" />{compact ? 'טלפון' : 'התקשרו אלינו'}</a>
    <a href={`mailto:${siteInfo.email}`} className="ed-contact-utility"><Mail aria-hidden="true" />{compact ? 'מייל' : 'שליחת מייל'}</a>
  </>
}

function CtaActions({ showWhatsApp = true, compact = false }) {
  return (
    <div className="ed-contact-actions" aria-label="דרכי התקשרות">
      {showWhatsApp ? <WhatsAppLink wide outline={compact} label={compact ? 'וואטסאפ' : undefined} /> : null}
      <ContactUtilityLinks compact={compact} />
    </div>
  )
}

function Footer({ contactInPage }) {
  return (
    <footer className="ed-foot ed-foot-slated">
      <div className={`ed-foot-inner${contactInPage ? ' ed-foot-inner-compact' : ''}`}>
        <div className="ed-foot-brand">
          <Brand light />
          <p>{siteInfo.location}</p>
        </div>
        {contactInPage ? null : (
          <div className="ed-foot-contact">
            <CtaActions compact />
          </div>
        )}
        <details className="ed-foot-navigation">
          <summary>קישורים באתר <ChevronLeft aria-hidden="true" /></summary>
          <nav aria-label="קישורי תחתית">{footerNavItems.filter((item) => item.route !== routes.home).map((item) => (
            <a key={item.route} href={href(item.route)}>{item.label}</a>
          ))}</nav>
        </details>
      </div>
      <div className="ed-foot-bottom">
        <a href={href(routes.accessibility)}>הצהרת נגישות</a>
        <small>{siteInfo.copyright}</small>
      </div>
    </footer>
  )
}

function sortByOrder(items = []) {
  return [...items].sort((a, b) => Number(a.order || 0) - Number(b.order || 0))
}



export default App
