export const galleryIntro = {
  "title": "מהשטח",
  "text": "דוגמאות מהשטח: חלונות, ויטרינות, תריסים ופרטי גמר."
}

function projectPhotos(folder, photos) {
  return photos.map(([name, width, height, title, alt, detailCaption]) => ({
    image: `media/projects/${folder}/${name}.webp`,
    mediumImage: `media/projects/${folder}/${name}-640.webp`,
    width,
    height,
    title,
    alt,
    detailCaption,
  }))
}

export const petahTikvaProject = {
  title: 'בית פרטי בפתח תקווה',
  text: 'חלונות במסגרות כהות עם צלונים במטבח, חלון גבוה בחלל המדרגות ושני חלונות צרים בחדר השינה.',
  photos: projectPhotos('petah-tikva', [
    ['living-dining', 1184, 848, 'חלונות בסלון ובפינת האוכל', 'סלון, פינת אוכל ומטבח בחלל פתוח עם חלונות בעלי מסגרות כהות'],
    ['kitchen-overview', 1152, 864, 'המטבח מזווית רחבה', 'מטבח עם אי וחלונות במסגרות כהות לאורך משטח העבודה'],
    ['dining', 1152, 884, 'חלונות ליד פינת האוכל', 'פינת אוכל לצד חלון עם מסגרת כהה ופתח רחב מאחורי וילון'],
    ['kitchen', 1151, 896, 'חלונות המטבח מקרוב', 'חלונות עם מסגרות כהות מעל משטח העבודה במטבח', 'חלונות מטבח במסגרות כהות עם צלונים'],
    ['double-height-living', 927, 1120, 'חלונות בגבהים שונים בסלון', 'חלון גבוה ופתחים עם מסגרות כהות בסלון עם תקרה גבוהה'],
    ['stairwell', 891, 1152, 'חלון גבוה בחלל המדרגות', 'חלון צר וגבוה עם מסגרת כהה ליד גרם המדרגות', 'חלון אנכי גבוה בחלל המדרגות'],
    ['upper-landing', 889, 1152, 'חלון במפלס העליון', 'חלון צר עם מסגרת כהה בקומה העליונה ליד גרם המדרגות'],
    ['bedroom', 1268, 800, 'חלונות צרים בחדר השינה', 'שני חלונות צרים עם מסגרות כהות משני צדי המיטה בחדר שינה', 'שני חלונות צרים בחדר השינה'],
  ]),
}

export const courtyardHomeProject = {
  title: 'בית פרטי עם פרופיל בלגי',
  text: 'ויטרינה רחבה עם חלוקה עליונה ביציאה לחצר, חלון פינתי בפינת האוכל וחלון עם זכוכית חלבית בחדר הרחצה.',
  photos: projectPhotos('courtyard-home', [
    ["09-updated", 1448, 1086, "ויטרינה בסלון ביציאה לחצר", "ויטרינה רחבה בסלון הפונה לחצר", "ויטרינה לחצר עם שני קבועים"],
    ["08", 1448, 1086, "חלון פינתי בפינת האוכל", "חלון פינתי הנראה מפינת האוכל", "חלון פינתי במסגרות כהות"],
    ["10", 1448, 1086, "שני חלונות במטבח", "שני חלונות מעל משטח העבודה במטבח"],
    ["04", 1086, 1448, "פתח רחב עם הצללת שלבים", "פתח מזוגג רחב עם שלבי הצללה"],
    ["main-bedroom-2", 1440, 990, "פתחים בחדר השינה הראשי", "דלת ושני חלונות בחדר שינה"],
    ["05-updated", 1448, 1086, "שני חלונות בחדר עם שתי מיטות", "שני חלונות בחדר שינה עם שתי מיטות", "מונובלוק בלגי עם תריסי גלילה"],
    ["06", 1448, 1086, "חלון בחדר שינה", "חלון יחיד בחדר שינה"],
    ["07", 1086, 1448, "חלון עם זכוכית חלבית בחדר הרחצה", "חלון עם זכוכית חלבית בחדר רחצה, משתקף גם במראה", "חלון עם זכוכית חלבית בחדר הרחצה"],
    ["03", 1086, 1448, "חלון גבוה לצד המדרגות", "חלון גבוה וצר לצד גרם המדרגות"],
    ["stair-window-2", 1047, 1397, "תקריב של החלון הגבוה", "חלון גבוה וצר בתקריב"],
  ]),
}

export const herzliyaRenovationProject = {
  title: 'בית בשיפוץ בהרצליה',
  text: 'ויטרינה עם ארגז תריס חיצוני, חלון אופקי רחב ושני חלונות צרים בחדר הרחצה.',
  photos: [
    {"image": "media/site/herzliya-updated-facade.jpg", "width": 1536, "height": 1024, "title": "חזית הבית בשיפוץ", "alt": "חזית בית לבנה עם חלונות, ויטרינות ותריסים חומים"},
    ...projectPhotos('herzliya-renovation', [
    ['exterior-shutter-box', 1440, 979, 'ויטרינה עם ארגז תריס חיצוני', 'ויטרינה כהה רחבה וארגז תריס חיצוני בגוון חום מעליה', 'ויטרינה עם ארגז תריס חיצוני'],
    ['bathroom-windows', 1100, 1440, 'חלונות צרים בחדר הרחצה', 'שני חלונות צרים עם מסגרות כהות בחדר רחצה במהלך שיפוץ', 'שני חלונות אנכיים בחדר הרחצה'],
    ]),
    {"image": "media/site/herzliya-installers-interior.jpg", "width": 864, "height": 1152, "title": "התקנת ויטרינה", "alt": "שני מתקינים עובדים על משקוף ויטרינה בבית בהרצליה"},
    {"image": "media/projects/herzliya-pituach/herzliya-pituach-interior-vitrine-02-light.webp", "width": 1586, "height": 992, "title": "ויטרינה מהחלל המרכזי", "alt": "ויטרינה רחבה לחצר במבט מתוך הבית במהלך השיפוץ"},
    {"image": "media/projects/herzliya-pituach/herzliya-pituach-horizontal-window-06-light.webp", "width": 1586, "height": 992, "title": "חלונות אופקיים", "alt": "חלון אופקי במסגרות כהות לצד חלון נוסף במהלך השיפוץ", "detailCaption": "חלון אופקי רחב במסגרות כהות"},
    {"image": "media/site/herzliya-updated-shutters-room.jpg", "width": 1586, "height": 992, "title": "חלונות ותריסים מתוך הבית", "alt": "חלונות וויטרינה עם תריסים בחדר במהלך השיפוץ"},
    {"image": "media/site/herzliya-frosted-window.jpg", "width": 1079, "height": 1457, "title": "חלון עם זכוכית חלבית", "alt": "חלון פתוח עם זכוכית חלבית בחדר רחצה"},
    {"image": "media/site/herzliya-side-sliding-vitrine.jpg", "width": 1122, "height": 1402, "title": "ויטרינת הזזה", "alt": "ויטרינת הזזה חומה במבט מבחוץ"},
    {"image": "media/projects/herzliya-pituach/herzliya-pituach-shutter-front-04.jpg", "width": 1600, "height": 1050, "title": "תריס גלילה בחזית", "alt": "תריס גלילה חום בחזית עם ארגז גלוי מעליו"},
  ],
}

export const sharonPrivateHomeProject = {
  title: 'בית פרטי בשרון',
  text: 'ויטרינה רחבה לחצר, חלונות ודלת יציאה במטבח, חלון צר בכניסה וחלונות בחדרי הבית. פרופילים בגוון בהיר עם חלוקות זכוכית.',
  photos: projectPhotos('sharon-private-home', [
    ["living-vitrine", 1448, 1086, "ויטרינה בסלון ביציאה לחצר", "ויטרינה בגוון בהיר עם חלוקת פרופילים בסלון הפונה לחצר"],
    ["kitchen-window-door", 1448, 1086, "חלון מטבח ודלת יציאה", "חלון מטבח רחב ודלת מזוגגת בגוון בהיר עם חלוקת פרופילים"],
    ["kitchen-dining", 1448, 1086, "חלונות במטבח ובפינת האוכל", "חלון רחב מעל משטח המטבח וחלון בפינת האוכל לצד האי"],
    ["corner-glazing", 1086, 1448, "ויטרינה וחלון צד", "מבט אלכסוני על הוויטרינה וחלון צד צר ליד מדרגות הבית"],
    ["entrance-window", 1086, 1448, "חלון לצד דלת הכניסה", "חלון צר וגבוה עם חלוקה לארבעה חלקים לצד דלת הכניסה"],
    ["playroom-window", 1086, 1448, "חלון חדר המשחקים", "חלון אלומיניום בהיר בחדר המשחקים עם חלוקת זיגוג ומבט לגינה"],
    ["bathroom-window", 1086, 1448, "חלון חדר הרחצה", "חלון עם פרופילים בהירים וזכוכית חלבית בחדר הרחצה"],
  ]),
}

export const galleryItems = [
  {"image": "media/projects/standalone/roller-shutter-recessed-stone.webp", "galleryCaption": "תריס גלילה", "galleryTone": ["#6f685e", "#787266"], "alt": "תריס גלילה כהה במפתח גבוה בחזית אבן עם חיפוי עליון בגוון עץ", "title": "תריס גלילה בתוך מפתח בחזית אבן", "category": "תריסים והצללה", "order": 71, "width": 1053, "height": 1404, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/black-glazed-door-sidelight.webp", "galleryCaption": "דלת עם צד מזוגג", "galleryTone": ["#5e6e5d", "#6d6d5c"], "alt": "דלת אלומיניום כהה עם זכוכית ולצידה מקטע זכוכית צר", "title": "דלת עם פס זכוכית צר לצידה", "category": "דלתות וזכוכית", "order": 72, "width": 878, "height": 1440, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/light-window-divisions.webp", "galleryCaption": "חלון", "galleryTone": ["#7f776a", "#7a7367"], "alt": "חלון בהיר עם חלוקה אנכית ופס זכוכית בחלק התחתון", "title": "חלון בהיר עם חלוקת פרופילים", "category": "חלונות", "order": 76, "width": 1149, "height": 1086, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/white-door-garden-glazing.webp", "galleryCaption": "דלת יציאה לגינה", "galleryTone": ["#787a67", "#69797d"], "alt": "שתי כנפיים מזוגגות במסגרות לבנות מול החצר", "title": "דלתות אלומיניום לבנות לחצר", "category": "דלתות וזכוכית", "order": 77, "width": 1075, "height": 1332, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/wide-white-window-garden.webp", "galleryCaption": "חלון רחב", "galleryTone": ["#7f7969", "#80776b"], "alt": "חלון לבן אופקי בחדר עם מבט לעצים בגינה", "title": "חלון לבן רחב מול הגינה", "category": "חלונות", "order": 79, "width": 1440, "height": 810, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/window-lower-fixed-panel.webp", "galleryCaption": "חלון עם קבוע תחתון", "galleryTone": ["#6a6959", "#696656"], "alt": "חלון עם חלק מזוגג תחתון קבוע ומבט לגינה בחלק העליון", "title": "חלון עם קבוע תחתון", "category": "חלונות", "order": 80, "width": 1302, "height": 976, "featured": false, "showOnHome": false},

  {"image": "media/projects/standalone/paired-roller-shutters.webp", "galleryCaption": "תריסי גלילה", "galleryTone": ["#5f6a73", "#5f6b76"], "alt": "שני תריסי גלילה כהים בחלונות אופקיים בחזית בהירה", "title": "שני תריסי גלילה בחזית", "category": "תריסים והצללה", "order": 55, "width": 1440, "height": 1080, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/wide-window-grid.webp", "galleryCaption": "חלון עם חלוקה פנימית", "galleryTone": ["#5b6c68", "#5d6e6f"], "alt": "חלון עם מסגרות כהות וחלוקה פנימית מול נוף פתוח", "title": "חלון רחב בחלוקת פרופילים", "category": "חלונות", "order": 56, "width": 811, "height": 1440, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/balcony-door-with-side-window.webp", "galleryCaption": "דלת יציאה לצד חלון", "galleryTone": ["#656555", "#626053"], "alt": "דלת מזוגגת כהה ולצדה חלון בחלוקת פרופילים", "title": "דלת יציאה לצד חלון", "category": "דלתות וזכוכית", "order": 57, "width": 671, "height": 1440, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/roller-shutter-stone-facade.webp", "galleryCaption": "תריס גלילה בחזית", "galleryTone": ["#656f78", "#7f7361"], "alt": "תריס גלילה כהה בחזית אבן ליד חיפוי בגוון עץ", "title": "תריס גלילה בחזית אבן", "category": "תריסים והצללה", "order": 58, "width": 1049, "height": 1399, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/white-glazed-doors.webp", "galleryCaption": "ויטרינה עם חלוקת פרופילים", "galleryTone": ["#8b7c65", "#967d5d"], "alt": "דלתות אלומיניום לבנות עם זכוכית וחלוקה פנימית", "title": "דלתות מזוגגות במסגרות לבנות", "category": "דלתות וזכוכית", "order": 59, "width": 827, "height": 1440, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/grid-glazing-corner.webp", "galleryCaption": "דלת מזוגגת וחלון צד", "galleryTone": ["#726960", "#676376"], "alt": "שני פתחים מזוגגים עם חלוקת ריבועים במסגרות כהות בפינת חדר", "title": "זיגוג בחלוקת ריבועים בפינת החדר", "category": "דלתות וזכוכית", "order": 60, "width": 829, "height": 1440, "featured": false, "showOnHome": false},
  {"image": "media/projects/sage-frame-living-room.webp", "galleryCaption": "חלונות לצד ויטרינה", "galleryTone": ["#6d6552", "#6b645b"], "alt": "חלונות במסגרות בגוון מרווה ליד ויטרינה בחלל מגורים", "title": "חלונות וויטרינה בגוון מרווה", "width": 1448, "height": 1086, "category": "ויטרינות והזזה", "order": 43, "featured": false, "showOnHome": false},

  {"image": "media/projects/standalone/tall-window-balcony-mocha.webp", "galleryCaption": "חלון לצד דלת מרפסת", "galleryTone": ["#796757", "#bfa991"], "alt": "חלון גבוה ודלת למרפסת בפינת החדר, עם מסגרות בגוון מוקה", "title": "חלון גבוה לצד דלת מרפסת", "category": "חלונות", "order": 22, "width": 941, "height": 1671, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/white-sliding-balcony.webp", "galleryCaption": "ויטרינה למרפסת", "galleryTone": ["#7c7868", "#7f7e6b"], "alt": "ויטרינה עם שתי כנפיים במסגרות לבנות והמשקוף מעל היציאה למרפסת", "title": "ויטרינת הזזה לבנה למרפסת", "category": "ויטרינות והזזה", "order": 23, "width": 1080, "height": 1440, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/narrow-frosted-facade.webp", "galleryCaption": "פתח צר עם זכוכית חלבית", "galleryTone": ["#7e6d55", "#8f7a57"], "alt": "פתח צר עם זכוכית חלבית ומסגרת כהה בחזית אבן בהירה", "title": "פתח מזוגג צר בחזית אבן", "category": "חלונות", "order": 24, "width": 1080, "height": 1440, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/square-pattern-glazing.webp", "galleryCaption": "פתח מזוגג בחלוקת ריבועים", "galleryTone": ["#7a6856", "#806a53"], "alt": "פתח גבוה עם מסגרת שחורה המחלקת את הזכוכית לריבועים בקיר לבנים", "title": "פתח מזוגג בחלוקת ריבועים", "category": "דלתות וזכוכית", "order": 25, "width": 1080, "height": 1440, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/white-textured-glass-door.webp", "galleryCaption": "דלת עם זכוכית חלבית", "galleryTone": ["#858170", "#908169"], "alt": "דלת אלומיניום לבנה עם חלקי זכוכית חלבית", "title": "דלת לבנה עם זכוכית חלבית", "category": "דלתות וזכוכית", "order": 26, "width": 810, "height": 1440, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/roller-shutters-stone-wall.webp", "galleryCaption": "תריסי גלילה בחזית אבן", "galleryTone": ["#635b54", "#645c55"], "alt": "תריסי גלילה כהים בפתחים ברוחבים שונים בחזית אבן בהירה", "title": "תריסי גלילה בחזית אבן", "category": "תריסים והצללה", "order": 27, "width": 1440, "height": 1080, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/roller-shutters-white-wall.webp", "galleryCaption": "תריסים בחלון ובפתח גבוה", "galleryTone": ["#5f6870", "#5d676e"], "alt": "תריסי גלילה כהים בחלון ובפתח גבוה בחזית בהירה", "title": "תריסים בחלון ובפתח גבוה", "category": "תריסים והצללה", "order": 28, "width": 1440, "height": 1080, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/corner-wide-glazing.webp", "galleryCaption": "ויטרינות בפינת הסלון", "galleryTone": ["#5f6f7e", "#616e74"], "alt": "שני פתחים מזוגגים רחבים במסגרות כהות משני צדדי פינת החדר", "title": "ויטרינות גדולות בפינת החדר", "category": "ויטרינות והזזה", "order": 34, "width": 1440, "height": 810, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/vitrine-top-shading.webp", "galleryCaption": "ויטרינה עם הצללה עליונה", "galleryTone": ["#847557", "#84785f"], "alt": "ויטרינה בגוון כהה עם שלבי הצללה במקטע העליון", "title": "ויטרינה עם הצללה בחלק העליון", "category": "ויטרינות והזזה", "order": 37, "width": 1440, "height": 1080, "featured": false, "showOnHome": false},
  {"image": "media/site/geometric-door-frosted.jpg", "galleryCaption": "דלת עם חלוקה גאומטרית", "galleryTone": ["#716552", "#645d4f"], "alt": "דלת כניסה כהה עם זכוכית וחלוקה אלכסונית", "title": "דלת כניסה עם חלוקה גאומטרית", "category": "דלתות וזכוכית", "order": 38, "width": 864, "height": 1152, "featured": false, "showOnHome": false},
  {"image": "media/projects/standalone/wide-window-covered-balcony.webp", "galleryCaption": "חלון למרפסת מקורה", "galleryTone": ["#7a6d62", "#627374"], "alt": "חלון אופקי רחב במסגרות כהות לאורך מרפסת מקורה", "title": "חלון רחב מול מרפסת מקורה", "category": "חלונות", "order": 40, "width": 810, "height": 1440, "featured": false, "showOnHome": false},

  {
    image: 'media/projects/home-step-04-tilt-window.webp',
    "galleryCaption": "חלון קיפ", "galleryTone": ["#746657", "#6e695d"],
    alt: 'חלון קיפ פתוח עם מסגרת כהה וזכוכית חלבית',
    title: 'חלון קיפ והפרזול',
    category: 'חלונות',
    order: 0,
    featured: false,
    showOnHome: false,
  },
  {
    "image": "media/site/wide-openings-natural-trees.jpg",
    "galleryCaption": "ויטרינות לאורך החלל", "galleryTone": ["#706b5f", "#7e7267"],
    "width": 1672, "height": 941,
    "alt": "ויטרינות אלומיניום כהות במפתח רחב בבית פרטי",
    "title": "ויטרינות אלומיניום במפתחים רחבים",
    "category": "ויטרינות והזזה",
    "order": 1,
    "featured": true,
    "showOnHome": true
  },
  {
    "image": "media/projects/glazed-double-door.webp",
    "galleryCaption": "דלת כפולה עם צדדים מזוגגים", "galleryTone": ["#707663", "#6e7764"],
    "alt": "דלת ציר לבנה עם שתי כנפיים וזיגוג בצדדים",
    "title": "דלת כפולה עם זיגוג בצדדים", "width": 1086, "height": 1448,
    "category": "דלתות וזכוכית",
    "order": 2,
    "featured": true,
    "showOnHome": true
  },
  {
    "image": "media/projects/sliding-vitrine-balcony.webp",
    "galleryCaption": "ויטרינה ביציאה למרפסת", "galleryTone": ["#777064", "#746b61"],
    "alt": "ויטרינת הזזה כהה ביציאה למרפסת",
    "title": "ויטרינת הזזה ביציאה למרפסת",
    "category": "ויטרינות והזזה",
    "order": 3,
    "featured": true,
    "showOnHome": true
  },
  {
    "image": "media/projects/ribbed-glass-door.webp",
    "galleryCaption": "דלת עם זכוכית מחורצת", "galleryTone": ["#6b6b5b", "#716d60"],
    "alt": "דלת אלומיניום שחורה עם זכוכית מחורצת",
    "title": "דלת אלומיניום עם זכוכית מחורצת",
    "category": "דלתות וזכוכית",
    "order": 5,
    "featured": false,
    "showOnHome": true
  },
  {
    "image": "media/projects/belgian-partition-bronze.webp",
    "galleryCaption": "מחיצה מזוגגת", "galleryTone": ["#7c7368", "#5d6e5e"],
    "alt": "מחיצת אלומיניום בגוון ברונזה בסגנון בלגי",
    "title": "מחיצת אלומיניום בסגנון בלגי", "width": 1448, "height": 1086,
    "category": "דלתות וזכוכית",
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
    "galleryCaption": "חלון צר עם קבוע תחתון", "galleryTone": ["#796e60", "#7c7163"],
    "alt": "חלון אלומיניום צר בגוון אנתרציט בקיר אבן",
    "title": "חלון צר בקיר אבן",
    "category": "חלונות",
    "order": 8,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-interior-vitrine-02-light.webp",
    "alt": "ויטרינת אלומיניום כהה בחלל בית פרטי בשיפוץ",
    "title": "ויטרינות בבית פרטי בשיפוץ",
    "category": "מודרני",
    "order": 8.2,
    "featured": true,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-vitrine-shutters-03.jpg",
    "alt": "ויטרינת אלומיניום ותריסים חומים בחזית בית פרטי",
    "title": "ויטרינות ותריסים בפרויקט בביצוע",
    "category": "הצללה",
    "order": 8.3,
    "featured": true,
    "showOnHome": false
  },
  {
    "image": "media/site/herzliya-updated-facade.jpg",
    "alt": "חזית בית פרטי בשיפוץ עם ויטרינות ותריסי אלומיניום כהים",
    "title": "ויטרינות ותריסים בבית בשיפוץ",
    "category": "ביצוע / מפעל",
    "order": 9,
    "featured": true,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-shutter-front-04.jpg",
    "alt": "תריס אלומיניום חום עם שלבים אופקיים בחזית בית",
    "title": "תריסי אלומיניום בחזית",
    "category": "הצללה",
    "order": 10,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/site/herzliya-updated-shutters-room.jpg",
    "alt": "חדר בשיפוץ עם חלונות ותריסי אלומיניום כהים",
    "title": "חלונות ותריסים בחדר בשיפוץ",
    "category": "הצללה",
    "order": 11,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-horizontal-window-06-light.webp",
    "alt": "חלון אלומיניום אופקי כהה בחדר בבית פרטי בשיפוץ",
    "title": "חלון אופקי לפי מידה",
    "category": "מודרני",
    "order": 12,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/site/herzliya-open-louvers-detail.jpg",
    "galleryCaption": "רפפות פתוחות", "galleryTone": ["#696359", "#5a5549"],
    "width": 1152, "height": 864,
    "alt": "תקריב של שלבי רפפה מאלומיניום בגוון כהה",
    "title": "רפפה מאלומיניום במצב פתוח",
    "category": "תריסים והצללה",
    "order": 13,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-installation-room-09.jpg",
    "alt": "חלל בית פרטי בשיפוץ עם ויטרינות אלומיניום ועבודת התקנה",
    "title": "התקנת ויטרינות בשטח",
    "category": "ביצוע / מפעל",
    "order": 14,
    "featured": false,
    "showOnHome": false
  },
  {
    "image": "media/projects/herzliya-pituach/herzliya-pituach-louver-closeup-10.jpg",
    "alt": "חלון רפפה מאלומיניום כהה בתוך חדר בשיפוץ",
    "title": "רפפה פנימית כהה",
    "category": "הצללה",
    "order": 15,
    "featured": false,
    "showOnHome": false
  }
]

export const missingImageNeeds = [
  "צילום מפעל או עמדת ייצור אמיתית לחיזוק אזור \"שירותי מפעל\".",
  "צילום תקריב איכותי של מסילה, ידית או גמר צבע כדי להמחיש בקרת איכות."
]
