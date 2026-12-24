import { ProjectPhoto } from './ProjectCarousel'
import { href, routes } from './content/siteInfo'
import './Family.css'

const klil = 'https://www.klil.co.il/תריסים-ופתרונות-הצללה'
const source = {
  roller: klil + '/תריסים/',
  light: klil + '/תריסים-ושלבי-תריס/קלילאור/',
  louvers: klil + '/תריסים-ושלבי-תריס/תריס-רפפה/',
  external: klil + '/ארגזי-תריס/ארגז-תריס-חיצוני-קליל-רומא/',
  hidden: klil + '/ארגזי-תריס/ארגז-תריס-סמוי/',
  monoblock: klil + '/ארגזי-תריס/מונובלוק-ארגז-תריס/',
}

const systems = [
  {
    id: 'roller-shutters',
    title: 'תריסי גלילה',
    text: 'שלבי אלומיניום הנאספים מעל הפתח לתוך ארגז תריס. בוחרים בין שלב מוקצף לשלב משוך לפי גודל הפתח, משקל השדה ודרישות החוזק.',
    rows: [
      ['שלב מוקצף', 'בדגמי קליל המתאימים: עד 300 ס״מ רוחב שדה תריס, עובי דופן 0.3 או 0.5 מ״מ.'],
      ['שלב משוך', 'בדגמי קליל המתאימים: עד 500 ס״מ רוחב שדה תריס, עובי דופן 0.9–1.4 מ״מ.'],
      ['הפעלה', 'ידנית או חשמלית, בהתאם למערכת ולמשקל התריס.'],
      ['התאמה', 'רוחב וגובה הפתח, עומסי רוח, משקל השלבים, המסילות ומקום לגלילה.'],
    ],
    sources: [['נתוני שלבי גלילה בקליל', source.roller]],
    diagram: 'roller',
    photo: { image: 'media/projects/standalone/roller-shutters-stone-wall.webp', width: 1440, height: 1080, alt: 'תריסי גלילה בשני פתחים בחזית אבן' },
  },
  {
    id: 'light-shutters',
    title: 'תריס גלילה שלב אור',
    text: 'תריס גלילה עם מרווח בין השלבים, המאפשר להכניס אור ואוויר גם כשהתריס מכסה את הפתח באופן חלקי. ניתן לסגור את המרווחים או להרים את התריס.',
    rows: [
      ['קלילאור משוך', 'רוחב שדה תריס עד 500 ס״מ בדגם המתאים.'],
      ['קלילאור קל', 'שלב מוקצף עם דופן 0.5 מ״מ; רוחב שדה תריס עד 360 ס״מ בדגם המתאים.'],
      ['הפעלה', 'חשמלית או משולבת עם מנגנון ידני בהתאם לדגם.'],
      ['התאמה', 'גובה הפתח, קוטר הגלילה, משקל השדה, מסילות ומנוע.'],
    ],
    sources: [['נתוני קלילאור', source.light]],
    diagram: 'light',
    photo: { image: 'media/projects/courtyard-home/04.webp', width: 1086, height: 1448, alt: 'ויטרינה עם תריס שלב אור' },
  },
  {
    id: 'louvers',
    title: 'תריסי רפפה',
    text: 'שלבים המסתובבים סביב ציר לצורך ויסות אור ואוויר. ניתן לשלב את הרפפות בכנף הזזה או בכנף ציר, בהתאם למערכת.',
    rows: [
      ['קליל 1200', 'כנפי הזזה; אפשרויות לדוגמה: שלב משוך בגובה 45 מ״מ, שלב משוך או מוקצף בגובה 80 מ״מ.'],
      ['קליל 1300', 'תריס ציר בסגנון בלגי, עם שלב משוך בגובה 45 מ״מ.'],
      ['התאמה לפתח', 'מידות הכנף ויכולת הנשיאה נקבעות לפי המערכת, הפרזול ועומסי הרוח.'],
    ],
    sources: [['מפרטי תריסי רפפה 1200 ו־1300', source.louvers]],
    diagram: 'louver',
  },
  {
    id: 'motor-preparation',
    title: 'ארגזי תריס',
    text: 'סוג הארגז משפיע על אופן שילוב התריס בחזית ובחלל הבית. את הגודל קובעים לפי קוטר הגלילה, סוג השלב, גובה הפתח וההכנות במבנה.',
    rows: [
      ['ארגז חיצוני', 'בדגם קליל רומא: קוטרי ארגז 170, 230 ו־280 מ״מ. הבחירה לפי הגלילה בפועל.'],
      ['ארגז סמוי', 'מכסה שירות במישור הקיר; נדרש מקום בארגז וגישה לתחזוקה לפי התכנון.'],
      ['ארגז מונובלוק', 'ארגז התריס והחלון או הדלת משתלבים ביחידה אחת. גודל הארגז תלוי בדגם הפתח והשלבים.'],
      ['הפעלה ותיאום', 'בחירת ציר ומנוע לפי משקל וקוטר הגלילה. הכנת החשמל וחיבורו בתיאום עם חשמלאי.'],
    ],
    sources: [['רומא – ארגז חיצוני', source.external], ['ארגז סמוי', source.hidden], ['ארגז מונובלוק', source.monoblock]],
    diagram: 'boxes',
    photo: { image: 'media/projects/herzliya-renovation/graphite-shutter.jpg', width: 1222, height: 799, alt: 'תריס גלילה עם ארגז חיצוני' },
    photoCaption: 'תריס גלילה עם ארגז חיצוני',
  },
]

const line = '#56646b'
const frame = '#293b42'
const pale = '#dbe2e1'
const steel = '#b3c0c1'
const accent = '#647d78'

function RollerFront({ x = 18, y = 35, w = 160, h = 145, gaps = false }) {
  const count = gaps ? 8 : 12
  const step = (h - 29) / count
  return <g transform={`translate(${x} ${y})`}>
    <rect x="0" y="0" width={w} height={h} fill="#edf0ee" stroke={frame} strokeWidth="2.5" />
    <rect x="0" y="0" width={w} height="26" rx="2" fill={steel} stroke={frame} strokeWidth="2" />
    <path d={`M5 27V${h-3} M${w-5} 27V${h-3}`} fill="none" stroke={frame} strokeWidth="5" />
    {Array.from({length: count}, (_, i) => <rect key={i} x="8" y={28+i*step} width={w-16}
      height={step-(gaps?5:1.5)} rx="1.1" fill={pale} stroke={line} strokeWidth="1" />)}
    <path d={`M8 ${h-3}H${w-8}`} stroke={frame} strokeWidth="3" />
  </g>
}

function ShadingDiagram({ type }) {
  if (type === 'boxes') {
    return <svg viewBox="0 0 420 220" role="img" aria-label="חתכים עקרוניים של ארגז מונובלוק, ארגז סמוי וארגז חיצוני">
      {[
        {label:'חיצוני', boxX:10, boxY:51, wallX:55, railX:37},
        {label:'סמוי', boxX:44, boxY:39, wallX:42, railX:66},
        {label:'מונובלוק', boxX:43, boxY:62, wallX:42, railX:64},
      ].map((v,i)=><g key={v.label} transform={`translate(${i*140} 0)`}>
        <text x="70" y="24" textAnchor="middle" fill={frame} fontSize="14">{v.label}</text>
        <rect x={v.wallX} y="38" width="53" height="62" fill="#e4e2de" stroke={line} strokeWidth="1.5" />
        <rect x={v.wallX+15} y="104" width="27" height="71" fill="#dce7ea" stroke={frame} strokeWidth="2" />
        <rect x={v.boxX} y={v.boxY} width="46" height="42" rx={i===0?6:1} fill={steel} stroke={frame} strokeWidth="2" />
        <circle cx={v.boxX+23} cy={v.boxY+21} r="15" fill="none" stroke={line} strokeWidth="2" />
        <circle cx={v.boxX+23} cy={v.boxY+21} r="5" fill="none" stroke={frame} strokeWidth="2" />
        <path d={`M${v.railX} ${v.boxY+42}V179`} stroke={accent} strokeWidth="3" fill="none" />
        <text x="15" y="201" textAnchor="middle" fill={line} fontSize="11">חוץ</text>
        <text x="112" y="201" textAnchor="middle" fill={line} fontSize="11">פנים</text>
      </g>)}
    </svg>
  }
  if(type==='light') return <svg viewBox="0 0 390 225" role="img" aria-label="תריס שלב אור במצב ביניים ובמצב סגור">
    <text x="98" y="24" textAnchor="middle" fill={frame} fontSize="14">מצב ביניים</text>
    <text x="292" y="24" textAnchor="middle" fill={frame} fontSize="14">מצב סגור</text>
    <RollerFront x={16} y={38} w={164} h={164} gaps />
    <RollerFront x={210} y={38} w={164} h={164} />
  </svg>
  if(type==='louver') return <svg viewBox="0 0 390 225" role="img" aria-label="מבט חזית וחתך צד של רפפות הנעות סביב ציר">
    <text x="102" y="24" textAnchor="middle" fill={frame} fontSize="14">חזית</text>
    <text x="292" y="24" textAnchor="middle" fill={frame} fontSize="14">חתך צד</text>
    <rect x="25" y="38" width="154" height="164" fill="#edf0ee" stroke={frame} strokeWidth="3" />
    {Array.from({length:9},(_,i)=><rect key={i} x="30" y={43+i*17.3} width="144" height="13" rx="2" fill={pale} stroke={line} />)}
    <rect x="255" y="38" width="74" height="164" fill="#edf0ee" stroke={frame} strokeWidth="2" />
    <path d="M292 44V196" stroke={line} strokeDasharray="4 4" />
    {Array.from({length:8},(_,i)=><g key={i} transform={`translate(292 ${52+i*19}) rotate(-32)`}><rect x="-24" y="-3" width="48" height="6" rx="2" fill={steel} stroke={frame}/><circle r="2.1" fill={frame}/></g>)}
  </svg>
  return <svg viewBox="0 0 390 225" role="img" aria-label="חזית תריס גלילה וחתך צד הכולל ארגז, גליל ומסילה">
    <text x="100" y="24" textAnchor="middle" fill={frame} fontSize="14">חזית</text>
    <text x="292" y="24" textAnchor="middle" fill={frame} fontSize="14">חתך צד</text>
    <RollerFront x={20} y={38} w={160} h={164} />
    <rect x="250" y="38" width="84" height="66" rx="4" fill={steel} stroke={frame} strokeWidth="2" />
    <circle cx="292" cy="71" r="25" fill="#edf0ee" stroke={line} strokeWidth="2" />
    <circle cx="292" cy="71" r="17" fill="none" stroke={line} strokeWidth="2" />
    <circle cx="292" cy="71" r="6" fill={steel} stroke={frame} strokeWidth="2" />
    <path d="M317 71V201" stroke={frame} strokeWidth="5" fill="none" />
    <path d="M310 106V201M324 106V201" stroke={line} strokeWidth="1.5" fill="none" />
    <path d="M242 201H343" stroke={frame} strokeWidth="2" />
  </svg>
}

function ShadingRow({ system }) {
  return <section className="af-row" id={system.id}>
    <div className={`af-width af-grid${system.photo ? " af-grid--with-renders" : ""}`}>
      <h2 className="af-series-title"><span>{system.title}</span></h2>
      <div className="af-copy">
        <p>{system.text}</p>
        <a className="af-context" href="#series-quote">להצעת מחיר או לפגישת ייעוץ</a>
      </div>
      <div className="af-opening-media">
        <figure className="af-opening-diagram">
          <ShadingDiagram type={system.diagram} />
          <figcaption>שרטוט עקרוני, לא לפי קנה מידה</figcaption>
        </figure>
      </div>
      <details className="af-details">
        <summary>נתונים טכניים</summary>
        <div className="af-tech-rows">
          <dl>{system.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p>נתוני היצרן מתייחסים לדגמים שצוינו. התאמה סופית לפי הפתח, מערכת התריס והנחיות היצרן.</p>
          <p>{system.sources.map(([label, url], index) => <span key={url}>{index > 0 && ' · '}<a href={url} target="_blank" rel="noreferrer">{label}</a></span>)}</p>
        </div>
      </details>
      {system.photo && <div className="af-render-stack">
        <figure className="af-render">
          <ProjectPhoto item={system.photo} sizes="(max-width: 760px) 92vw, 760px" />
          {system.photoCaption && <figcaption>{system.photoCaption}</figcaption>}
        </figure>
      </div>}
    </div>
  </section>
}

export default function ShadingPage() {
  return <article className="af-page af-shading-page">
    <header className="af-width af-intro">
      <a href={href(routes.systems)}>כל המוצרים</a>
      <div><h1>תריסים ופתרונות הצללה</h1></div>
      <p>תריסי גלילה, שלב אור, רפפות וארגזי תריס. בחירת מערכת לפי גודל הפתח, מידת ההצללה והכנות המבנה.</p>
      <nav aria-label="בחירת מערכת הצללה">{systems.map(s => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}</nav>
    </header>
    {systems.map(system => <ShadingRow key={system.id} system={system} />)}
    <div className="af-width af-more">
      <a className="text-link" href={href(routes.projects + '/חלונות-ויטרינות-דלתות-ותריסים')}>לעבודות נוספות</a>
    </div>
  </article>
}
