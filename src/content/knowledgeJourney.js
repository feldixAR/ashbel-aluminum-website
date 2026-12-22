export const guideSlugs = {
  "plans": "אחרי-שהתכנון-מוכן-כך-תוודאו-שהתכניות-שלכם-מתורגמות-לביצוע-אלומיניום-מדויק-ומקצועי",
  "quote": "איך-לבחור-קבלן-אלומיניום-לבית-הפרטי-שלכם",
  "shutters": "תריסים-ומנועים-חכמים-לבית-הפרטי-המדריך-לבחירה-נכונה",
  "glass": "מדריך-מקצועי-לבחירה-מדויקת-של-זכוכית-לכל-חלון-ופתח",
  "trades": "בונים-בית-פרטי-כך-תשלבו-את-כל-פתרונות-האלומיניום-בחבילה-אחת-וחסכונית",
  "finish": "גימור-וצבע-לאלומיניום"
}

export const nextGuide = {
  [guideSlugs.shutters]: guideSlugs.glass,
  [guideSlugs.glass]: guideSlugs.finish,
  [guideSlugs.finish]: guideSlugs.plans,
  [guideSlugs.plans]: guideSlugs.quote,
  [guideSlugs.quote]: guideSlugs.trades,
}
