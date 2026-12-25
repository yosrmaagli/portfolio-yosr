function normalize(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function matchesProject(project, { category, query, skill }, t) {
  if (category !== 'all' && !project.categories.includes(category)) return false
  if (skill && !project.skillIds.includes(skill)) return false
  const searchable = normalize(
    [
      t(project.titleKey),
      t(project.shortHtmlKey),
      t(project.longHtmlKey),
      String(project.year),
      ...project.technologies,
      ...t(`projects.items.${project.key}.chips`, { returnObjects: true }),
    ]
      .join(' ')
      .replace(/<[^>]*>/g, ' '),
  )
  return normalize(query)
    .trim()
    .split(/\s+/)
    .every((term) => searchable.includes(term))
}
