import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import {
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
  MessageCircle,
  Phone,
  X,
} from 'lucide-react'
import { articles, articleRoute, getArticle } from './content/articles'
import { courtyardHomeProject, galleryItems, herzliyaRenovationProject, petahTikvaProject } from './content/gallery'
import { homeAbout, homeContent, pages, sharedCta } from './content/pages'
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

const { processIntro, processSteps, solutions, solutionsIntro, trustItems } = catalog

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

  const hasDirectContact = route === routes.home || route === routes.contact

  return (
    <div className="site-shell">
      {page.isEditor ? null : <Header route={route} />}
      <main>{page.node}</main>
      {page.isEditor || hasDirectContact ? null : <MobileActions />}
      {page.isEditor ? null : <Footer hideContactActions={hasDirectContact} />}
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

  return { meta: pages[routes.home], node: <HomePage /> }
}

function Header({ route, immersive = false }) {
  const [open, setOpen] = useState(false)
  const isActive = (itemRoute) =>
    itemRoute === routes.home ? route === routes.home : route.startsWith(itemRoute)

  return (
    <header className={`site-header${immersive ? ' immersive-header' : ''}`}>
      <a className="brand" href={href(routes.home)} aria-label="אשבל מערכות אלומיניום - ראשי" onClick={() => setOpen(false)}>
        <img src={asset(siteInfo.logo)} alt={siteInfo.logoAlt} />
        <strong>
          <span className="brand-full">{siteInfo.name}</span>
          <span className="brand-short">{siteInfo.shortName}</span>
        </strong>
      </a>

      <nav className="desktop-nav" aria-label="ניווט ראשי">
        {navItems.map((item) => (
          <a key={item.route} href={href(item.route)} aria-current={isActive(item.route) ? 'page' : undefined}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header-actions" aria-label="פעולות יצירת קשר">
        <a className="action-link whatsapp-action" href={whatsappHref()} aria-label="שליחה בוואטסאפ" title="שליחה בוואטסאפ">
          <MessageCircle aria-hidden="true" />
          <span className="visually-hidden">{sharedCta.primaryButton}</span>
        </a>
        <a className="action-link phone-action" href={`tel:${siteInfo.phone}`} aria-label="התקשרות" title="התקשרות">
          <Phone aria-hidden="true" />
        </a>
        <a className="action-link mail-action" href={`mailto:${siteInfo.email}`} aria-label="שליחת מייל" title="שליחת מייל">
          <Mail aria-hidden="true" />
        </a>
      </div>

      <button
        className="mobile-menu-button"
        type="button"
        aria-label={open ? 'סגירת תפריט' : 'פתיחת תפריט'}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      {open ? (
        <nav className="mobile-nav" aria-label="תפריט מובייל">
          {navItems.map((item) => (
            <a key={item.route} href={href(item.route)} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <div className="mobile-contact-row">
            <a href={whatsappHref()} onClick={() => setOpen(false)}>{sharedCta.primaryButton}</a>
            <a href={`tel:${siteInfo.phone}`} onClick={() => setOpen(false)}>טלפון</a>
            <a href={`mailto:${siteInfo.email}`} onClick={() => setOpen(false)}>מייל</a>
          </div>
        </nav>
      ) : null}
    </header>
  )
}


const projectCases = [
  { ...petahTikvaProject, id: 'petah-tikva' },
  { ...courtyardHomeProject, id: 'belgian-home' },
  { ...herzliyaRenovationProject, id: 'herzliya' },
]

function HomePage() {
  return (
    <>
      <Hero page={pages[routes.home]} />
      <div className="mobile-home-content">
        <section className="mh-section mh-work">
          <h2>עבודות לדוגמה</h2>
          <div className="mh-projects">
            {projectCases.map((project) => (
              <a href={`${href(routes.projects)}#${project.id}`} key={project.id}>
                <ProjectPhoto item={project.photos[0]} sizes={project.id === 'petah-tikva' ? 'calc(100vw - 2rem)' : '46vw'} />
                <span>{project.title}</span>
              </a>
            ))}
          </div>
          <a className="text-link" href={href(routes.projects)}>לכל העבודות <ArrowLeft aria-hidden="true" /></a>
        </section>
        <section className="mh-section mh-products">
          <h2>מוצרים ופתרונות</h2>
          <div className="mh-product-links">
            {getProductFinder().map((group) => (
              <a key={group.id} href={`${href(routes.systems)}#${group.id}`}>
                <TopicIcon kind={group.id} /><span>{group.title}</span><ArrowLeft aria-hidden="true" />
              </a>
            ))}
          </div>
          <a className="text-link" href={href(routes.systems)}>לכל המוצרים <ArrowLeft aria-hidden="true" /></a>
        </section>
        <section className="mh-section mh-process">
          <h2>שלבי העבודה</h2>
          <ol>{sortByOrder(processSteps).map((step, index) => (
            <li key={step.title}><TopicIcon kind={['plans', 'checklist', 'measure', 'finish', 'handover'][index]} />{step.title}</li>
          ))}</ol>
          <a className="text-link" href={href(routes.process)}>מה עושים בכל שלב <ArrowLeft aria-hidden="true" /></a>
        </section>
        <section className="mh-section mh-help">
          <h2>{homeAbout.title}</h2>
          <p>{homeAbout.text}</p>
          <a href={href(routes.about)}>{homeAbout.linkLabel}</a>
          <a href={href(articleRoute(articles[0]))}>מה בודקים בתוכנית לפני הצעת מחיר?</a>
        </section>
      </div>
      <div className="desktop-home-content">
        <TrustStrip />
        <SolutionsSection />
        <ProcessSection preview />
        <ProjectsPreview />
        <AboutPreview />
        <KnowledgePreview />
      </div>
      <ContactCta />
    </>
  )
}

function productRoute(solution) {
  return `${routes.systems}/${solution.slug}`
}

function Hero({ page }) {
  const primaryHref = resolveCtaHref(page.hero.primaryCtaTarget || homeContent.heroPrimaryCtaTarget)
  const primaryLabel = page.hero.primaryCtaLabel || sharedCta.shortPrimaryLabel || homeContent.heroPrimaryCtaLabel

  return (
    <section className="hero-section">
      <img className="hero-image" src={asset(page.hero.image)} alt={page.hero.alt} fetchPriority="high" />
      <div className="hero-content">
        <h1>{page.hero.title}</h1>
        <strong>{page.hero.subtitle}</strong>
        <p>{page.hero.text || page.hero.subtitle}</p>
        <div className="hero-actions">
          <a className="button button-primary hero-whatsapp" href={primaryHref}>
            <MessageCircle aria-hidden="true" />{primaryLabel}
          </a>
        </div>
      </div>
    </section>
  )
}

function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="עיקרי עבודה">
      {trustItems.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </section>
  )
}



function SectionTitle({ title, text, align = 'center' }) {
  return (
    <div className={`section-title align-${align}`}>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  )
}

function SolutionsSection({ compact = false }) {
  const visibleSolutions = sortByOrder(solutions).filter((solution) => solution.showOnHome !== false)

  return (
    <section className={`section section-light product-worlds-section${compact ? ' compact-product-worlds-section' : ''}`}>
      <SectionTitle title={solutionsIntro.title} text={solutionsIntro.subtitle} />
      <div className={compact ? 'product-worlds compact-product-worlds' : 'product-worlds'}>
        {visibleSolutions.map((solution) => (
          <ProductWorldCard solution={solution} key={solution.id} />
        ))}
      </div>
    </section>
  )
}

function ProductWorldCard({ solution, eager = false }) {
  const options = sortByOrder(solution.options || []).slice(0, 3)

  return (
    <a className="product-world-card" href={href(productRoute(solution))}>
      <img src={asset(solution.image)} alt={solution.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
      <div className="product-world-content">
        <span>{String(solution.order || '').padStart(2, '0')}</span>
        <h3>{solution.displayTitle || solution.title}</h3>
        <p>{solution.text}</p>
        {options.length ? (
          <ul>
            {options.map((option) => <li key={option.title}>{option.title}</li>)}
          </ul>
        ) : null}
      </div>
    </a>
  )
}

function AboutPreview() {
  return (
    <section className="section about-preview-section">
      <div className="about-preview-layout">
        <ProjectPhoto item={petahTikvaProject.photos[0]} sizes="(max-width: 900px) calc(100vw - 2rem), 360px" />
        <div>
          <SectionTitle title={homeAbout.title} align="start" />
          <p>{homeAbout.text}</p>
          <a className="text-link" href={href(routes.about)}>
            {homeAbout.linkLabel}
            <ArrowLeft aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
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

function ProjectsPreview() {
  return (
    <section className="section section-light">
      <SectionTitle
        title={homeContent.projectsPreviewTitle}
        text={homeContent.projectsPreviewText}
      />
      <ProjectGrid items={homeProjects()} showCaptions={false} />
      <div className="section-action">
        <a className="text-link" href={href(routes.projects)}>
          {homeContent.projectsPreviewLinkLabel}
          <ArrowLeft aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

function KnowledgePreview() {
  return (
    <section className="section section-muted">
      <SectionTitle
        title={homeContent.fieldNotesPreviewTitle}
        text={homeContent.fieldNotesPreviewText}
      />
      <ArticleGrid articlesToShow={homeArticles()} />
      <div className="section-action">
        <a className="text-link" href={href(routes.knowledge)}>
          {homeContent.fieldNotesPreviewLinkLabel}
          <ArrowLeft aria-hidden="true" />
        </a>
      </div>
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
  const options = sortByOrder(solution.options || [])
  const relatedArticles = articles.filter((article) => article.productSlugs?.includes(solution.slug)).slice(0, 3)
  const dedupedGallery = sortByOrder(solution.gallery || []).filter((item, index, all) =>
    item.image !== solution.image && all.findIndex((entry) => entry.image === item.image) === index,
  )
  return (
    <>
      <section className={`editorial-intro product-intro${solution.showHeroImage === false ? " product-intro-text" : ""}`}>
        <div>
          <a className="text-link" href={href(routes.systems)}>כל המוצרים <ArrowLeft aria-hidden="true" /></a>
          <h1>{solution.title}</h1>
          <p>{solution.text}</p>
          <a className="button button-primary" href={whatsappHref(solution.id === 'factory' ? whatsappMessages.b2b : whatsappMessages.plans)}>{sharedCta.shortPrimaryLabel}</a>
        </div>
        {solution.image && solution.showHeroImage !== false ? <figure><img src={asset(solution.image)} alt={solution.alt} />{solution.imageCaption ? <figcaption>{solution.imageCaption}</figcaption> : null}</figure> : null}
      </section>
      <section className="section decision-section">
        <h2>{solution.id === 'factory' ? 'מה אפשר להזמין?' : 'מה מתאים לפתח שלכם?'}</h2>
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
          <h1>על אשבל מערכות אלומיניום</h1>
          <p>אשבל מבצעת עבודות אלומיניום לבתים פרטיים ולבנייני מגורים. אנחנו עובדים עם בעלי בתים, קבלנים ויזמים, מבדיקת התוכניות והמפרט ועד להתקנה ולמסירה.</p>
          <p>אנחנו מתאמים את העבודה עם אנשי המקצוע באתר: מה צריך להכין, מה מודדים בשטח ומה מאשרים לפני שמתחילים לייצר.</p>
        </div>
        <figure>
          <ProjectPhoto item={aboutInstallation} sizes="(max-width: 760px) calc(100vw - 2rem), 44vw" />
          <figcaption>התקנת ויטרינות בבית בשיפוץ בהרצליה</figcaption>
        </figure>
      </section>
      <section className="section decision-section">
        <h2>מה אנחנו עושים לאורך הפרויקט</h2>
        <div className="decision-list">
          <article><h3>בודקים מה צריך בכל פתח</h3><p>עוברים על הפתחים, כיווני הפתיחה, הזיגוג וההצללה לפני שסוגרים מפרט.</p></article>
          <article><h3>מתאמים את המידות וההכנות</h3><p>בודקים מה צריך לסגור מול השלד, הטיח, הריצוף והחשמל לפני הייצור.</p></article>
          <article><h3>מתאמים את הייצור ומבצעים את ההתקנה</h3><p>הייצור מתבצע לפי המידות והמפרט שאושרו. בהתקנה בודקים את הפתיחה, הסגירה והגמר לפני המסירה.</p></article>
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

function ArticleGrid({ articlesToShow }) {
  return (
    <div className="article-grid">
      {articlesToShow.map((article) => (
        <article className="article-card" key={article.slug}>
          <a href={href(articleRoute(article))}>
            <img src={asset(article.image)} alt={article.alt} loading="lazy" />
            <h2>{article.title}</h2>
            <p>{article.description}</p>
            <small>קרא עוד</small>
          </a>
        </article>
      ))}
    </div>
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
        <a className="button button-primary whatsapp-button" href={whatsappHref()}><MessageCircle aria-hidden="true" />{sharedCta.primaryButton}</a>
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
      <a className="button button-primary whatsapp-button" href={whatsappHref()}>
        {sharedCta.primaryButton}
      </a>
      <a className="button button-outline" href={`tel:${siteInfo.phone}`}>
        {sharedCta.phoneButton}
      </a>
      <a className="button button-outline" href={`mailto:${siteInfo.email}`}>
        {sharedCta.emailButton}
      </a>
    </div>
  )
}

function Footer({ compact = false, hideContactActions = false }) {
  if (compact) {
    return (
      <footer className="site-footer product-footer">
        <a className="product-footer-link" href={href(routes.contact)}>
          <ArrowLeft aria-hidden="true" />
          {pages[routes.contact].title}
        </a>
        <div className="product-footer-contact" aria-label="פרטי קשר">
          <a href={`tel:${siteInfo.phone}`}>{siteInfo.phoneDisplay}</a>
          <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
          <a className="product-footer-whatsapp" href={whatsappHref()}>
            <MessageCircle aria-hidden="true" />
            {sharedCta.primaryButton}
          </a>
        </div>
        <a className="product-footer-brand" href={href(routes.home)} aria-label={`${siteInfo.name} - ראשי`}>
          <strong>{siteInfo.name}</strong>
          <img src={asset(siteInfo.logo)} alt={siteInfo.logoAlt} />
        </a>
      </footer>
    )
  }

  return (
    <footer className="site-footer">
        <div>
          <strong>{siteInfo.name}</strong>
          <p>{siteInfo.location} | {siteInfo.hours}</p>
        </div>
      <nav aria-label="קישורי תחתית">
        {footerNavItems.map((item) => (
          <a key={item.route} href={href(item.route)}>{item.label}</a>
        ))}
      </nav>
      {hideContactActions ? null : (
        <div className="footer-contact">
          <a href={`tel:${siteInfo.phone}`}>{siteInfo.phoneDisplay}</a>
          <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
          <a href={whatsappHref(whatsappMessages.details)}>{sharedCta.primaryButton}</a>
        </div>
      )}
      <small>{siteInfo.copyright}</small>
    </footer>
  )
}

function MobileActions() {
  return (
    <div className="mobile-actions" aria-label="פעולות מהירות">
      <a className="whatsapp-mobile-action" href={whatsappHref()}>
        <MessageCircle aria-hidden="true" />
        {sharedCta.primaryButton}
      </a>
      <a href={`tel:${siteInfo.phone}`}>
        <Phone aria-hidden="true" />
        התקשרות
      </a>
    </div>
  )
}

function sortByOrder(items = []) {
  return [...items].sort((a, b) => Number(a.order || 0) - Number(b.order || 0))
}



function homeProjects() {
  const usedImages = new Set([
    pages[routes.home].hero.image,
    ...Object.values(homeProcessImages).map((photo) => photo.image),
  ])

  return sortByOrder(galleryItems)
    .filter((item) => item.showOnHome !== false && !usedImages.has(item.image))
    .slice(0, 3)
}

function homeArticles() {
  return sortByOrder(articles).filter((article) => article.featured !== false).slice(0, 3)
}

function resolveCtaHref(target) {
  if (!target || target === 'whatsapp') return whatsappHref()
  if (target === 'phone') return `tel:${siteInfo.phone}`
  if (target === 'email') return `mailto:${siteInfo.email}`
  if (target.startsWith('http') || target.startsWith('mailto:') || target.startsWith('tel:')) return target
  return href(target)
}

export default App
