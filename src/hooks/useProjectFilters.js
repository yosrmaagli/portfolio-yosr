import { useEffect, useState } from 'react'
import { skills } from '../data/skillsData'

export const projectCategories = ['all', 'monitoring', 'control']

function readFilters() {
  const params = new URLSearchParams(window.location.search)
  const category = params.get('category')
  const skill = params.get('skill')
  return {
    category: projectCategories.includes(category) ? category : 'all',
    query: (params.get('q') ?? '').slice(0, 120),
    skill: skills.some((item) => item.id === skill) ? skill : '',
  }
}

export default function useProjectFilters() {
  const [filters, setFilters] = useState(readFilters)
  useEffect(() => {
    const sync = () => setFilters(readFilters())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const updateFilters = (patch) => {
    const next = { ...filters, ...patch }
    const url = new URL(window.location.href)
    for (const [key, value] of Object.entries({
      category: next.category === 'all' ? '' : next.category,
      q: next.query,
      skill: next.skill,
    })) {
      if (value) url.searchParams.set(key, value)
      else url.searchParams.delete(key)
    }
    // Typing should not create a browser-history entry for every keystroke.
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`)
    setFilters(next)
  }

  return { ...filters, updateFilters }
}
