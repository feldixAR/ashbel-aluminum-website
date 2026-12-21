import Opening from './Opening'
import { families } from './content/families'
import { combinedModern } from './content/solutions'
import { href, routes } from './content/siteInfo'
import { familySeries } from './content/familySeries'
import { productFamilies, seriesStyle } from './content/productFamilies'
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

export function FamilyMenu({ current, compact = false, combined = false }) {
  const entries = combined ? [...families.filter(f => !['bauhaus','fine'].includes(f.id)), {...combinedModern, title: combinedModern.displayTitle}] : families
  return <nav className={compact ? 'af-menu af-compact' : 'catalog-style-grid'+(combined ? ' catalog-style-combined' : '')} aria-label="בחירה לפי סגנון">
    {entries.filter(f => f.id !== current).map(f => compact
      ? <a key={f.id} href={productURL(f.slug)}><span>{f.title}</span><span aria-hidden="true">←</span></a>
      : <a className="catalog-style-card" key={f.id} href={productURL(f.slug)} aria-label={`לסגנון ${f.title}`}>
        <span className="catalog-style-illustration"><Opening n={styleCardSeries[f.id]} decorative frontOnly /></span>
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

const seriesAdvantages = {"1400":"נוכחות מינימלית של המסגרת","1600":"פרופילים צרים ושטח זכוכית מוגדל","1700":"שמירה על הסגנון הבלגי בחלונות הזזה","2600":"משטחי זכוכית גדולים עם פחות חלוקות","4300":"מגוון חלוקות ומראה בלגי מסורתי","4500":"גמישות תכנונית ומגוון אפשרויות פתיחה","5400":"חלונות ציר גדולים במראה מינימליסטי","5600":"כנפיים גדולות במראה עדין","5800":"נתק תרמי בפרופיל","7000":"ניצול יעיל של שטח החדר","7300":"חזיתות זכוכית במראה בלגי אחיד","7400":"רציפות חזותית בין פנים לחוץ","7600":"מפתחים גבוהים ופרופילים עדינים","7800":"מפתחים גדולים עם נתק תרמי","9000":"התאמה למפתחים רחבים ומגוון חלוקות","9200":"שילוב מפתחים גדולים עם בידוד והצללה","9400":"מפתחים גדולים עם אפשרויות בידוד והצללה"}

function DimensionPairs({ size }) {
  return size.split(' או ').map((pair,i)=><span key={pair}>{i > 0 && ' או '}<span className="af-number"><bdi dir="ltr">{pair}</bdi> ס״מ</span></span>)
}

export function SeriesStyleLabel({ n }) {
  return <span className="af-series-style">{seriesStyle[n] === 'נתק תרמי' ? 'מערכת עם נתק תרמי' : `סגנון ${seriesStyle[n] === 'מודרני קלאסי' ? 'קלאסי' : seriesStyle[n]}`}</span>
}

export function SeriesTechnicalData({ n, kind }) {
  const spec = cardspec(n,kind)
  return <div className="af-technical">
    <table className="af-table">
      <caption>מידות כנף (רוחב × גובה)</caption>
      <thead><tr><th scope="col">תצורת הכנף</th><th scope="col">מידות</th></tr></thead>
      <tbody>{spec.sizes.length
        ? spec.sizes.map(([use,size]) => <tr key={use}><th scope="row">{use}</th><td><DimensionPairs size={size} /></td></tr>)
        : <tr><th scope="row">כנף בודדת</th><td>לפי תצורת הכנף ומשקל הזיגוג</td></tr>}</tbody>
    </table>
    <table className="af-table">
      <caption>סוגי זיגוג ועובי כולל</caption>
      <thead><tr><th scope="col">הרכב הזיגוג או היישום</th><th scope="col">עובי / טווח לפי התצורה</th></tr></thead>
      <tbody>{spec.glass.map(([label,value]) => <tr key={label}><th scope="row">{label}</th><td><TechValue value={value} /></td></tr>)}</tbody>
    </table>
    <p className="af-tech-note">עובי הזיגוג הוא עובי היחידה הכוללת. העובי המרבי תלוי בהרכב ובתצורת הכנף.</p>
    {spec.details.map(note => <p key={note}><TechValue value={note} /></p>)}
  </div>
}

export function SeriesFacts({ n, kind }) {
  const spec = cardspec(n, kind)
  return <dl className="af-facts">
    <div><dt>שימושים</dt><dd>{spec.uses}</dd></div>
    <div><dt>סוג פתיחה</dt><dd>{spec.opening}</dd></div>
    <div><dt>רוחב × גובה כנף</dt><dd>
      {spec.sizes.length ? spec.sizes.map(([use,size]) => <span key={use}>{use}: <DimensionPairs size={size} /></span>) : 'לפי תצורת הכנף ומשקל הזיגוג'}
    </dd></div>
    <div><dt>אפשרויות זיגוג</dt><dd>{spec.glass.map(([type,value]) => <span key={type}>{type}: <TechValue value={value} /></span>)}</dd></div>
    <div><dt>יתרון מרכזי</dt><dd>{seriesAdvantages[n]}</dd></div>
  </dl>
}

function ProductTechnicalRows({ spec }) {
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
    <p>המידות הן רוחב × גובה של כנף אחת, לא של כל הפתח. עובי הזיגוג הוא עובי יחידת הזכוכית כולה.</p>
  </div>
}

function SeriesCard({ n, alias, kind, level = 2 }) {
  const spec = cardspec(n,kind)
  const Heading = 'h'+level
  return <section className="af-row" id={'series-'+n}>
    <div className="af-width af-grid" id={alias}>
      <Heading className="af-series-title"><SeriesStyleLabel n={n} /><span className="af-series-kicker">סדרה <bdi dir="ltr">{n}</bdi></span><span>{spec.title}</span></Heading>
      <div className="af-copy">
        <p>{spec.copy}</p>
        {kind && n === 7000 && <a className="af-context" href={productURL(kind === 'windows' ? 'ויטרינות-הזזה' : 'חלונות')+'#series-7000'}>סדרה <bdi dir="ltr">7000</bdi> גם {kind === 'windows' ? 'לוויטרינות' : 'לחלונות'}</a>}
      </div>
      <figure>
        <span aria-hidden="true">חזית</span><Opening n={n} tall={kind === 'vitrines' || kind === 'doors'}/><span aria-hidden="true">מבט על</span>
        <figcaption>המחשת פתיחה, לא שרטוט לביצוע</figcaption>
      </figure>
      <details className="af-details">
        <summary>נתונים טכניים</summary>
        <ProductTechnicalRows spec={spec} />
      </details>
    </div>
  </section>
}

function SizeNote() {
  return <p className="af-size-note">המידות המוצגות מתייחסות לכנף בודדת ומובאות לצורך תכנון ראשוני. המידות הסופיות נקבעות בהתאם לתצורת המערכת, סוג הזכוכית, משקל הכנף, עומסי הרוח, מיקום המבנה והנחיות היצרן. ציפוי רפלקטיבי (רפלקס) הוא אפשרות נפרדת, ויש לבדוק את התאמתו להרכב הזיגוג שנבחר.</p>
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
          return options.length > 0 && <nav key={product.id} aria-label={product.nav}><strong>{product.nav}</strong>{options.map(([n])=><a href={'#series-'+n} key={n} aria-label={`סדרה ${n}`}>{n}</a>)}</nav>
        })}
        {thermal.length > 0 && <nav aria-label="נתק תרמי"><strong>נתק תרמי</strong>{thermal.map(([n])=><a href={'#series-'+n} key={n} aria-label={`סדרה ${n}`}>{n}</a>)}</nav>}
      </div>
      <SizeNote />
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
      <SizeNote />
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
