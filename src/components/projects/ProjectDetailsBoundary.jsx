import { Component } from 'react'
import { EMAIL } from '../../data/site'
import HtmlBlock from '../ui/HtmlBlock'
import {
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
} from '@chakra-ui/react'

export default class ProjectDetailsBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    const { project, isOpen, onClose, finalFocusRef, t } = this.props
    const title = t(project.titleKey)
    const subject = encodeURIComponent(t('projectSection.emailSubject', { project: title }))
    return (
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        finalFocusRef={finalFocusRef}
        isCentered
        size="xl"
        scrollBehavior="inside"
      >
        <ModalOverlay />
        <ModalContent className="project-modal">
          <ModalHeader className="project-modal-header">
            <Heading as="h2">{title}</Heading>
          </ModalHeader>
          <ModalCloseButton aria-label={t('actions.close')} />
          <ModalBody tabIndex={0} role="region" aria-label={title}>
            <Text role="status" className="project-load-notice">
              {t('projectSection.loadErrorBody')}
            </Text>
            <HtmlBlock html={t(project.longHtmlKey)} className="modal-notes" />
          </ModalBody>
          <ModalFooter>
            <Flex gap={3} flexWrap="wrap">
              <Button className="secondary-action" onClick={onClose}>
                {t('actions.close')}
              </Button>
              <Button as="a" className="primary-action" href={`mailto:${EMAIL}?subject=${subject}`}>
                {t('projectSection.discuss')}
              </Button>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>
    )
  }
}
