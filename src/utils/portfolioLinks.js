export function portfolioLink(parameters = {}, section = 'projects') {
  const url = new URL(window.location.href)
  url.search = ''
  const language = document.documentElement.lang
  url.searchParams.set('lang', language === 'fr' ? 'fr' : 'en')
  for (const [key, value] of Object.entries(parameters)) {
    if (value) url.searchParams.set(key, value)
  }
  url.hash = section
  return `${url.pathname}${url.search}${url.hash}`
}

export function shareProjectUrl(project, language) {
  const url = new URL(window.location.href)
  url.search = ''
  url.searchParams.set('project', project.id)
  url.searchParams.set('lang', language === 'fr' ? 'fr' : 'en')
  url.hash = 'projects'
  return url.href
}
