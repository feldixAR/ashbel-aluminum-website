import { familySeries } from './familySeries.js'

function entry(n, alias) {
  const { title, copy, details } = familySeries[n]
  return [n, title, copy, details.join(' '), alias]
}

export const families = [
  {
    id:'modern', slug:'סגנון-מודרני', title:'קלאסי', label:'BASIC',
    heading:'חלונות ודלתות בסגנון קלאסי',
    seoTitle:'חלונות אלומיניום וויטרינות הזזה בסגנון קלאסי | אשבל',
    text:'מערכות אלומיניום בעלות קווים ישרים ונקיים, המאפשרות שילוב חלונות, דלתות וויטרינות במגוון גדלים וסוגי פתיחה תוך שמירה על מראה אחיד.',
    entries:[
      entry(4500, 'modern-windows'),
      entry(7000, 'sliding-systems'),
      entry(9000, 'wide-vitrines'),
      entry(9200),
    ],
  },
  {
    id:'belgian', slug:'סגנון-כפרי-בלגי', title:'בלגי', label:'BELGIAN',
    heading:'חלונות ודלתות בסגנון בלגי',
    seoTitle:'חלונות בלגיים ודלתות אלומיניום בלגיות | אשבל',
    text:'פרופילים עדינים וחלוקות דקורטיביות בהשראת חלונות הברזל המסורתיים, בשילוב חלונות, דלתות וויטרינות.',
    entries:[
      entry(4300, 'belgian-doors'),
      entry(1700, 'belgian-windows'),
      entry(7300),
    ],
  },
  {
    id:'bauhaus', slug:'באוהאוס', title:'באוהאוס', label:'BAUHAUS',
    heading:'חלונות ודלתות בסגנון באוהאוס',
    seoTitle:'חלונות באוהאוס, ויטרינות ומערכות תרמיות | אשבל',
    text:'מערכות בעלות פרופילים צרים וקווים גאומטריים, המאפשרות שפה עיצובית אחידה מחלונות ועד ויטרינות גדולות.',
    entries:[
      entry(1600),
      entry(5600),
      entry(7600),
      entry(2600),
      entry(5800),
      entry(7800),
    ],
  },
  {
    id:'fine', slug:'פיין', title:'מינימליסטי', label:'FINE',
    heading:'חלונות וויטרינות בסגנון מינימליסטי',
    seoTitle:'חלונות מינימליסטיים וויטרינות הזזה FINE | אשבל',
    text:'מערכות המעניקות מקום מרכזי לאור הטבעי ולנוף באמצעות צמצום הנוכחות החזותית של הפרופילים.',
    entries:[
      entry(1400),
      entry(5400),
      entry(7400),
      entry(9400),
    ],
  }
]


export const stylePhotos = {
  belgian: { image: 'media/projects/courtyard-home/09-updated.webp', medium: 'media/projects/courtyard-home/09-updated-640.webp', width: 1448, height: 1086, position: '40% 43%' },
  modern: { image: 'media/projects/standalone/window-lower-fixed-panel.webp', width: 1302, height: 976, position: '50% 47%' },
  'combined-modern': { image: 'media/projects/petah-tikva/kitchen.webp', medium: 'media/projects/petah-tikva/kitchen-640.webp', width: 1151, height: 896, position: '50% 44%' },
}
