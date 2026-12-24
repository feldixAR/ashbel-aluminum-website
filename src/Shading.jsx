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
  anwis: 'https://anwis.pl/en/facade-shutters',
  solidbox: 'https://anwis.pl/en/solidbox-external-venetian-blind-flush-mounting-system',
  screenline: 'https://www.screenline.net/technik/technische-zeichnungen/',
  topaz: 'https://www.topazglass.co.il/i-g-with-internal-blind',
}

const systems = [
  {
    id: 'roller-shutters',
    title: 'תריסי גלילה',
    text: 'תריסי אלומיניום בהפעלה ידנית או חשמלית, הנגללים לתוך ארגז מעל הפתח. ניתן לשלב שלבים מוקצפים או משוכים בהתאם למידות הפתח ולדרישות המערכת.',
    rows: [
      ['שלב מוקצף', 'בדגמי קליל המתאימים: עד 300 ס״מ רוחב שדה תריס, עובי דופן 0.3 או 0.5 מ״מ.'],
      ['שלב משוך', 'בדגמי קליל המתאימים: עד 500 ס״מ רוחב שדה תריס, עובי דופן 0.9–1.4 מ״מ.'],
      ['הפעלה', 'ידנית או חשמלית, בהתאם למערכת ולמשקל התריס.'],
      ['התאמה', 'רוחב וגובה הפתח, עומסי רוח, משקל השלבים, המסילות ומקום לגלילה.'],
    ],
    sources: [['נתוני שלבי גלילה בקליל', source.roller]],
    diagram: '01-roller',
    diagramAlt: 'חתך מנגנון תריס גלילה, ציר, מסילה ומשקוף, ליד חתכי שלב מוקצף ושלב משוך',
    photo: { image: 'media/projects/standalone/roller-shutters-stone-wall.webp', width: 1440, height: 1080, alt: 'תריסי גלילה בשני פתחים בחזית אבן' },
  },
  {
    id: 'light-shutters',
    title: 'תריסי שלב אור',
    text: 'תריסי גלילה בעלי מרווחים מוגדלים בין השלבים, המאפשרים כניסת אור ואוויר גם כשהתריס מכסה את הפתח.',
    rows: [
      ['קלילאור משוך', 'רוחב שדה תריס עד 500 ס״מ בדגם המתאים.'],
      ['קלילאור קל', 'שלב מוקצף עם דופן 0.5 מ״מ; רוחב שדה תריס עד 360 ס״מ בדגם המתאים.'],
      ['הפעלה', 'חשמלית או משולבת עם מנגנון ידני בהתאם לדגם.'],
      ['התאמה', 'גובה הפתח, קוטר הגלילה, משקל השדה, מסילות ומנוע.'],
    ],
    sources: [['נתוני קלילאור', source.light]],
    diagram: '02-light',
    diagramAlt: 'תריס שלב אור במצב סגור, מצב אור ופתוח, עם פרט המקשר המחורר',
    photo: { image: 'media/projects/courtyard-home/04.webp', width: 1086, height: 1448, alt: 'ויטרינה עם תריס שלב אור' },
  },
  {
    id: 'louvers',
    title: 'תריסי רפפה',
    text: 'תריסים בעלי שלבי אלומיניום מתכווננים, המשולבים בכנפי הזזה או בכנפי ציר. מאפשרים ויסות אור ואוויר ומתאימים למגוון סגנונות אדריכליים.',
    rows: [
      ['קליל 1200', 'כנפי הזזה; שלב משוך בגובה 45 מ״מ, או שלב משוך או מוקצף בגובה 80 מ״מ.'],
      ['קליל 1300', 'תריס ציר בסגנון בלגי, עם שלב משוך בגובה 45 מ״מ.'],
      ['התאמה לפתח', 'מידות הכנף נקבעות לפי הדגם, הפרזול ועומסי הרוח.'],
    ],
    sources: [['תריסי רפפה 1200 ו־1300', source.louvers]],
    diagram: '03-louver',
    diagramAlt: 'תריס רפפה בכנפי הזזה ובכנפי ציר וחתך שלבים במצב פתוח וסגור',
    photo: { image: 'media/projects/herzliya-renovation/graphite-louver.jpg', width: 864, height: 1152, alt: 'תריס רפפה' },
  },
  {
    id: 'external-blinds',
    title: 'צלונים חיצוניים נאספים',
    text: 'מערכת שלבי אלומיניום מתכווננים המותקנת מחוץ לחלון. מאפשרת הצללה מקרינת שמש ישירה תוך שמירה על אור טבעי ומבט החוצה, בהתאם לזווית השלבים.',
    rows: [
      ['שלב C80', 'שלב קמור ברוחב כ־80 מ״מ, בהתאם לדגם.'],
      ['שלב Z90', 'שלב בעל חתך זוויתי; הרוחב המדויק תלוי ביצרן ובדגם.'],
      ['הפעלה', 'הטיית השלבים ואיסופם כלפי מעלה; הפעלה חשמלית או ידנית בדגמים תואמים.'],
      ['התאמה', 'מידות הפתח, חשיפה לרוח, מסילות או כבלי הנחיה, ומקום לאיסוף השלבים.'],
    ],
    sources: [['מפרט צלונים חיצוניים ANWIS', source.anwis], ['מערכת SOLIDBOX', source.solidbox]],
    diagram: '04-external-blinds',
    diagramAlt: 'חתך צלון חיצוני הכולל ארגז איסוף לפני הזיגוג וחתכי שלבים C80 ו־Z90',
    photo: { image: 'media/projects/petah-tikva-daylight/dining.webp', width: 1152, height: 884, alt: 'חלון עם צלונים בפינת אוכל' },
  },
  {
    id: 'integrated-blinds',
    title: 'צלונים כלואים בזכוכית בידודית',
    text: 'צלון המשולב בין לוחות הזכוכית ומאפשר ויסות אור ופרטיות. המערכת מוגנת מאבק וממגע ישיר וניתנת להפעלה מגנטית או חשמלית בהתאם לדגם.',
    rows: [
      ['זיגוג בידודי', 'הצלון מותקן בחלל האטום בין לוחות הזכוכית. בדגמים נפוצים מרווחים של 20 או 27 מ״מ; יש להתאים את כלל עובי הזיגוג לפרופיל החלון.'],
      ['מנגנון', 'הטיה והרמה או הטיה בלבד, בהתאם לדגם; הפעלה מגנטית או חשמלית.'],
      ['התאמה', 'רוחב, גובה ושטח יחידת הזיגוג, עובי הזכוכית, משקל ויכולת הנשיאה של מערכת החלון.'],
    ],
    sources: [['טופז – צלון כלוא', source.topaz], ['שרטוטי ScreenLine', source.screenline]],
    diagram: '05-integrated-blind',
    diagramAlt: 'מבט חזית וחתך אנכי המציג את צלון הרפפה בחלל האטום בין לוחות הזכוכית',
  },
  {
    id: 'motor-preparation',
    title: 'ארגזי תריס',
    text: 'ארגזים חיצוניים, סמויים ומונובלוק, המותאמים לסוג התריס ולמידות הפתח ומשתלבים בתכנון האדריכלי של המבנה.',
    rows: [
      ['ארגז חיצוני', 'בדגם קליל רומא: קוטרי ארגז 170, 230 ו־280 מ״מ. הבחירה לפי הגלילה בפועל.'],
      ['ארגז סמוי', 'מכסה שירות במישור הקיר; נדרש מקום לגלילה וגישה לתחזוקה לפי התכנון.'],
      ['ארגז מונובלוק', 'ארגז התריס והחלון או הדלת משתלבים ביחידה אחת. גודל הארגז תלוי בדגם הפתח והשלבים.'],
      ['הפעלה ותיאום', 'בחירת ציר ומנוע לפי משקל וקוטר הגלילה. הכנת החשמל וחיבורו בתיאום עם חשמלאי.'],
    ],
    sources: [['רומא – ארגז חיצוני', source.external], ['ארגז סמוי', source.hidden], ['ארגז מונובלוק', source.monoblock]],
    diagram: '06-boxes',
    diagramAlt: 'חתכי ארגז תריס חיצוני, סמוי ומונובלוק המציגים את הגלילה, המסילה, המשקוף ומכסה השירות ביחס לקיר',
    photo: { image: 'media/projects/herzliya-renovation/graphite-shutter.jpg', width: 1222, height: 799, alt: 'תריס גלילה עם ארגז חיצוני' },
  },
]

function ShadingRow({ system }) {
  const diagram = '/media/shading/' + system.diagram
  return <section className="af-row" id={system.id}>
    <div className={`af-width af-grid${system.photo ? " af-grid--with-renders" : ""}`}>
      <h2 className="af-series-title"><span>{system.title}</span></h2>
      <div className="af-copy">
        <p>{system.text}</p>
        <a className="af-context" href="#series-quote">להצעת מחיר או לפגישת ייעוץ</a>
      </div>
      <div className="af-opening-media">
        <figure className="af-opening-diagram af-shading-diagram">
          <picture>
            <source media="(max-width: 640px)" srcSet={diagram + '-mobile.svg'} />
            <img src={diagram + '.svg'} width="1130" height="510" alt={system.diagramAlt} loading="lazy" decoding="async" />
          </picture>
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
      <p>מערכות תריסים וצלונים לחלונות ולוויטרינות, המאפשרות ויסות אור טבעי, הצללה ופרטיות, בהתאמה לסגנון המבנה ולמידות הפתחים.</p>
      <nav aria-label="בחירת מערכת הצללה">{systems.map(s => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}</nav>
    </header>
    {systems.map(system => <ShadingRow key={system.id} system={system} />)}
    <div className="af-width af-more">
      <a className="text-link" href={href(routes.projects + '/חלונות-ויטרינות-דלתות-ותריסים')}>לעבודות נוספות</a>
    </div>
  </article>
}
