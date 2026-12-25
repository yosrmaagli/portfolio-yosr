import { useEffect, useState } from 'react'
import { projects } from '../data/projectsData'

function projectFromLocation() {
  const id = new URLSearchParams(window.location.search).get('project')
  // Older links pointed to a combined weather station and robot case study.
  const projectId = id === 'weather-robot' ? 'weather-station' : id
  return projects.find((project) => project.id === projectId) ?? null
}

export function projectLink(project) {
  const url = new URL(window.location.href)
  url.searchParams.set('project', project.id)
  url.hash = 'projects'
  return `${url.pathname}${url.search}${url.hash}`
}

export default function useProjectDetails() {
  const [details, setDetails] = useState(() => {
    const project = projectFromLocation()
    return { project, isOpen: Boolean(project) }
  })
  useEffect(() => {
    const sync = () => {
      const project = projectFromLocation()
      // Keep the dialog mounted through its exit so focus is restored after
      // the browser finishes restoring the previous history entry.
      setDetails((previous) => ({ project: project ?? previous.project, isOpen: Boolean(project) }))
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const openProject = (event, selected) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return
    event.preventDefault()
    window.history.pushState(
      { ...window.history.state, portfolioProject: true },
      '',
      projectLink(selected),
    )
    setDetails({ project: selected, isOpen: true })
  }
  const closeProject = () => {
    if (window.history.state?.portfolioProject) {
      window.history.back()
    } else {
      const url = new URL(window.location.href)
      url.searchParams.delete('project')
      window.history.replaceState(
        window.history.state,
        '',
        `${url.pathname}${url.search}${url.hash}`,
      )
      setDetails((previous) => ({ ...previous, isOpen: false }))
    }
  }
  return { ...details, openProject, closeProject }
}
