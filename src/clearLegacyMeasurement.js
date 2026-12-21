// Clear only the retired analytics preference and cookies on the public site.
export function clearLegacyMeasurement() {
  if (location.hostname !== 'www.alumashbel.co.il' || location.protocol !== 'https:') return
  try {
    localStorage.removeItem('ashbel.ga.consent.v1')
  } catch {
    // Browsers can deny storage access.
  }
  const retiredCookies = ['_ga', '_ga_JVV6FXKZLC']
  for (const name of retiredCookies) {
    if (!document.cookie.split(';').some((entry) => entry.trimStart().startsWith(name + '='))) continue
    for (const domain of ['', '; Domain=alumashbel.co.il', '; Domain=www.alumashbel.co.il']) {
      document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax' + domain
    }
  }
}
