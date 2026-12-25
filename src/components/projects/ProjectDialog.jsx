import {
  Box,
  Button,
  Flex,
  Heading,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  Wrap,
  WrapItem,
} from '@chakra-ui/react'
import { FiLink, FiMail, FiShare2 } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { EMAIL } from '../../data/site'
import { asArray } from '../../utils/content'
import useCopyText from '../../hooks/useCopyText'
import HtmlBlock from '../ui/HtmlBlock'
import ProjectFlow from '../ui/ProjectFlow'
import ProjectImage from './ProjectImage'
import Tag from '../ui/Tag'
import { shareProjectUrl } from '../../utils/portfolioLinks'

export default function ProjectDialog({ project, isOpen, onClose, finalFocusRef }) {
  const { t, i18n } = useTranslation()
  const copyText = useCopyText()
  const title = t(project.titleKey)
  const chips = asArray(t(`projects.items.${project.key}.chips`, { returnObjects: true }))
  const flow = asArray(t(`projects.items.${project.key}.flow`, { returnObjects: true }))
  const subject = encodeURIComponent(t('projectSection.emailSubject', { project: title }))
  const copyLink = () =>
    copyText(
      shareProjectUrl(project, i18n.resolvedLanguage),
      'projectSection.linkCopied',
      'projectSection.copyError',
    )
  const shareProject = async () => {
    if (!navigator.share) return copyLink()
    try {
      await navigator.share({ title, url: shareProjectUrl(project, i18n.resolvedLanguage) })
    } catch (error) {
      if (error.name !== 'AbortError') await copyLink()
    }
  }
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="2xl"
      isCentered
      scrollBehavior="inside"
      finalFocusRef={finalFocusRef}
    >
      <ModalOverlay />
      <ModalContent className="project-modal">
        <ModalHeader className="project-modal-header">
          <Text className="modal-eyebrow">
            {t('projectSection.eyebrow')} / {project.year}
          </Text>
          <Heading as="h2">{title}</Heading>
        </ModalHeader>
        <ModalCloseButton aria-label={t('actions.close')} />
        <ModalBody tabIndex={0} role="region" aria-label={title}>
          <ProjectImage project={project} detailed />
          <Wrap className="modal-chip-row" spacing={2}>
            {chips.map((chip) => (
              <WrapItem key={chip}>
                <Tag>{chip}</Tag>
              </WrapItem>
            ))}
          </Wrap>
          <ProjectFlow steps={flow} label={t('projectSection.flowAria', { project: title })} />
          <HtmlBlock html={t(project.longHtmlKey)} className="modal-notes" />
        </ModalBody>
        <ModalFooter>
          <Flex className="project-dialog-actions">
            <Button className="secondary-action" leftIcon={<FiLink />} onClick={copyLink}>
              {t('projectSection.copyLink')}
            </Button>
            <Button className="secondary-action" leftIcon={<FiShare2 />} onClick={shareProject}>
              {t('projectSection.share')}
            </Button>
            <Button
              as="a"
              href={`mailto:${EMAIL}?subject=${subject}`}
              className="primary-action"
              leftIcon={<FiMail />}
            >
              {t('projectSection.discuss')}
            </Button>
            <Box className="dialog-close-action">
              <Button className="text-action" onClick={onClose}>
                {t('actions.close')}
              </Button>
            </Box>
          </Flex>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
