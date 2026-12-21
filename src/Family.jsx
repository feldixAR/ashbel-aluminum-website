import Opening from './Opening'
import { families, stylePhotos } from './content/families'
import { combinedModern } from './content/solutions'
import { href, routes } from './content/siteInfo'
import { familySeries } from './content/familySeries'
import { productFamilies, seriesStyle } from './content/productFamilies'
import { seriesRenders } from './content/seriesRenders'
import './Family.css'

const guide = href(routes.knowledge + '/סדרות-קליל-לפי-פתח')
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
    4500: ['חלונות ציר וקיפ', 'חלונות לחדרים ולמטבח'],
    4300: ['חלונות ציר בלגיים', 'חלונות בחזית בסגנון בלגי'],
    5600: ['חלונות ציר', 'חלונות גבוהים'],
    5800: ['חלונות ציר עם נתק תרמי', 'פתחים שבהם הבידוד התרמי חשוב'],
    7000: ['חלונות הזזה', 'מטבחים, חדרי שינה וחדרי עבודה'],
    9000: ['חלונות הזזה', 'חלונות גדולים בחדרי מגורים'],
    7300: ['חלונות הזזה בלגיים', 'חלונות עם חלוקה בלגית'],
    7600: ['חלונות הזזה', 'חלונות גבוהים בקו צר'],
    7800: ['חלונות הזזה עם נתק תרמי', 'חלונות הזזה בתצורה תרמית מתאימה'],
    9400: ['חלונות הזזה מינימליסטיים', 'חלונות הזזה במפתחים גדולים לפי התצורה'],
  },
  vitrines: {
    7000: ['ויטרינות הזזה', 'פתחי יציאה לפי חלוקת הכנפיים'],
    9000: ['ויטרינות הזזה', 'יציאה מהסלון למרפסת או לגינה'],
    7300: ['ויטרינות הזזה בלגיות', 'פתחי יציאה במראה בלגי'],
    7600: ['ויטרינות הזזה', 'ויטרינות לסלון ולמרפסת'],
    7800: ['ויטרינות הזזה עם נתק תרמי', 'פתחי יציאה שבהם הבידוד התרמי חשוב'],
    9400: ['ויטרינות הזזה מינימליסטיות', 'ויטרינות ויציאות רחבות למרפסת ולגינה'],
  },
  doors: {
    4500: ['דלתות ציר מזוגגות', 'דלתות יציאה מזוגגות'],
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
    7300: ['אפשר לשלב חלקים קבועים ונעילה רב־נקודתית בהתאם לתצורה.'],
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
      <div><dt>מידות כנף</dt><dd>
        {spec.sizes.length
          ? spec.sizes.map(([use,size]) => <span key={use}>{use}: <DimensionPairs size={size} /></span>)
          : 'נקבעות לפי סוג הכנף ומשקל הזכוכית'}
      </dd></div>
      <div><dt>זיגוג</dt><dd>
        {spec.glass.map(([label,value]) => <span key={label}>{plain(label)}: <TechValue value={plain(value)} /></span>)}
      </dd></div>
      {spec.details.length > 0 && <div><dt>פרטים נוספים</dt><dd>
        {spec.details.map(note => <span key={note}><TechValue value={plain(note)} /></span>)}
      </dd></div>}
    </dl>
    <p>המידות הן רוחב × גובה של כנף אחת, לא של כל הפתח. עובי הזיגוג הוא עובי יחידת הזכוכית כולה. את המידות הסופיות קובעים לפי מבנה הפתח, משקל הזכוכית, עומסי הרוח והנחיות היצרן.</p>
  </div>
}

const windowVariants4300 = [
  ['double', 'חלון ציר דו־כנפי'],
  ['tilt', 'חלון דריי־קיפ'],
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
        {kind && n === 7000 && <a className="af-context" href={productURL(kind === 'windows' ? 'ויטרינות-הזזה' : 'חלונות')+'#series-7000'}>סדרה <bdi dir="ltr">7000</bdi> גם {kind === 'windows' ? 'לוויטרינות' : 'לחלונות'}</a>}
      </div>
      <div className="af-opening-media">
        <figure className="af-opening-diagram">
          <span aria-hidden="true">חזית</span><Opening n={n} tall={kind === 'vitrines' || kind === 'doors'}/><span aria-hidden="true">מבט על</span>
        </figure>
        {n === 4300 && kind !== 'doors' && <WindowVariants4300 />}
      </div>
      <details className="af-details">
        <summary>נתונים טכניים</summary>
        <ProductTechnicalRows n={n} kind={kind} />
      </details>
      {renders.length > 0 && <div className="af-render-stack">
        {renders.map(([file, label, , width, height]) => <figure className="af-render" key={file}>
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
  return <svg className="af-index-drawing" viewBox="0 0 64 54" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {kind === 'windows' && <>
      <rect x="6" y="11" width="52" height="32" />
      <rect x="10" y="15" width="22" height="24" />
      <rect x="32" y="15" width="22" height="24" />
      <path d="M27 24v6m10-6v6" />
    </>}
    {kind === 'vitrines' && <>
      <rect x="4" y="5" width="56" height="42" />
      <path d="M4 50h56M23 5v42M41 5v42m-13-23v6m8-6v6" />
      <path d="M8 9h11v34H8zm19 0h10v34H27zm18 0h11v34H45z" opacity=".55" />
    </>}
    {kind === 'doors' && <>
      <rect x="17" y="3" width="30" height="47" />
      <rect x="21" y="7" width="22" height="39" />
      <path d="M11 50h42m-16-23h7m-27-13h4m-4 26h4" />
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
            <div className="af-index-info">
              <strong>{product.nav}</strong>
              <div className="af-index-series">{options.map(([n])=><a href={'#series-'+n} key={n} aria-label={`סדרה ${n}`}>{n}</a>)}</div>
            </div>
            <ProductIndexDrawing kind={product.id} />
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
      <nav className="af-links" aria-label="מידע משלים"><a href={guide}>השוואת סדרות האלומיניום</a><a href={finish}>בחירת גוון וגימור</a></nav>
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
