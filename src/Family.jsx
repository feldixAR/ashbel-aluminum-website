import { ProjectCarousel } from './ProjectCarousel'
import Opening from './Opening'
import { families, stylePhotos } from './content/families'
import { combinedModern } from './content/solutions'
import { href, routes } from './content/siteInfo'
import { familySeries } from './content/familySeries'
import { productFamilies, seriesStyle } from './content/productFamilies'
import { seriesRenders } from './content/seriesRenders'
import './Family.css'

const finish = href(routes.knowledge + '/גימור-וצבע-לאלומיניום')
const productURL = (slug) => href(routes.systems + '/' + slug)

const styleCardCopy = {
  modern: 'מסגרות בקווים ישרים',
  'combined-modern': 'באוהאוס ומינימליסטי',
  belgian: 'חלוקות שמזכירות חלונות ברזל',
  bauhaus: 'קווים גאומטריים ומסגרות צרות',
  fine: 'יותר זכוכית, פחות מסגרת',
}
const styleCardSeries = {modern: 7000, belgian: 7300, bauhaus: 5600, fine: 9400, 'combined-modern': 9400}

function StyleCardVisual({ family }) {
  const photo = stylePhotos[family.id]
  if (!photo) return <span className="catalog-style-illustration"><Opening n={styleCardSeries[family.id]} decorative frontOnly /></span>
  return <span className="catalog-style-illustration catalog-style-photo">
    <img src={'/'+photo.image}
      srcSet={photo.medium ? `/${photo.medium} 640w, /${photo.image} ${photo.width}w` : undefined}
      sizes={photo.medium ? '(max-width: 600px) 89vw, (max-width: 820px) 45vw, min(29vw, 400px)' : undefined}
      width={photo.width} height={photo.height} style={{ objectPosition: photo.position }} alt="" loading="lazy" decoding="async" />
  </span>
}

export function FamilyMenu({ current, compact = false, combined = false }) {
  const entries = combined ? [...families.filter(f => !['bauhaus','fine'].includes(f.id)), {...combinedModern, title: combinedModern.displayTitle}] : families
  return <nav className={compact ? 'af-menu af-compact' : 'catalog-style-grid'+(combined ? ' catalog-style-combined' : '')} aria-label="בחירה לפי סגנון">
    {entries.filter(f => f.id !== current).map(f => compact
      ? <a key={f.id} href={productURL(f.slug)}><span>{f.title}</span><span aria-hidden="true">←</span></a>
      : <a className="catalog-style-card" key={f.id} href={productURL(f.slug)} aria-label={`לסגנון ${f.title}`}>
        <StyleCardVisual family={f} />
        <span className="catalog-style-body"><strong>{f.title}</strong><span className="catalog-style-desc">{styleCardCopy[f.id]}</span><span className="catalog-style-cta">לסגנון <span aria-hidden="true">←</span></span></span>
      </a>)}
  </nav>
}

const views = {
  windows: {
    4500: ['חלונות ציר וקיפ', 'חדרי שינה ומטבחים'],
    4300: ['חלונות ציר בלגיים', 'חלונות בחזית בסגנון בלגי'],
    5600: ['חלונות ציר', 'חלונות גבוהים'],
    5800: ['חלונות ציר עם נתק תרמי', 'פתחים שבהם הבידוד התרמי חשוב'],
    7000: ['חלונות הזזה', 'מטבחים, חדרי שינה וחדרי עבודה'],
    9000: ['חלונות הזזה', 'חלונות גדולים בחדרי מגורים'],
    7300: ['חלונות הזזה בלגיים', 'חלונות עם חלוקה בלגית'],
    7600: ['חלונות הזזה', 'חלונות גבוהים בקו צר'],
    7800: ['חלונות הזזה עם נתק תרמי', 'חדרים שבהם נדרש בידוד תרמי מוגבר'],
    9400: ['חלונות הזזה מינימליסטיים', 'חלונות רחבים בחללי מגורים'],
  },
  vitrines: {
    7000: ['ויטרינות הזזה', 'יציאה למרפסת במפתח בינוני'],
    9000: ['ויטרינות הזזה', 'יציאה מהסלון למרפסת או לגינה'],
    7300: ['ויטרינות הזזה בלגיות', 'פתחי יציאה במראה בלגי'],
    7600: ['ויטרינות הזזה', 'ויטרינות לסלון ולמרפסת'],
    7800: ['ויטרינות הזזה עם נתק תרמי', 'פתחי יציאה שבהם הבידוד התרמי חשוב'],
    9400: ['ויטרינות הזזה מינימליסטיות', 'ויטרינות ויציאות רחבות למרפסת ולגינה'],
  },
  doors: {
    4500: ['דלתות ציר מזוגגות', 'יציאה מהבית לחצר או למרפסת'],
    4300: ['דלתות ציר בלגיות', 'דלתות יציאה לצד פתחים בסגנון בלגי'],
    5600: ['דלתות ציר מזוגגות', 'דלתות גינה מזוגגות'],
    5800: ['דלתות ציר עם נתק תרמי', 'דלתות יציאה שבהן הבידוד התרמי חשוב'],
  },
}

const scopedDetails = {
  windows: {
    4500: ['קיימים צירים נסתרים ואפשרויות נעילה לפי דגם החלון.'],
    5600: ['משקל כנף חלון: עד 130 ק״ג בתצורות המתאימות לכך.'],
    5800: ['להשוואת בידוד בין פתרונות נדרש נתון לחלון השלם, לרבות הזיגוג.'],
    9000: ['קיימות תצורות עם נתיבי הזזה וחלקים קבועים; את מידות הכנף קובעים לפי התצורה.'],
    9400: ['קיימות תצורות לחלונות הזזה עם רשת וחלקים קבועים. מידות דלת אינן חלות על חלון.'],
  },
  vitrines: {
    7000: ['טווחי הזיגוג מוצגים לכנף הזזה רגילה. שילוב רשת ותריס תלוי בחלוקת המסילות.'],
    9000: ['אפשר לשלב כנפיים וחלקים קבועים בהתאם לתצורה.'],
    7300: ['אפשר לשלב חלקים קבועים ונעילה רב נקודתית בהתאם לתצורה.'],
  },
  doors: {
    5600: ['משקל כנף דלת: עד 140 ק״ג בתצורות המתאימות לכך.'],
    5800: ['עובי הזכוכית המוצג אינו נתון הבידוד של הדלת השלמה.'],
  },
}

function cardspec(n, kind) {
  const spec = familySeries[n]
  if (!kind) return spec
  const [title, uses] = views[kind]?.[n] || [spec.title,spec.uses]
  const sizes = spec.sizes.filter(([label]) => kind === 'windows' ? !/(דלת|ויטרינה)/.test(label) : !label.includes('חלון'))
  let glass = spec.glass
  if (n === 4300 || n === 4500) glass = glass.filter(([label]) => kind === 'windows' ? label.startsWith('חלון:') : !label.startsWith('חלון:'))
  if (n === 7300 && kind === 'vitrines') glass = glass.filter(([label]) => !label.includes('לניקוי'))
  if (kind === 'windows' && n === 9400) glass = glass.filter(([label]) => !label.includes('צלון'))
  return {...spec, title, uses, sizes, glass, opening: kind === 'doors' ? 'ציר' : spec.opening, details: scopedDetails[kind]?.[n] || spec.details}
}

function TechValue({value}) {
  return value.split(/(\d[\d–, ]*\d|\d)/g).map((part,i)=>i%2 ? <bdi className="af-number" dir="ltr" key={i}>{part}</bdi> : part)
}

function DimensionPairs({ size }) {
  return size.split(' או ').map((pair,i)=><span key={pair}>{i > 0 && ' או '}<span className="af-number"><bdi dir="ltr">{pair}</bdi> ס״מ</span></span>)
}

export function SeriesStyleLabel({ n }) {
  return <span className="af-series-style">{seriesStyle[n] === 'נתק תרמי' ? 'מערכת עם נתק תרמי' : `סגנון ${seriesStyle[n] === 'מודרני קלאסי' ? 'קלאסי' : seriesStyle[n]}`}</span>
}

// Illustrative wall openings in cm, independent of the manufacturer's leaf limits.
const openings = {
  windows: {
    4500:[90,110], 4300:[75,110], 5600:[110,140], 5400:[100,180], 5800:[100,150],
    7000:[160,120], 1700:[150,110], 1600:[180,120], 1400:[160,130], 9000:[220,150],
    7300:[160,120], 7600:[220,160], 7800:[200,130], 9400:[300,150],
  },
  vitrines: {
    7000:[200,210], 9000:[240,220], 7300:[240,220], 7600:[260,260], 9200:[420,250],
    7400:[280,260], 9400:[450,260], 2600:[600,260], 7800:[240,240],
  },
  doors: {4500:[95,220], 4300:[85,205], 5600:[90,230], 5800:[90,220]},
}

function exampleKind(n) {
  return n === 7000 ? 'windows' : openings.vitrines[n] ? 'vitrines' : 'windows'
}

export function OpeningExample({ n, kind = exampleKind(n) }) {
  const [width, height] = openings[kind][n]
  const label = {windows:'חלון', vitrines:'ויטרינה', doors:'דלת'}[kind]
  return <div className="af-opening-size">
    <strong>מפתח לדוגמה · {label}</strong>
    <div><span>רוחב כ־<bdi dir="ltr">{width}</bdi> ס״מ</span><span>גובה כ־<bdi dir="ltr">{height}</bdi> ס״מ</span></div>
  </div>
}

export function ProductTechnicalRows({ n, kind }) {
  const spec = cardspec(n, kind)
  const plain = (text) => text
    .replaceAll('צלון כלוא', 'צלון פנימי')
    .replaceAll('תצורת הכנף', 'דגם הכנף')
    .replaceAll('תצורת המערכת', 'מבנה המפתח')
    .replaceAll('בתצורות המתאימות', 'בדגמים המתאימים')
    .replaceAll('בתצורות מתאימות', 'בדגמים מתאימים')
    .replaceAll('בתצורה מתאימה', 'בדגם מתאים')
    .replaceAll('לפי רכיב ותצורה', 'לפי הרכיב והדגם')
    .replaceAll('לפי התצורה', 'לפי דגם המערכת')
    .replaceAll('לפי תצורה', 'לפי הדגם')
  return <div className="af-tech-rows">
    <dl>
      <div><dt>פתיחה</dt><dd>{plain(spec.opening)}</dd></div>
      <div><dt>{spec.sizes.length ? 'מידות כנף מרביות (רוחב × גובה)' : 'מידות כנף'}</dt><dd>
        {spec.sizes.length
          ? spec.sizes.map(([use,size]) => <span key={use}>{use}: <DimensionPairs size={size} /></span>)
          : n === 1700 || n === 9000
            ? <>רוחב עד {n === 1700 ? 120 : 160} ס״מ. הגובה תלוי בדגם ובמשקל הזכוכית.</>
            : 'נקבעות לפי סוג הכנף ומשקל הזכוכית'}
      </dd></div>
      <div><dt>זיגוג</dt><dd>
        {spec.glass.map(([label,value]) => <span key={label}>{plain(label)}: <TechValue value={plain(value)} /></span>)}
      </dd></div>
      {spec.details.length > 0 && <div><dt>דגשים</dt><dd>
        {spec.details.map(note => <span key={note}><TechValue value={plain(note)} /></span>)}
      </dd></div>}
    </dl>
    <p>המידות הסופיות תלויות בחלוקת הפתח, במשקל הזכוכית ובעומסי הרוח.</p>
  </div>
}

const windowVariants4300 = [
  ['double', 'חלון ציר דו כנפי'],
  ['tilt', 'חלון דריי קיפ'],
  ['fixed', 'חלון ציר עם קבוע תחתון'],
]

function WindowVariants4300() {
  return <div className="af-opening-variants" role="group" aria-label="אפשרויות פתיחה וחלוקה">
    {windowVariants4300.map(([type, label]) => <figure key={type}>
      <svg viewBox="0 0 116 103" aria-hidden="true" fill="none" strokeLinejoin="round">
        <rect x="20" y="10" width="76" height="82" fill="#e8f3f6" stroke="#263b45" strokeWidth="4" />
        <rect x="25" y="15" width="66" height="72" stroke="#59737d" />
        {type === 'double' && <path d="M58 12V90" stroke="#263b45" strokeWidth="4" />}
        {type === 'fixed' && <path d="M22 66H94" stroke="#263b45" strokeWidth="4" />}
        <g stroke="#176d84" strokeWidth="1.7" strokeDasharray="4 3">
          {type === 'double' && <path d="M27 19L55 51 27 83M89 19L61 51 89 83" />}
          {type === 'tilt' && <path d="M28 19L87 51 28 83M28 83L58 19 87 83" />}
          {type === 'fixed' && <path d="M28 19L87 40 28 61" />}
        </g>
        <path d={type === 'double' ? 'M52 47V55M64 47V55' : type === 'fixed' ? 'M88 36V44' : 'M88 47V55'} stroke="#263b45" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <figcaption>{label}</figcaption>
    </figure>)}
  </div>
}

function SeriesCard({ n, alias, kind, level = 2 }) {
  const spec = cardspec(n,kind)
  const Heading = 'h'+level
  const renders = (seriesRenders[n] || []).filter(([, , use]) => !kind || use === kind)
  return <section className="af-row" id={'series-'+n}>
    <div className={renders.length ? "af-width af-grid af-grid--with-renders" : "af-width af-grid"} id={alias}>
      <Heading className="af-series-title"><SeriesStyleLabel n={n} /><span className="af-series-kicker">סדרה <bdi dir="ltr">{n}</bdi></span><span>{spec.title}</span></Heading>
      <div className="af-copy">
        <p>{spec.copy}</p>
        <div className="af-use"><strong>שימושים</strong> · {spec.uses}</div>
        <OpeningExample n={n} kind={kind} />
        {kind && n === 7000 && <a className="af-context" href={productURL(kind === 'windows' ? 'ויטרינות-הזזה' : 'חלונות')+'#series-7000'}>סדרה <bdi dir="ltr">7000</bdi> גם {kind === 'windows' ? 'לוויטרינות' : 'לחלונות'}</a>}
        <a className="af-context" href="#series-quote">להצעת מחיר או לפגישת ייעוץ</a>
      </div>
      <div className="af-opening-media">
        <figure className="af-opening-diagram">
          <span aria-hidden="true">חזית</span><Opening n={n} tall={(kind || exampleKind(n)) !== 'windows'}/><span aria-hidden="true">מבט על</span>
        </figure>
        {n === 4300 && kind !== 'doors' && <WindowVariants4300 />}
      </div>
      <details className="af-details">
        <summary>פרטים נוספים על הסדרה</summary>
        <ProductTechnicalRows n={n} kind={kind} />
      </details>
      {renders.length > 0 && <div className="af-render-stack">
        {renders.length > 1 ? <ProjectCarousel items={renders.map(([file, label, , width, height]) => ({ image: 'media/catalog/' + file, title: label, alt: label, width, height }))} label={`תמונות סדרה ${n}`} captions="titles" /> : renders.map(([file, label, , width, height]) => <figure className="af-render" key={file}>
          <img src={'/media/catalog/'+file} alt={label} width={width} height={height} loading="lazy" decoding="async" />
          <figcaption>{label}</figcaption>
        </figure>)}
      </div>}
    </div>
  </section>
}

export function CombinedModernPage() {
  const styles = families.filter(f => ['bauhaus','fine'].includes(f.id))
  return <article className="af-page af-modern-combined">
    <header className="af-width af-intro">
      <a href={href(routes.systems)+'#by-style'}>כל הסגנונות</a>
      <div><h1>סגנון מודרני</h1></div>
      <p>שני קווים עיצוביים לחלונות ולוויטרינות: באוהאוס עם קווים גאומטריים מובחנים, ומינימליסטי עם מסגרות שנועדו לבלוט פחות.</p>
      <nav aria-label="מעבר לסגנון בעמוד">{styles.map(f => <a key={f.id} href={'#'+f.id}>{f.title}</a>)}</nav>
    </header>
    {styles.map(f => <section className="af-category af-modern-family" key={f.id} id={f.id} aria-labelledby={f.id+'-heading'}>
      <header className="af-width">
        <h2 className="af-group-heading" id={f.id+'-heading'}>{f.title}</h2>
        <p>{f.text}</p>
      </header>
      {f.entries.map(([n]) => <SeriesCard n={n} key={n} level={3} />)}
    </section>)}
    <div className="af-width af-more">
      <h2>סגנונות נוספים</h2><FamilyMenu current={combinedModern.id} compact combined />
    </div>
  </article>
}

function ProductIndexDrawing({ kind }) {
  return <svg className={`af-index-drawing af-index-drawing--${kind}`} viewBox="0 0 108 86" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {kind === 'windows' && <>
      <path d="M12 64V17h84v47z" className="af-index-frame" />
      <path d="M16 21h38v39H16zm38 0h38v39H54z" className="af-index-glass" />
      <path d="M20 25h30v31H20zm38 0h30v31H58z" className="af-index-light" />
      <path d="M50 36v8" strokeWidth="2.4" />
      <path d="M28 47h12m-8-3-4 3 4 3M79 47H67m8-3 4 3-4 3" />
      <path d="M22 36l9-9m-8 14 5-5m32 1 9-9m-8 14 5-5" className="af-index-glint" />
      <path d="M8 65h92m-88 8h84m-84-3v6m84-6v6" className="af-index-dimension" />
    </>}
    {kind === 'vitrines' && <>
      <path d="M7 7h94v65H7z" className="af-index-frame" />
      <path d="M11 11h28v57H11zm28 0h30v57H39zm30 0h28v57H69z" className="af-index-glass" />
      <path d="M14 14h22v51H14zm28 0h24v51H42zm30 0h22v51H72z" className="af-index-light" />
      <path d="M42 34v9" strokeWidth="2.1" />
      <path d="M49 51h11m-4-3 4 3-4 3" />
      <path d="M16 29l10-10m-9 15 5-5m52 0 10-10m-9 15 5-5" className="af-index-glint" />
      <path d="M4 73h100M7 80h94M7 77v6m94-6v6" className="af-index-dimension" />
    </>}
    {kind === 'doors' && <>
      <path d="M35 7h39v66H35z" className="af-index-frame" />
      <path d="M39 11h31v58H39z" className="af-index-glass" />
      <path d="M43 15h23v50H43z" className="af-index-light" />
      <path d="M43 16 65 40 43 64" strokeDasharray="2 3" />
      <path d="M63 42h6m-34-22h4m-4 39h4" strokeWidth="2" />
      <path d="M46 26l8-8m-7 13 5-5" className="af-index-glint" />
      <path d="M30 74h49m-44 6h39m-39-3v6m39-6v6" className="af-index-dimension" />
    </>}
  </svg>
}

export function FamilyPage({ family }) {
  const main = family.entries.filter(([n])=>![5800,7800].includes(n))
  const thermal = family.entries.filter(([n])=>[5800,7800].includes(n))
  return <article className="af-page">
    <header className="af-width af-intro">
      <a href={href(routes.systems)+'#by-style'}>כל הסגנונות</a>
      <div><h1>{family.heading}</h1></div><p>{family.text}</p>
      <div className="af-style-index" aria-label="סדרות לפי סוג הפתח">
        {productFamilies.map(product=>{
          const options = main.filter(([n])=>product.groups.some(group=>group.series.includes(n)))
          return options.length > 0 && <nav className="af-index-product" key={product.id} aria-label={product.nav}>
            <ProductIndexDrawing kind={product.id} />
            <div className="af-index-info">
              <strong>{product.nav}</strong>
              <div className="af-index-series">{options.map(([n])=><a href={'#series-'+n} key={n} aria-label={`סדרה ${n}`}>{n}</a>)}</div>
            </div>
          </nav>
        })}
        {thermal.length > 0 && <nav aria-label="נתק תרמי"><strong>נתק תרמי</strong>{thermal.map(([n])=><a href={'#series-'+n} key={n} aria-label={`סדרה ${n}`}>{n}</a>)}</nav>}
      </div>
    </header>
    {main.map(([n,,,,alias])=><SeriesCard n={n} key={n} alias={alias}/>)}
    {thermal.length > 0 && <section className="af-category" id="thermal"><h2 className="af-width af-group-heading">אפשרויות עם נתק תרמי</h2>{thermal.map(([n])=><SeriesCard n={n} key={n} level={3} />)}</section>}
    <div className="af-width af-more">
      {family.id === 'belgian' && <details id="indoor-partitions"><summary>מחיצות פנים בסגנון בלגי</summary><p>את החלוקה וסוג הזכוכית בוחרים לפי הצורך באור ובפרטיות.</p></details>}
      <h2>בחירה לפי סוג הפתח</h2>
      <nav className="af-links" aria-label="מוצרים לפי סוג הפתח">{productFamilies.map(item=><a key={item.id} href={productURL(item.slug)}>{item.nav}</a>)}</nav>
      <h2>סגנונות נוספים</h2><FamilyMenu current={family.id} compact />
      <nav className="af-links" aria-label="מידע משלים"><a href={finish}>בחירת גוון וגימור</a></nav>
    </div>
  </article>
}

export function ProductFamilyPage({ product }) {
  return <article className="af-page">
    <header className="af-width af-intro"><a href={href(routes.systems)+'#by-product'}>כל המוצרים</a>
      <div><h1>{product.title}</h1></div><p>{product.text}</p>
      <nav aria-label="מעבר לקבוצת מוצרים">{product.groups.map(group=><a key={group.id} href={'#'+group.id}>{group.title}</a>)}</nav>
    </header>
    {product.groups.map(group=><section className="af-category" key={group.id} id={group.id}>
      <h2 className="af-width af-group-heading">{group.title}</h2>
      {group.series.map(n=><SeriesCard n={n} key={n} kind={product.id} level={3} />)}
    </section>)}
    <div className="af-width af-more">
      <h2>ממשיכים לפי סגנון</h2><FamilyMenu compact />
      <nav className="af-links" aria-label="מוצרים משלימים">{productFamilies.filter(item=>item.id!==product.id).map(item=><a key={item.id} href={productURL(item.slug)}>{item.nav}</a>)}</nav>
    </div>
  </article>
}
