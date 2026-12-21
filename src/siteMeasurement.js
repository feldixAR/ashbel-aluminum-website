// Use the existing, cookieless Vercel Web Analytics property only on the live domain.
// Consent-based Google Analytics and marketing pixels remain disabled.
const intents = new Set(['general', 'quote_with_plans', 'planning_consultation'])

function isProduction() {
  return window.location.origin === 'https://www.alumashbel.co.il'
}

export function startSiteMeasurement() {
  if (!isProduction() || document.querySelector('[data-ashbel-measurement]')) return
  window.va ||= (...args) => (window.vaq ||= []).push(args)
  window.va('beforeSend', (event) => {
    if (event.type === 'event' && event.payload?.name !== 'whatsapp_click') return null
    const { origin, pathname } = new URL(event.url)
    return { ...event, url: origin + pathname }
  })
  const script = document.createElement('script')
  script.src = '/_vercel/insights/script.js'
  script.defer = true
  script.dataset.ashbelMeasurement = ''
  document.head.appendChild(script)
}

export function recordWhatsAppClick(intent) {
  if (!isProduction() || !intents.has(intent)) return
  window.va?.('event', { name: 'whatsapp_click', data: { intent } })
}
