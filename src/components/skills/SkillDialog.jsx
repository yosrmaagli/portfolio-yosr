import { useRef } from 'react'
import {
  Button,
  Heading,
  Link,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Stack,
  Text,
} from '@chakra-ui/react'
import { FiArrowUpRight } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { projects } from '../../data/projectsData'
import { portfolioLink } from '../../utils/portfolioLinks'
import HtmlBlock from '../ui/HtmlBlock'

export default function SkillDialog({ skill, isOpen, onClose, finalFocusRef }) {
  const { t } = useTranslation()
  const pendingLink = useRef(null)
  const followLink = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return
    event.preventDefault()
    pendingLink.current = event.currentTarget.href
    onClose()
  }
  const relatedProjects = projects.filter((project) => project.skillIds.includes(skill.id))
  const title = t(skill.titleKey)
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      finalFocusRef={finalFocusRef}
      size="xl"
      isCentered
      scrollBehavior="inside"
      onCloseComplete={() => {
        const href = pendingLink.current
        pendingLink.current = null
        if (href) window.location.assign(href)
      }}
    >
      <ModalOverlay />
      <ModalContent className="project-modal skill-modal">
        <ModalHeader className="project-modal-header">
          <Text className="modal-eyebrow">{t('skillsSection.eyebrow')}</Text>
          <Heading as="h2">{title}</Heading>
        </ModalHeader>
        <ModalCloseButton aria-label={t('actions.close')} />
        <ModalBody tabIndex={0} role="region" aria-label={title}>
          <HtmlBlock html={t(skill.longHtmlKey)} />
          <Stack className="related-projects" spacing={3}>
            <Heading as="h3" size="sm">
              {t('skillsSection.relatedProjects')}
            </Heading>
            {relatedProjects.length ? (
              relatedProjects.map((project) => (
                <Link
                  key={project.id}
                  href={portfolioLink({ project: project.id })}
                  onClick={followLink}
                  className="related-project-link"
                >
                  <span>{t(project.titleKey)}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
              ))
            ) : (
              <Text>{t('skillsSection.experienceHint')}</Text>
            )}
          </Stack>
        </ModalBody>
        <ModalFooter gap={3} flexWrap="wrap">
          <Button className="text-action" onClick={onClose}>
            {t('actions.close')}
          </Button>
          <Button
            as="a"
            className="primary-action"
            onClick={followLink}
            href={
              relatedProjects.length
                ? portfolioLink({ skill: skill.id })
                : portfolioLink({}, 'experience')
            }
          >
            {t(
              relatedProjects.length
                ? 'skillsSection.showProjects'
                : 'skillsSection.showExperience',
            )}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
