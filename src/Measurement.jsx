import { useEffect, useState } from 'react'
import './Measurement.css'

const id = 'G-JVV6FXKZLC'
const key = 'ashbel.ga.consent.v1'
const production = () => location.hostname === 'www.alumashbel.co.il' && location.protocol === 'https:'
let started = false

function preference() {
  try { return localStorage.getItem(key) } catch { return null }
}

function tag() {
  window.dataLayer.push(arguments)
}

function measureContact(event) {
  const link = event.target.closest?.('a[href]')
  if (!link || event.defaultPrevented || !event.isTrusted) return
  const name = link.protocol === 'tel:' ? 'phone_click'
    : link.protocol === 'mailto:' ? 'email_click'
    : link.hostname === 'wa.me' ? 'whatsapp_click' : null
  if (name) tag('event', name, { send_to: id, transport_type: 'beacon' })
}

function start() {
  if (started || !production()) return
  started = true
  window.dataLayer = window.dataLayer || []
  window.gtag = tag
  tag('consent', 'default', {
    analytics_storage: 'granted', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied',
  })
  tag('js', new Date())
  tag('config', id, {
    allow_google_signals: false, allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer.split(/[?#]/)[0],
  })
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
  document.head.append(script)
  document.addEventListener('click', measureContact)
}

function stop() {
  if (started) {
    window['ga-disable-' + id] = true
    document.removeEventListener('click', measureContact)
    tag('consent', 'update', { analytics_storage: 'denied' })
  }
  for (const name of ['_ga', '_ga_' + id.slice(2)]) {
    for (const domain of ['', '; Domain=alumashbel.co.il']) {
      document.cookie = name + '=; Max-Age=0; Path=/' + domain
    }
  }
  if (started) location.reload()
}

export default function Measurement() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!production()) return
    function sync() {
      const saved = preference()
      setOpen(saved !== 'yes' && saved !== 'no')
      if (saved === 'yes') start()
      else if (started) stop()
    }
    sync()
    const changed = e => { if (e.key === key || e.key === null) sync() }
    window.addEventListener('storage', changed)
    window.addEventListener('pageshow', sync)
    return () => {
      window.removeEventListener('storage', changed)
      window.removeEventListener('pageshow', sync)
    }
  }, [])
  function choose(value) {
    try { localStorage.setItem(key, value) } catch { /* Current page only */ }
    setOpen(false)
    if (value === 'yes') start()
    else stop()
  }
  return <>
    <button type="button" className="ga-settings" aria-expanded={open} onClick={() => setOpen(!open)}>הגדרות מדידה</button>
    {open && <aside className="ga-choice" aria-label="העדפות מדידה באתר">
      <p>לאפשר ל־Google Analytics להשתמש בעוגיות למדידת צפיות, זמן שהייה ולחיצות על כפתורי קשר? אפשר לשנות את הבחירה בתחתית האתר.</p>
      <div>
        <button type="button" onClick={() => choose('yes')}>אישור</button>
        <button type="button" onClick={() => choose('no')}>לא תודה</button>
      </div>
    </aside>}
  </>
}
