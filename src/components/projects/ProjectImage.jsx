import { FiArrowUpRight } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'

export default function ProjectImage({ project, detailed = false }) {
  const { t } = useTranslation()
  const { photo } = project
  return (
    <figure
      className="project-image"
      data-print-credit={`${t('projectSection.illustration')} · ${photo.author} / Unsplash`}
    >
      <img
        src={photo.src}
        alt={t(`projects.items.${project.key}.imageAlt`)}
        width={photo.width ?? 1200}
        height={photo.height}
        loading={detailed ? 'eager' : 'lazy'}
        decoding="async"
      />
      <figcaption>
        {detailed ? (
          <>
            {t('projectSection.photoCredit')} ·{' '}
            <a href={photo.url} target="_blank" rel="noreferrer">
              {photo.author} / Unsplash <FiArrowUpRight aria-hidden="true" />
            </a>
          </>
        ) : (
          t('projectSection.illustration')
        )}
      </figcaption>
    </figure>
  )
}
