import { productFamilies } from './productFamilies.js'
import { families } from './families.js'
export const trustItems = [
  "עבודה מול תוכניות",
  "ייצור וביצוע",
  "פתרונות לבית ולפרויקט",
  "ייצור וביצוע לקבלנים"
]

export const solutionsIntro = {
  "title": "מוצרים ופתרונות",
  "subtitle": "תחומי העבודה המרכזיים של אשבל: חלונות, דלתות, הצללה, מסתורי כביסה וייצור וביצוע לקבלנים לפי מפרט."
}

const catalog = [
  {
    "id": "modern",
    "seoTitle": "חלונות אלומיניום וויטרינות הזזה | אשבל",
    "slug": "סגנון-מודרני",
    "title": "סגנון מודרני",
    "displayTitle": "סגנון מודרני",
    "text": "ויטרינה לחצר או למרפסת צריכה להשאיר מעבר נוח גם אחרי שהכנפיים נפתחות. בחלון לחדר השאלה אחרת: כמה אוורור צריך, ואיפה יש מקום לכנף להיפתח?",
    "image": "media/projects/sliding-vitrine-balcony.webp",
    "alt": "ויטרינת הזזה כהה ביציאה למרפסת",
    "includes": [
      "ויטרינות רחבות",
      "מערכות הזזה",
      "חלונות בקווים נקיים",
      "פתחים גדולים לפי תוכנית"
    ],
    "checks": [
      "מה רוחב וגובה הפתח, וכמה ממנו צריך להישאר פתוח למעבר?",
      "איך מתאים לפתוח: הזזה, ציר או שילוב של כנף וקבוע?",
      "מה חשוב בזכוכית: בידוד מרעש וחום, פרטיות או בטיחות?",
      "האם צריך תריס, רשת או הצללה? בוויטרינה בודקים גם סף, מסילה וניקוז."
    ],
    "options": [
      {
        "title": "ויטרינות רחבות",
        "text": "רוחב הפתח בקיר אינו רוחב המעבר. בקשו לראות בשרטוט איפה הכנפיים נאספות, כמה מעבר נשאר כשהן פתוחות, ואיך הסף יושב ביחס לריצוף בפנים ובחוץ.",
        "order": 1,
        "id": "wide-vitrines",
      },
      {
        "title": "מערכות הזזה",
        "text": "מספר הכנפיים והמסילות משפיע על המעבר וגם על העומק הדרוש. בודקים את העומק הפנוי אחרי הגמר למסגרת ולרשת, ולחוד את המקום למסילות התריס ולארגז אם מתוכנן תריס.",
        "image": "media/projects/standalone/white-sliding-balcony.webp",
        "alt": "ויטרינת הזזה לבנה עם שתי כנפיים ביציאה למרפסת",
        "order": 2,
        "id": "sliding-systems",
      },
      {
        "title": "חלונות ציר, קיפ ודריי קיפ",
        "text": "חלון ציר נפתח הצידה וצריך מקום פנוי לכנף. קיפ נפתח בהטיה לאוורור; דריי קיפ משלב את שני המצבים. אם רוצים חלק תחתון קבוע, מחליטים איפה מסתיים החלק שנפתח ומה נשאר מזוגג.",
        "order": 3,
        "id": "modern-windows"
      }
    ],
    "order": 1,
    "showOnHome": true,
    "legacySlugs": [],
    "gallery": [
      {
        "image": "media/projects/herzliya-renovation/graphite-interior-vitrine.jpg",
        "alt": "ויטרינת אלומיניום כהה בחלל בית פרטי בשיפוץ",
        "title": "ויטרינה רחבה בבית בשיפוץ",
        "order": 1
      },
      {
        "image": "media/projects/herzliya-renovation/graphite-exterior-vitrine.jpg",
        "alt": "ויטרינת אלומיניום ותריסים בגוון גרפיט בחזית בית פרטי",
        "title": "ויטרינה עם תריס חיצוני",
        "order": 2
      },
      {
        "image": "media/projects/herzliya-pituach/herzliya-pituach-horizontal-window-06-light.webp",
        "alt": "חלון אלומיניום אופקי כהה בחדר בבית פרטי בשיפוץ",
        "title": "חלון אופקי לפי מידה",
        "order": 3
      }
    ],
    "seriesGuide": [
      {
        "title": "קליל בייסיק 7000",
        "text": "סדרת חלונות הזזה למפתחים בינוניים.",
        "url": "https://www.klil.co.il/כל-הסגנונות/בייסיק/7000/"
      },
      {
        "title": "קליל בייסיק 9000",
        "text": "סדרת חלונות ודלתות הזזה למפתחים בינוניים וגדולים.",
        "url": "https://www.klil.co.il/כל-הסגנונות/בייסיק/9000/"
      }
    ],
    "seriesNote": "אלה דוגמאות לסדרות שכדאי לבדוק. הבחירה בפועל תלויה במידות, בצורת הפתיחה, בזיגוג ובתנאי ההתקנה.",
  },
  {
    "id": "belgian",
    "seoTitle": "חלונות בלגיים ודלתות אלומיניום בלגיות | אשבל",
    "slug": "סגנון-כפרי-בלגי",
    "title": "סגנון כפרי / בלגי",
    "displayTitle": "סגנון כפרי",
    "text": "חלונות ודלתות במראה בלגי לבתים ולחללי פנים. המראה נקבע גם לפי החלוקה של הזכוכית, לא רק לפי הפרופיל.",
    "image": "media/projects/belgian-partition-bronze.webp",
    "alt": "מחיצת אלומיניום בגוון ברונזה בסגנון בלגי",
    "includes": [
      "חלונות בלגיים",
      "דלתות אלומיניום",
      "חלוקות דקורטיביות",
      "מחיצות פנים"
    ],
    "checks": [
      "האם רוצים הזזה, פתיחת ציר או חלק קבוע?",
      "האם החלוקה משאירה מספיק אור ומשתלבת עם פתחים סמוכים?",
      "איזו זכוכית מתאימה לאור, לפרטיות ולבידוד?",
      "בדלת בודקים את רוחב המעבר, כיוון הפתיחה וגובה הסף. בחלון בודקים מקום לתריס, רשת או הצללה."
    ],
    "options": [
      {
        "title": "חלונות בלגיים",
        "text": "אפשר לשלב חלון נפתח או חלק קבוע. סוג הפתיחה ומידות הפתח משפיעים על סוג המערכת ועל החלוקה האפשרית.",
        "order": 1,
        "id": "belgian-windows"
      },
      {
        "title": "דלתות אלומיניום",
        "text": "בדלת פנים או חוץ בודקים רוחב מעבר, כיוון פתיחה, סף וסוג הזכוכית. בדלת חוץ מתאמים גם את ההכנה והמנעול.",
        "image": "media/projects/ribbed-glass-door.webp",
        "alt": "דלת אלומיניום שחורה עם זכוכית מחוספסת",
        "order": 2,
        "id": "belgian-doors",
      },
      {
        "title": "מחיצות פנים",
        "text": "מחיצות אלומיניום וזכוכית שומרות על מעבר האור בין החללים. בוחרים את החלוקה ואת רמת הפרטיות לפי השימוש בחדר.",
        "image": "media/projects/belgian-partition-bronze.webp",
        "alt": "מחיצת פנים מאלומיניום וזכוכית",
        "order": 3,
        "id": "indoor-partitions",
      }
    ],
    "order": 2,
    "showOnHome": true,
    "legacySlugs": [],
    "gallery": [],
    "seriesGuide": [
      {
        "title": "קליל בלגי 1700",
        "text": "סדרת הזזה למפתח קטן או בינוני.",
        "url": "https://www.klil.co.il/כל-הסגנונות/בלגי/1700/"
      },
      {
        "title": "קליל בלגי 4300",
        "text": "סדרת ציר לחלונות ולדלתות. ההתאמה תלויה בתצורה ובמידות.",
        "url": "https://www.klil.co.il/כל-הסגנונות/בלגי/4300/"
      }
    ],
    "seriesNote": "אלה דוגמאות לסדרות שכדאי לבדוק. הבחירה בפועל תלויה במידות, בצורת הפתיחה, בזיגוג ובתנאי ההתקנה.",
  },
  {
    "id": "shading",
    "showHeroImage": false,
    "seoTitle": "תריסי גלילה, צלונים ופתרונות הצללה | אשבל",
    "slug": "תריסים-ופתרונות-הצללה",
    "title": "תריסים ופתרונות הצללה",
    "displayTitle": "הצללה",
    "text": "תריסי גלילה, שלב אור, רפפות וצלונים לחלונות ולוויטרינות.",
    "image": "media/projects/standalone/roller-shutter-recessed-stone.webp",
    "alt": "תריס גלילה כהה במפתח גבוה בחזית אבן",
    "includes": [
      "תריסי גלילה ושלב אור",
      "תריסי רפפה",
      "צלונים חיצוניים וכלואים",
      "ארגזי תריס"
    ],
    "checks": [
      "גודל הפתח",
      "מיקום ארגז",
      "חשמל וגישה לתחזוקה",
      "רמת אור ופרטיות נדרשת"
    ],
    "options": [
      {
        "title": "תריסי גלילה",
        "text": "לפני שבוחרים תריס ידני או חשמלי בודקים רוחב וגובה, מקום לארגז וגישה לתחזוקה.",
        "order": 1,
        "id": "roller-shutters",
      },
      {
        "title": "רפפות",
        "text": "שליטה באור, אוורור ופרטיות עם מראה נקי ומתוכנן.",
        "order": 2,
        "id": "louvers",
      },
      {
        "title": "הכנות למנועים",
        "text": "תיאום ארגזים, חשמל וגישה לתחזוקה לפני ייצור והתקנה.",
        "order": 3,
        "id": "motor-preparation",
      }
    ],
    "order": 3,
    "showOnHome": true,
    "legacySlugs": [],
    "gallery": [
      {
        "image": "media/projects/standalone/roller-shutter-recessed-stone.webp",
        "alt": "תריס גלילה כהה במפתח גבוה, מתחת לחיפוי בגוון עץ",
        "title": "תריס גלילה במפתח גבוה",
        "width": 1053,
        "height": 1404,
        "order": 1
      },
      {
        "image": "media/projects/standalone/roller-shutter-stone-facade.webp",
        "alt": "תריסי גלילה כהים בשתי קומות בחזית אבן",
        "title": "תריסי גלילה בחזית אבן",
        "width": 1049,
        "height": 1399,
        "order": 2
      }
    ],
  },
  {
    "id": "envelope",
    "seoTitle": "מסתורי כביסה מאלומיניום ופתרונות חוץ | אשבל",
    "showHeroImage": false,
    "slug": "פתרונות-היקפיים-מאלומיניום",
    "title": "מסתורי כביסה ופתרונות חוץ",
    "displayTitle": "מסתורי כביסה ופתרונות חוץ",
    "text": "מסתורי כביסה מאלומיניום לפי מידה. בנוסף: חיפויי קירות, מסתורי מזגנים ודודים, סגירות חוץ, מעקות זכוכית, מקלחונים ופרטי אלומיניום משלימים.",
    "image": "media/projects/modern-facade-graphite.webp",
    "alt": "חזית בית עם מסגרות בגוון אפור גרפיט",
    "includes": [
      "מסתורי כביסה מאלומיניום",
      "חיפויי קירות",
      "מסתורים ותשתיות חוץ",
      "סגירות ומעקות",
      "גדרות ושערים",
      "פרטי אלומיניום משלימים"
    ],
    "checks": [
      "גישה לתחזוקה",
      "אוורור",
      "חיבור לחזית",
      "עמידות חוץ וגמר צבע"
    ],
    "options": [
      {
        "title": "חיפויי קירות",
        "text": "פרטי אלומיניום לחזיתות ואזורים חיצוניים במראה נקי.",
        "order": 1,
        "id": "wall-cladding",
      },
      {
        "title": "מסתורי כביסה ותשתיות חוץ",
        "text": "מסתורי כביסה לפי מידה, עם אוורור וגישה נוחה לתחזוקה. גם מסתורים למזגנים ולדודי שמש או גז.",
        "order": 2,
        "id": "outdoor-screens",
      },
      {
        "title": "מעקות ומקלחונים",
        "text": "פתרונות משלימים מזכוכית ואלומיניום לפי מידה וגמר.",
        "order": 3,
        "id": "railings-showers",
      }
    ],
    "order": 5,
    "showOnHome": true,
    "legacySlugs": [],
    "gallery": [],
  },
  {
    "id": "factory",
    "seoTitle": "קבלן אלומיניום לבנייני מגורים | אשבל",
    "showHeroImage": false,
    "slug": "שירותי-מפעל-לקבלנים-ומתקינים",
    "title": "ייצור וביצוע עבודות אלומיניום לקבלנים ויזמים",
    "displayTitle": "ייצור וביצוע לקבלנים",
    "text": "ייצור וביצוע עבודות אלומיניום לבנייני מגורים עבור קבלנים ויזמים, לפי תוכניות וכתב כמויות. מבדיקת מפרט הפתחים ועד אספקה והתקנה לפי היקף הפרויקט.",
    "image": "media/site/residential-building-contractors-v2.jpg",
    "alt": "חזית בניין מגורים עם חלונות ומרפסות",
    "includes": ["בדיקת מפרט", "ייצור לפי תוכניות", "אספקה או התקנה לפי היקף העבודה"],
    "checks": [
      "תוכנית אלומיניום, מפרט פתחים או כתב כמויות",
      "מיקום הפרויקט ושלב הבנייה",
      "היקף העבודה המבוקש ומועד הביצוע הרצוי"
    ],
    "options": [
      {
        "title": "בדיקת התוכניות והמפרט",
        "text": "בודקים את התאמת המערכות לפתחים ומבררים פרטים חסרים עם צוות הפרויקט לפני אישור ההצעה.",
        "order": 1,
        "id": "cutting",
      },
      {
        "title": "ייצור לפי מפרט מאושר",
        "text": "מייצרים חלונות, ויטרינות, דלתות ותריסים לפי הפתחים והפרטים שאושרו.",
        "order": 2,
        "id": "finishing",
      },
      {
        "title": "אספקה והתקנה לפי היקף העבודה",
        "text": "מתאמים את האספקה או ההתקנה עם מנהל הפרויקט בהתאם לשלבי הביצוע ולהכנות באתר.",
        "order": 3,
        "id": "kits"
      }
    ],
    "order": 6,
    "showOnHome": false,
    "legacySlugs": [],
    "gallery": [],
  }
]

export const combinedModern = {
  id: 'combined-modern',
  slug: 'מודרני',
  title: 'סגנון מודרני',
  displayTitle: 'מודרני',
  text: 'סדרות באוהאוס וסדרות מינימליסטיות לחלונות, דלתות וויטרינות אלומיניום. השוו בין שני הסגנונות בדף אחד.',
  seoTitle: 'סגנון מודרני: באוהאוס ומינימליסטי | אשבל אלומיניום',
  image: 'media/projects/petah-tikva-daylight/double-height-living.webp',
  alt: 'חלונות גבוהים בפרויקט בית פרטי בפתח תקווה',
  includes: ['סדרות באוהאוס', 'סדרות מינימליסטיות'],
  checks: ['מידות הפתח וסוג הפתיחה', 'חלוקת הכנפיים וסוג הזכוכית'],
  order: 3,
  showOnHome: false,
  showHeroImage: false,
  gallery: [],
  options: [],
  legacySlugs: [],
}

export const solutions = [
  combinedModern,
  ...productFamilies.map(item => ({...item, productFamily: true, showHeroImage: false, seoDescription: item.text})),
  ...families.map((family, index) => ({
    image: 'media/site/wide-openings-natural-trees.jpg',
    alt: 'ויטרינות בבית פרטי מתוך עבודות אשבל',
    includes: family.entries.map(([,title]) => title),
    checks: family.entries.map(([, , ,detail]) => detail),
    options: [], gallery: [], legacySlugs: [], showOnHome: false,
    ...catalog.find(item => item.id === family.id),
    ...family,
    showHeroImage: false,
    displayTitle: family.title,
    order: index+1,
    seoDescription: family.text,
    seriesGuide: family.entries.map(([number, title, text]) => ({title: number + ' · ' + title, text})),
  })),
  ...catalog.filter(item => !families.some(f => f.id === item.id)),
]

export const productFinder = [
  ...productFamilies.map(item => ({
    id: item.id, title: item.nav, slug: item.slug, text: item.text,
    links: item.id === 'windows'
      ? [{title:'חלונות ציר וקיפ',slug:item.slug,anchor:'hinged-windows'},
         {title:'חלונות הזזה',slug:item.slug,anchor:'sliding-windows'}]
      : [{title:item.id === 'doors' ? 'דלתות ציר מזוגגות' : item.nav,slug:item.slug}],
  })),
  {id:'shading',title:'תריסים והצללה',slug:'תריסים-ופתרונות-הצללה',
    text:'תריסי גלילה, שלב אור, רפפות וצלונים.',
    links:[{title:'תריסי גלילה',slug:'תריסים-ופתרונות-הצללה',anchor:'roller-shutters'},
           {title:'רפפות',slug:'תריסים-ופתרונות-הצללה',anchor:'louvers'},
           {title:'צלונים',slug:'תריסים-ופתרונות-הצללה',anchor:'external-blinds'}]},
  {id:'outdoor',title:'מסתורי כביסה',slug:'פתרונות-היקפיים-מאלומיניום',
    text:'מסתורים לפי מידה עם אוורור וגישה לתחזוקה.',
    links:[{title:'מסתורי כביסה',slug:'פתרונות-היקפיים-מאלומיניום',anchor:'outdoor-screens'}]},
]

export const factoryLink = {
  "title": "ייצור וביצוע לקבלנים",
  "slug": "שירותי-מפעל-לקבלנים-ומתקינים",
  "text": "עבודות אלומיניום לבנייני מגורים: ייצור, אספקה והתקנה לפי מפרט הפרויקט."
}

export const processIntro = {
  "title": "מהתוכנית לשטח",
  "subtitle": "מבקשת המחיר ועד ההתקנה או האספקה: מה קורה בכל שלב."
}

export const processSteps = [
  {
    title: 'ייעוץ וקבלת תוכניות',
    text: 'התהליך מתחיל בקבלת התוכניות, המפרט או כתב הכמויות. בשלבי תכנון ראשוניים אפשר לתאם פגישת ייעוץ.',
    image: 'media/site/wide-openings-natural-trees.jpg',
    alt: 'מפתח ויטרינה רחב',
    order: 1,
  },
  {
    title: 'בדיקת המפרט והצעת מחיר',
    text: 'בודקים את התאמת המערכות לתוכניות, למידות ולדרישות הפרויקט, בתיאום עם האדריכל לפי הצורך. הצעת המחיר מפרטת את המערכות ואת היקף העבודה, כולל משקופים עיוורים בפתחים שבהם הם נדרשים.',
    image: 'media/projects/standalone/white-sliding-balcony.webp',
    alt: 'ויטרינת הזזה לבנה',
    order: 2,
  },
  {
    title: 'הכנת הפתחים',
    text: 'מתאמים את ההכנות עם בעלי המקצוע באתר. כשנדרש משקוף עיוור, מתקינים אותו בשלב הכנת הפתח, בדרך כלל לפני הטיח ולפני התקנת האלומיניום.',
    image: 'media/projects/home-step-03-shell-city.webp',
    alt: 'פתחים באתר בבנייה',
    order: 3,
  },
  {
    title: 'מדידה, אישור וייצור',
    text: 'מאמתים מידות והכנות בשטח ומאשרים את סוגי הפתיחה, הזיגוג והגימור לפני הייצור.',
    image: 'media/projects/home-step-03-shell-city.webp',
    alt: 'פתחים באתר בבנייה',
    order: 4,
  },
  {
    title: 'התקנה ומסירה',
    text: 'לאחר ההתקנה בודקים את פעולת המערכות ואת הגימור. באספקה בלבד, המערכות נמסרות לפי המפרט שאושר.',
    image: 'media/projects/sharon-private-home/kitchen-window-door.webp',
    alt: 'חלון מטבח ודלת יציאה בגוון בהיר',
    order: 5,
  },
]
