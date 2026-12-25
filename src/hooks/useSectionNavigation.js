import { useEffect, useState } from 'react'
import { SECTION_IDS } from '../data/site'

// Native fragment links own scrolling and history. This hook only tracks position.
export default function useSectionNavigation() {
  const [activeSection, setActiveSection] = useState('home')
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    let frame = 0
    const update = () => {
      frame = 0
      const headerBottom = document.querySelector('.site-header').getBoundingClientRect().bottom
      const reached = sections.filter(
        (section) => section.getBoundingClientRect().top <= headerBottom + 40,
      )
      const atBottom =
        window.scrollY > 0 &&
        Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 2
      setActiveSection(atBottom ? 'contact' : (reached.at(-1)?.id ?? 'home'))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const followHash = (event) => {
      // Closing a project changes the query string, not the section. Keep the
      // dialog's restored focus on its trigger in that case.
      if (event?.oldURL && new URL(event.oldURL).hash === new URL(event.newURL).hash) return
      const id = window.location.hash.slice(1)
      if (!SECTION_IDS.includes(id)) return
      const target = document.getElementById(id)
      target?.focus({ preventScroll: true })
      target?.scrollIntoView({ block: 'start' })
    }
    followHash()
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', followHash)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', followHash)
    }
  }, [])
  return activeSection
}
