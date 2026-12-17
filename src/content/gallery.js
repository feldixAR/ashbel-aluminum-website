export const galleryIntro = {
  "title": "תיק עבודות מהשטח",
  "text": "דוגמאות מהשטח: חלונות, ויטרינות, תריסים ופרטי גמר."
}

const petahTikvaFolder = 'media/projects/petah-tikva'

export const petahTikvaProject = {
  title: 'בית פרטי בפתח תקווה',
  text: 'חלונות עם מסגרות כהות והצללה בסלון, במטבח ובחלל המדרגות.',
  photos: [
    ['living-dining', 1184, 848, 'חלונות בסלון ובפינת האוכל', 'סלון, פינת אוכל ומטבח בחלל פתוח עם חלונות בעלי מסגרות כהות'],
    ['kitchen', 1151, 896, 'חלונות המטבח', 'חלונות עם מסגרות כהות מעל משטח העבודה במטבח'],
    ['double-height-living', 927, 1120, 'חלונות בגבהים שונים בסלון', 'חלון גבוה ופתחים עם מסגרות כהות בסלון עם תקרה גבוהה'],
    ['stairwell', 891, 1152, 'חלון גבוה בחלל המדרגות', 'חלון צר וגבוה עם מסגרת כהה ליד גרם המדרגות'],
  ].map(([name, width, height, title, alt]) => ({
    image: `${petahTikvaFolder}/${name}.webp`,
    mediumImage: `${petahTikvaFolder}/${name}-640.webp`,
    width,
    height,
    title,
    alt,
  })),
}

export const galleryItems = [
  {
    "image": "media/projects/hero-wide-openings.webp",
    "alt": "ויטרינות אלומיניום כהות במפתח רחב בבית פרטי",
    "title": "ויטרינות אלומיניום במפתחים רחבים",
    "category": "מודרני",
    "order": 1,
    "featured": true,
    "showOnHome": true
  },
  {
    "image": "media/projects/large-sliding-vitrine.webp",
    "alt": "ויטרינה לבנה רחבה בחלל מגורים",
    "title": "ויטרינת הזזה לבנה",
    "category": "מודרני",
    "order": 2,
    "featured": true,
    "showOnHome": true
  },
  {
    "image": "media/projects/sliding-vitrine-balcony.webp",
    "alt": "ויטרינת הזזה כהה ביציאה למרפסת",
    "title": "ויטרינת הזזה ביציאה למרפסת",
    "category": "מודרני",
    "order": 3,
    "featured": true,
    "showOnHome": true
  },
  {
    "image": "media/projects/ribbed-glass-door.webp",
    "alt": "דלת אלומיניום שחורה עם זכוכית מחוספסת",
    "title": "דלת אלומיניום עם זכוכית מחוספסת",
    "category": "כפרי / בלגי",
    "order": 5,
    "featured": false,
    "showOnHome": true
  },
  {
    "image": "media/projects/belgian-partition.webp",
    "alt": "מחיצת אלומיניום שחורה בסגנון בלגי",
    "title": "מחיצת אלומיניום בסגנון בלגי",
    "category": "כפרי / בלגי",
    "order": 6,
    "featured": false,
    "showOnHome": true
  },
  {
    "image": "media/projects/exterior-shutters.webp",
    "alt": "תריסים כהים בחזית אבן בהירה",
    "title": "תריסים בחזית אבן",
    "category": "הצללה",
    "order": 7,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/projects/narrow-window-stone.webp",
    "alt": "חלון אלומיניום צר בגוון אנתרציט בקיר אבן",
    "title": "חלון צר בקיר אבן",
    "category": "פתרונות היקפיים",
    "order": 8,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-interior-vitrine-02.jpg",
    "alt": "ויטרינת אלומיניום כהה בחלל בית פרטי בשיפוץ, תמונה 1",
    "title": "ויטרינות בבית פרטי בשיפוץ",
    "category": "מודרני",
    "order": 8.2,
    "featured": true,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-vitrine-shutters-03.jpg",
    "alt": "ויטרינת אלומיניום ותריסים חומים בחזית בית פרטי, תמונה 2",
    "title": "ויטרינות ותריסים בפרויקט בביצוע",
    "category": "הצללה",
    "order": 8.3,
    "featured": true,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-exterior-renovation-01.jpg",
    "alt": "חזית בית פרטי בשיפוץ עם ויטרינות ותריסי אלומיניום כהים, תמונה 3",
    "title": "ויטרינות ותריסים בבית בשיפוץ",
    "category": "ביצוע / מפעל",
    "order": 9,
    "featured": true,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-shutter-front-04.jpg",
    "alt": "תריס אלומיניום חום עם שלבים אופקיים בחזית בית, תמונה 4",
    "title": "תריסי אלומיניום בחזית",
    "category": "הצללה",
    "order": 10,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-interior-shutters-05.jpg",
    "alt": "חדר בשיפוץ עם חלונות ותריסי אלומיניום כהים, תמונה 5",
    "title": "חלונות ותריסים בחדר בשיפוץ",
    "category": "הצללה",
    "order": 11,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-horizontal-window-06.jpg",
    "alt": "חלון אלומיניום אופקי כהה בחדר בבית פרטי בשיפוץ, תמונה 6",
    "title": "חלון אופקי לפי מידה",
    "category": "מודרני",
    "order": 12,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-louver-detail-07.jpg",
    "alt": "תקריב של שלבי רפפה מאלומיניום בגוון כהה, תמונה 7",
    "title": "פרט רפפה מאלומיניום",
    "category": "הצללה",
    "order": 13,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-installation-room-09.jpg",
    "alt": "חלל בית פרטי בשיפוץ עם ויטרינות אלומיניום ועבודת התקנה, תמונה 8",
    "title": "התקנת ויטרינות בשטח",
    "category": "ביצוע / מפעל",
    "order": 14,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-louver-closeup-10.jpg",
    "alt": "חלון רפפה מאלומיניום כהה בתוך חדר בשיפוץ, תמונה 9",
    "title": "רפפה פנימית כהה",
    "category": "הצללה",
    "order": 15,
    "featured": false,
    "showOnHome": false
  }
]

export const missingImageNeeds = [
  "צילום מפעל או עמדת ייצור אמיתית מניצני עוז לחיזוק אזור \"שירותי מפעל\".",
  "צילום תקריב איכותי של מסילה, ידית או גמר צבע כדי להמחיש בקרת איכות."
]
