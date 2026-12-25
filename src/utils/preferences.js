const supportedLanguages = ['en', 'fr']

export function readLanguage() {
  const sharedLanguage = new URLSearchParams(window.location.search).get('lang')
  if (supportedLanguages.includes(sharedLanguage)) return sharedLanguage
  try {
    const saved = localStorage.getItem('lang')?.split('-')[0]
    if (supportedLanguages.includes(saved)) return saved
  } catch {
    // Preferences are optional when the browser blocks storage.
  }
  const browserLanguage = navigator.language?.split('-')[0]
  return supportedLanguages.includes(browserLanguage) ? browserLanguage : 'en'
}

export function saveLanguage(language) {
  const url = new URL(window.location.href)
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', language)
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`)
  }
  try {
    localStorage.setItem('lang', language)
  } catch {
    // The selection still works for the current visit.
  }
}
