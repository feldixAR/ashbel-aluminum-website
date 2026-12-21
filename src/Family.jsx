import Opening from './Opening'
import { families } from './content/families'
import { href, routes } from './content/siteInfo'
import { familySeries } from './content/familySeries'
import { productFamilies, seriesStyle } from './content/productFamilies'
import './Family.css'

const guide = href(routes.knowledge + '/סדרות-קליל-לפי-פתח')
const finish = href(routes.knowledge + '/גימור-וצבע-לאלומיניום')
const productURL = (slug) => href(routes.systems + '/' + slug)

const styleCardCopy = {
  modern: 'מסגרות בקווים ישרים',
  belgian: 'חלוקות שמזכירות חלונות ברזל',
  bauhaus: 'קווים גאומטריים ומסגרות צרות',
  fine: 'יותר זכוכית, פחות מסגרת',
}
const styleCardSeries = {modern: 7000, belgian: 7300, bauhaus: 5600, fine: 9400}

export function FamilyMenu({ current, compact = false }) {
  return <nav className={compact ? 'af-menu af-compact' : 'catalog-style-grid'} aria-label="בחירה לפי סגנון">
    {families.filter(f => f.id !== current).map(f => compact
      ? <a key={f.id} href={productURL(f.slug)}><span>{f.title}</span><span aria-hidden="true">←</span></a>
      : <a className="catalog-style-card" key={f.id} href={productURL(f.slug)} aria-label={`לסגנון ${f.title}`}>
        <span className="catalog-style-illustration"><Opening n={styleCardSeries[f.id]} decorative frontOnly /></span>
        <span className="catalog-style-body"><strong>{f.title}</strong><span className="catalog-style-desc">{styleCardCopy[f.id]}</span><span className="catalog-style-cta">לסגנון <span aria-hidden="true">←</span></span></span>
      </a>)}
  </nav>
}

const view = {
  windows: {
    4500: ['חלונות ציר וקיפ', 'חלון בקווים ישרים, עם אפשרות לשלב חלק קבוע באותה מסגרת.', 'חלונות לחדרים ולמטבח'],
    4300: ['חלונות ציר בלגיים', 'חלון עם מסגרות צרות וחלוקות דקורטיביות.', 'חלונות בחזית בסגנון בלגי'],
    5600: ['חלונות ציר', 'מערכת בקווים עדינים שמשלבת כנף נפתחת וחלק קבוע לפי התכנון.', 'חלונות גבוהים'],
    5800: ['חלונות ציר עם נתק תרמי', 'נתק תרמי מצמצם מעבר חום דרך הפרופיל.', 'פתחים שבהם הבידוד התרמי חשוב'],
    7000: ['חלונות הזזה', 'הכנפיים נעות על מסילות בלי לתפוס מקום בתוך החדר.', 'מטבחים, חדרי שינה וחדרי עבודה'],
  },
  vitrines: {
    7000: ['ויטרינות הזזה', 'סדרת הזזה בקווים ישרים שמתאימה גם לוויטרינות במפתחים בינוניים, בכפוף לתצורת הכנפיים.', 'יציאה למרפסת או לחצר במפתח בינוני'],
    9000: ['ויטרינות הזזה', 'מערכת הזזה בקווים ישרים עם אפשרות לשילוב קבועים.', 'יציאה מהסלון למרפסת או לגינה'],
    7300: ['ויטרינות הזזה בלגיות', 'מערכת הזזה הממשיכה את קווי החלוקה הבלגית גם ביציאה החוצה.', 'פתחי יציאה במראה בלגי'],
    7600: ['ויטרינות הזזה', 'מפגש צר בין הכנפיים מאפשר לשמור על קו עדין בחזית.', 'ויטרינות לסלון ולמרפסת'],
    7800: ['ויטרינות הזזה עם נתק תרמי', 'מערכת הזזה המשלבת זכוכית בידודית ונתק תרמי בפרופיל.', 'פתחי יציאה שבהם הבידוד התרמי חשוב'],
  },
  doors: {
    4500: ['דלתות ציר מזוגגות', 'מערכת בקווים ישרים שאפשר לשלב לצד חלק קבוע.', 'דלתות יציאה מזוגגות'],
    4300: ['דלתות ציר בלגיות', 'דלת מזוגגת עם אפשרויות לחלוקה בקו בלגי.', 'דלתות יציאה לצד פתחים בסגנון בלגי'],
    5600: ['דלתות ציר מזוגגות', 'דלת מזוגגת עם קווים עדינים, שאפשר לשלב לצד חלק קבוע.', 'דלתות גינה מזוגגות'],
    5800: ['דלתות ציר עם נתק תרמי', 'נתק תרמי מצמצם מעבר חום דרך פרופיל האלומיניום.', 'דלתות יציאה שבהן הבידוד התרמי חשוב'],
  },
}

const notes = {
  windows: {4300:'אפשר לשלב חלקים קבועים לפי החלוקה.', 5600:'משקל מרבי לפי מפרט היצרן: עד 130 ק״ג לכנף חלון, בהתאם לתצורה.',5800:'להשוואת בידוד בודקים את החלון השלם עם הזכוכית.'},
  vitrines: {7000:'הזיגוג בטבלה מתייחס לכנף הזזה רגילה. רשת ותריס נבדקים לפי חלוקת הכנפיים והמסילות.',9000:'מידות הוויטרינה נקבעות לפי תצורת כנפי ההזזה. מידת כנף חלון אינה מידת כנף ויטרינה.',7300:'אפשר לשלב חלק קבוע לפי חלוקת הפתח.',7600:'אפשר לשלב רשת ותריס גלילה בהתאם לתצורה.'},
  doors: {4300:'אפשר לשלב חלקים קבועים. עובי הזיגוג נבדק לפי רכיב.',5600:'משקל מרבי לפי מפרט היצרן: עד 140 ק״ג לכנף דלת, בהתאם לתצורה.',5800:'את מידות כנף הדלת מאמתים בנפרד לפי התצורה.'},
}

function cardspec(n, kind) {
  const spec = familySeries[n]
  if (!kind) return spec
  const [title, , uses] = view[kind]?.[n] || [spec.title,spec.copy,spec.uses]
  const copy = spec.copy
  let sizes = spec.sizes.filter(([label]) => kind === 'windows' ? !label.includes('דלת') : !label.includes('חלון'))
  if (n === 7000) sizes = sizes.map(([label, size]) => [label === 'כנף בהזזה רגילה' ? (kind === 'windows' ? 'כנף חלון בהזזה רגילה' : 'כנף ויטרינה בהזזה רגילה') : label, size])
  const glass = n === 4300 ? (kind === 'windows' ? spec.glass.slice(0,1) : spec.glass.slice(1)) : spec.glass
  return {...spec, title, copy, uses, sizes, glass, opening: kind === 'doors' ? 'ציר' : spec.opening.replaceAll('ביישומי חלון','לפי תצורה').replaceAll('בתצורות חלון מתאימות','לפי תצורה'), details: [...spec.details, ...(notes[kind]?.[n] ? [notes[kind][n]] : [])]}
}

function TechValue({value}) {
  return value.split(/(\d[\d–, ]*\d|\d)/g).map((part,i)=>i%2 ? <bdi className="af-number" dir="ltr" key={i}>{part}</bdi> : part)
}

const seriesAdvantages = {"1400":"נוכחות מינימלית של המסגרת","1600":"פרופילים צרים ושטח זכוכית מוגדל","1700":"שמירה על הסגנון הבלגי בחלונות הזזה","2600":"משטחי זכוכית גדולים עם פחות חלוקות","4300":"מגוון חלוקות ומראה בלגי מסורתי","4500":"גמישות תכנונית ומגוון אפשרויות פתיחה","5400":"חלונות ציר גדולים במראה מינימליסטי","5600":"כנפיים גדולות במראה עדין","5800":"נתק תרמי בפרופיל","7000":"ניצול יעיל של שטח החדר","7300":"חזיתות זכוכית במראה בלגי אחיד","7400":"רציפות חזותית בין פנים לחוץ","7600":"מפתחים גבוהים ופרופילים עדינים","7800":"מפתחים גדולים עם נתק תרמי","9000":"התאמה למפתחים רחבים ומגוון חלוקות","9200":"שילוב מפתחים גדולים עם בידוד והצללה","9400":"מפתחים גדולים עם אפשרויות בידוד והצללה"}

function SeriesCard({ n, alias, kind, level = 2 }) {
  const spec = cardspec(n,kind)
  const Heading = 'h'+level
  return <section className="af-row" id={'series-'+n}>
    <div className="af-width af-grid" id={alias}>
      <Heading className="af-series-title"><span className="af-series-kicker">סדרה <bdi dir="ltr">{n}</bdi></span><span>{spec.title}</span></Heading>
      <div className="af-copy">
        {kind && <small className="af-style">{seriesStyle[n]}</small>}
        <p>{spec.copy}</p>
        <dl className="af-facts">
          <div><dt>מתאים ל</dt><dd>{spec.uses}</dd></div>
          <div><dt>פתיחה</dt><dd>{spec.opening}</dd></div>
          <div><dt>רוחב × גובה כנף</dt><dd>
            {spec.sizes.length ? spec.sizes.map(([use, size]) => <span key={use}>{use}: {size.split(' או ').map((pair,i) => <span key={pair}>{i > 0 && ' או '}<span className="af-number"><bdi dir="ltr">{pair}</bdi>{i === size.split(' או ').length-1 && ' ס״מ'}</span></span>)}</span>) : 'לפי התצורה והזיגוג'}
          </dd></div>
          <div><dt>אפשרויות זיגוג</dt><dd>{spec.glass.map(([type,value]) => <span key={type}>{type}: <TechValue value={value} /></span>)}</dd></div>
          <div><dt>יתרון מרכזי</dt><dd>{seriesAdvantages[n]}</dd></div>
        </dl>
      </div>
      <figure>
        <span aria-hidden="true">חזית</span><Opening n={n} tall={kind === 'vitrines' || kind === 'doors'}/><span aria-hidden="true">מבט על</span>
        <figcaption>המחשת פתיחה, לא שרטוט לביצוע</figcaption>
      </figure>
      <details className="af-details">
        <summary>מפרט טכני מורחב</summary>
        {spec.details.map(note => <p key={note}><TechValue value={note} /></p>)}
        {kind && n === 7000 && <p><a href={productURL(kind === 'windows' ? 'ויטרינות-הזזה' : 'חלונות')+'#series-7000'}>סדרה 7000 גם {kind === 'windows' ? 'לוויטרינות' : 'לחלונות'}</a></p>}
        <p><a href={spec.source}>מפרט היצרן</a>{spec.extraSource && <> · <a href={spec.extraSource}>קטלוג היצרן</a></>}</p>
      </details>
    </div>
  </section>
}

function SizeNote() {
  return <p className="af-size-note">המידות המוצגות מתייחסות לכנף בודדת ומובאות לצורך תכנון ראשוני. המידות הסופיות נקבעות בהתאם לתצורת המערכת, סוג הזכוכית, משקל הכנף, עומסי הרוח, מיקום המבנה והנחיות היצרן.</p>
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
