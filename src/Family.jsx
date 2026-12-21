import Opening, { Configuration } from './Opening'
import { families } from './content/families'
import { href, routes } from './content/siteInfo'
import { seriesSpecs, recommendedFinishSamples, belgianFinishSamples } from './content/seriesSpecs'
import './Family.css'

const guide = href(routes.knowledge + '/סדרות-קליל-לפי-פתח')
export function FamilyMenu({ current, compact = false }) {
  return <nav className={'af-menu' + (compact ? ' af-compact' : '')} aria-label="בחירה לפי סגנון">
    {families.filter(f => f.id !== current).map(f => <a key={f.id} href={href(routes.systems + '/' + f.slug)}>
      {!compact && <Opening n={f.entries[f.id === 'fine' ? 3 : 1][0]} />}
      <span>{f.title} <bdi>{f.label}</bdi></span><span aria-hidden="true">←</span>
    </a>)}
  </nav>
}

export function FamilyPage({ family }) {
  const palette = family.id === 'belgian' ? belgianFinishSamples : recommendedFinishSamples
  return <article className="af-page">
    <header className="af-width af-intro">
      <a href={href(routes.systems)}>מוצרים / חלונות ודלתות</a>
      <div><h1>{family.heading}</h1><bdi>{family.label}</bdi></div>
      <p>{family.text}</p>
      <nav aria-label="מעבר לסדרה">{family.entries.map(([n])=><a href={'#series-'+n} key={n}>{n}</a>)}</nav>
    </header>
    {family.entries.map(([n,title,copy,detail,anchor])=><section key={n} className="af-row" id={'series-'+n}>
      <div className="af-width af-grid" id={anchor}>
        <h2><bdi>{n}</bdi>{title}</h2>
        <figure>
          <span>חזית</span><Opening n={n}/><span>מבט על</span>
          <figcaption><Configuration n={n} /> · להמחשה בלבד</figcaption>
        </figure>
        <div className="af-copy">
          <p>{copy}</p>
          <details>
            <summary>פרטי הסדרה</summary>
            <p>{detail}</p>
            {seriesSpecs[n] && <a href={guide+'#klil-'+n}>זיגוג ופרזול במדריך קליל ←</a>}
          </details>
        </div>
      </div>
    </section>)}
    <div className="af-width af-more">
      <h2>בחירת גוון וגימור</h2>
      <p>הגוונים להמחשה. לפני ההזמנה בודקים דוגמת צבע פיזית ואת זמינות הגימור בסדרה שבחרתם.</p>
      <ul>{palette.map(c=><li key={c.code}><i style={{backgroundColor:c.tone}}/>{c.name} <bdi>{c.code}</bdi></li>)}</ul>
      {family.id === 'belgian' && <details id="indoor-partitions"><summary>מחיצות פנים בסגנון בלגי</summary><p>בין חלל המגורים לחדר עבודה אפשר לשלב מחיצת אלומיניום וזכוכית. את החלוקות וסוג הזכוכית בוחרים לפי הצורך באור ובפרטיות.</p></details>}
      <div className="af-links"><a href={href(routes.projects)}>עבודות לדוגמה ←</a><a href={guide}>מדריך סדרות קליל ←</a><a href={href(routes.knowledge+'/גימור-וצבע-לאלומיניום')}>מדריך גימורים ←</a></div>
      <h2>סגנונות נוספים</h2>
      <FamilyMenu current={family.id} compact />
    </div>
  </article>
}
