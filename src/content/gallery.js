export const galleryIntro = {
  "title": "תיק עבודות מהשטח",
  "text": "דוגמאות מהשטח: חלונות, ויטרינות, תריסים ופרטי גמר."
}

function projectPhotos(folder, photos) {
  return photos.map(([name, width, height, title, alt]) => ({
    image: `media/projects/${folder}/${name}.webp`,
    mediumImage: `media/projects/${folder}/${name}-640.webp`,
    width,
    height,
    title,
    alt,
  }))
}

export const petahTikvaProject = {
  title: 'בית פרטי בפתח תקווה',
  text: 'חלונות עם מסגרות כהות והצללה בסלון, במטבח, בחלל המדרגות ובחדר השינה.',
  photos: projectPhotos('petah-tikva', [
    ['living-dining', 1184, 848, 'חלונות בסלון ובפינת האוכל', 'סלון, פינת אוכל ומטבח בחלל פתוח עם חלונות בעלי מסגרות כהות'],
    ['kitchen-overview', 1152, 864, 'המטבח מזווית רחבה', 'מטבח עם אי וחלונות במסגרות כהות לאורך משטח העבודה'],
    ['dining', 1152, 884, 'חלונות ליד פינת האוכל', 'פינת אוכל לצד חלון עם מסגרת כהה ופתח רחב מאחורי וילון'],
    ['kitchen', 1151, 896, 'חלונות המטבח מקרוב', 'חלונות עם מסגרות כהות מעל משטח העבודה במטבח'],
    ['double-height-living', 927, 1120, 'חלונות בגבהים שונים בסלון', 'חלון גבוה ופתחים עם מסגרות כהות בסלון עם תקרה גבוהה'],
    ['stairwell', 891, 1152, 'חלון גבוה בחלל המדרגות', 'חלון צר וגבוה עם מסגרת כהה ליד גרם המדרגות'],
    ['upper-landing', 889, 1152, 'חלון במפלס העליון', 'חלון צר עם מסגרת כהה בקומה העליונה ליד גרם המדרגות'],
    ['bedroom', 1268, 800, 'חלונות צרים בחדר השינה', 'שני חלונות צרים עם מסגרות כהות משני צדי המיטה בחדר שינה'],
  ]),
}

export const courtyardHomeProject = {
  title: 'בית פרטי עם ויטרינה לחצר וחלון פינתי',
  text: 'מבט על הוויטרינה בסלון, החלון הפינתי בפינת האוכל והפתחים במטבח, בחדרים ובחלל המדרגות.',
  photos: projectPhotos('courtyard-home', [
    ["09", 1448, 1086, "ויטרינה בסלון ביציאה לחצר", "ויטרינה רחבה בסלון הפונה לחצר"],
    ["08", 1448, 1086, "חלון פינתי בפינת האוכל", "חלון פינתי הנראה מפינת האוכל"],
    ["10", 1448, 1086, "שני חלונות במטבח", "שני חלונות מעל משטח העבודה במטבח"],
    ["04", 1086, 1448, "פתח רחב עם הצללת שלבים", "פתח מזוגג רחב עם שלבי הצללה"],
    ["01", 1448, 1086, "פתחים בחדר השינה הראשי", "דלת ושני חלונות בחדר שינה"],
    ["05", 1448, 1086, "שני חלונות בחדר עם שתי מיטות", "שני חלונות בחדר שינה עם שתי מיטות"],
    ["06", 1448, 1086, "חלון בחדר שינה", "חלון יחיד בחדר שינה"],
    ["07", 1086, 1448, "חלון עם זכוכית חלבית בחדר הרחצה", "חלון עם זכוכית חלבית בחדר רחצה, משתקף גם במראה"],
    ["03", 1086, 1448, "חלון גבוה לצד המדרגות", "חלון גבוה וצר לצד גרם המדרגות"],
    ["02", 1086, 1448, "תקריב של החלון הגבוה", "חלון גבוה וצר בתקריב"],
  ]),
}

export const herzliyaRenovationProject = {
  title: 'בית בשיפוץ בהרצליה',
  text: 'מבט על חזית הבית, הוויטרינה עם ארגז התריס החיצוני וחלונות חדר הרחצה במהלך השיפוץ.',
  photos: projectPhotos('herzliya-renovation', [
    ['exterior', 1440, 1017, 'חזית הבית בשיפוץ', 'חזית בית לבנה בשיפוץ עם חלונות וויטרינות במסגרות כהות'],
    ['exterior-shutter-box', 1440, 979, 'ויטרינה עם ארגז תריס חיצוני', 'ויטרינה כהה רחבה וארגז תריס חיצוני בגוון חום מעליה'],
    ['bathroom-windows', 1100, 1440, 'חלונות צרים בחדר הרחצה', 'שני חלונות צרים עם מסגרות כהות בחדר רחצה במהלך שיפוץ'],
  ]),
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
