export const basePath = import.meta.env?.BASE_URL || '/'

export function asset(path) {
  return `${basePath}${path}`.replace(/\/{2,}/g, '/')
}

export const routes = {
  "home": "/",
  "systems": "/מוצרים",
  "projects": "/פרויקטים",
  "about": "/על-החברה",
  "process": "/תהליך-העבודה",
  "knowledge": "/מהשטח",
  "contact": "/צור-קשר",
  "accessibility": "/נגישות"
}

export const siteInfo = {
  "url": "https://www.alumashbel.co.il",
  "name": "אשבל מערכות אלומיניום",
  "shortName": "אשבל אלומיניום",
  "title": "אשבל מערכות אלומיניום | ייצור וביצוע פרויקטים",
  "positioning": "ייצור וביצוע פרויקטים",
  "description": "אשבל מערכות אלומיניום בפארק אפק, ראש העין. ייצור והתקנת מערכות אלומיניום לבתים פרטיים ולבנייני מגורים, מבדיקת התוכניות ועד המסירה.",
  "location": "המלאכה 8, ראש העין, פארק אפק",
  "serviceArea": "ישראל",
  "phone": "+972552523454",
  "whatsapp": "+972552523454",
  "phoneDisplay": "055 252 3454",
  "phoneLabel": "עמית: 055 252 3454",
  "email": "ashbeloffice@gmail.com",
  "hours": "ראשון עד חמישי, 07:00 עד 16:00",
  "hoursNote": "פגישות בתיאום מראש באתר הלקוח.",
  "logo": "media/site/ashbel-logo.webp",
  "searchLogo": "media/site/ashbel-brand-search-2026.png",
  "logoAlt": "לוגו אשבל מערכות אלומיניום",
  "copyright": "© 2021 אשבל מערכות אלומיניום. כל הזכויות שמורות."
}

export const whatsappMessages = {
  "plans": "שלום, אני פונה דרך האתר לגבי עבודות אלומיניום.",
  "details": "שלום, אני פונה דרך האתר לגבי עבודות אלומיניום.",
  "quote": "שלום, הגעתי דרך האתר של אשבל. אשמח להצעת מחיר לעבודות אלומיניום. יש לי תוכנית או מפרט ואצרף אותם כאן.",
  "consultation": "שלום, הגעתי דרך האתר של אשבל ואשמח לתאם פגישת ייעוץ ותכנון לעבודות אלומיניום.",
  "b2b": "שלום, הגעתי דרך האתר של אשבל. אשמח לקבל הצעה לייצור או לביצוע עבודות אלומיניום בפרויקט. אצרף תוכנית, מפרט או כתב כמויות."
}

export function whatsappHref(message = whatsappMessages.plans) {
  const rawNumber = siteInfo.whatsapp || siteInfo.phone || ''
  const number = rawNumber.replace(/[^0-9]/g, '').replace(/^0/, '972')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const navItems = [
  {
    "label": "ראשי",
    "route": "/"
  },
  {
    "label": "מוצרים",
    "route": "/מוצרים"
  },
  {
    "label": "עבודות לדוגמה",
    "route": "/פרויקטים"
  },
  {
    "label": "תהליך העבודה",
    "route": "/תהליך-העבודה"
  },
  {
    "label": "מרכז ידע",
    "route": "/מהשטח"
  },
  {
    "label": "צור קשר",
    "route": "/צור-קשר"
  }
]

export const footerNavItems = [
  {
    "label": "ראשי",
    "route": "/"
  },
  {
    "label": "מוצרים",
    "route": "/מוצרים"
  },
  {
    "label": "עבודות לדוגמה",
    "route": "/פרויקטים"
  },
  {
    "label": "תהליך העבודה",
    "route": "/תהליך-העבודה"
  },
  {
    "label": "מרכז ידע",
    "route": "/מהשטח"
  },
  {
    "label": "צור קשר",
    "route": "/צור-קשר"
  },
  {
    "label": "אודותינו",
    "route": "/על-החברה"
  }
]

export function href(route) {
  let cleanRoute = String(route || routes.home)
  if (!cleanRoute.startsWith('/')) cleanRoute = `/${cleanRoute}`
  while (cleanRoute.length > 1 && cleanRoute.endsWith('/')) {
    cleanRoute = cleanRoute.slice(0, -1)
  }
  return cleanRoute === '/' ? '/' : `${cleanRoute}/`
}

export const defaultSeo = {
  "title": "אשבל אלומיניום | עבודות אלומיניום לבתים ובנייני מגורים",
  "description": "חלונות, ויטרינות, דלתות ותריסים לבתים פרטיים ולבנייני מגורים, מבדיקת התוכניות ועד ההתקנה."
}

