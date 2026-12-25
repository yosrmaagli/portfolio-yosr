import { useState } from 'react'
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Button,
  Flex,
  FormControl,
  FormHelperText,
  FormLabel,
  Heading,
  Input,
  Select,
  Stack,
  Text,
  Textarea,
  usePrefersReducedMotion,
} from '@chakra-ui/react'
import { FiCopy, FiMail } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { EMAIL } from '../../data/site'
import useCopyText from '../../hooks/useCopyText'

const topics = ['opportunity', 'project', 'other']

export default function EmailDraft() {
  const { t } = useTranslation()
  const copyText = useCopyText()
  const reduceMotion = usePrefersReducedMotion()
  const [fields, setFields] = useState({ name: '', topic: 'opportunity', message: '' })
  const [isPrepared, setIsPrepared] = useState(false)
  const draft = isPrepared
    ? {
        subject: t(`contact.draft.subjects.${fields.topic}`),
        body: [t('contact.draft.greeting'), fields.message.trim(), fields.name.trim()]
          .filter(Boolean)
          .join('\n\n'),
      }
    : null
  const updateField = (event) => {
    setFields((previous) => ({ ...previous, [event.target.name]: event.target.value }))
    setIsPrepared(false)
  }
  const prepareDraft = (event) => {
    event.preventDefault()
    if (!fields.message.trim()) return
    setIsPrepared(true)
  }

  return (
    <Accordion allowToggle reduceMotion={reduceMotion} className="email-composer">
      <AccordionItem border="0">
        <Heading as="h3">
          <AccordionButton>
            <Box as="span" flex="1" textAlign="left">
              {t('contact.draft.title')}
            </Box>
            <AccordionIcon />
          </AccordionButton>
        </Heading>
        <AccordionPanel>
          <Text className="draft-hint" mb={5}>
            {t('contact.draft.hint')}
          </Text>
          <Stack as="form" spacing={4} onSubmit={prepareDraft}>
            <FormControl>
              <FormLabel htmlFor="contact-name">{t('contact.draft.name')}</FormLabel>
              <Input
                id="contact-name"
                name="name"
                autoComplete="name"
                maxLength={80}
                value={fields.name}
                onChange={updateField}
                className="portfolio-input"
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="contact-topic">{t('contact.draft.topic')}</FormLabel>
              <Select
                id="contact-topic"
                name="topic"
                value={fields.topic}
                onChange={updateField}
                className="portfolio-input"
              >
                {topics.map((topic) => (
                  <option key={topic} value={topic}>
                    {t(`contact.draft.topics.${topic}`)}
                  </option>
                ))}
              </Select>
            </FormControl>
            <FormControl isRequired>
              <FormLabel htmlFor="contact-message">{t('contact.draft.message')}</FormLabel>
              <Textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={1200}
                value={fields.message}
                onChange={updateField}
                className="portfolio-input"
                onInvalid={(event) => event.target.setCustomValidity(t('contact.draft.required'))}
                onInput={(event) =>
                  event.currentTarget.setCustomValidity(
                    event.currentTarget.value.trim() ? '' : t('contact.draft.required'),
                  )
                }
              />
              <FormHelperText>{t('contact.draft.messageHint')}</FormHelperText>
            </FormControl>
            <Button type="submit" className="secondary-action" alignSelf="flex-start">
              {t('contact.draft.prepare')}
            </Button>
          </Stack>
          {draft && (
            <Box className="draft-preview" mt={5}>
              <Text role="status" fontWeight="700" mb={3}>
                {t('contact.draft.ready')}
              </Text>
              <Text fontWeight="600" mb={3}>
                {draft.subject}
              </Text>
              <Text whiteSpace="pre-wrap" className="draft-body">
                {draft.body}
              </Text>
              <Flex gap={3} mt={4} flexWrap="wrap">
                <Button
                  as="a"
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}
                  className="primary-action"
                  leftIcon={<FiMail />}
                >
                  {t('contact.draft.openEmail')}
                </Button>
                <Button
                  className="secondary-action"
                  leftIcon={<FiCopy />}
                  onClick={() =>
                    copyText(
                      `${draft.subject}\n\n${draft.body}`,
                      'contact.draft.copied',
                      'contact.draft.copyError',
                    )
                  }
                >
                  {t('contact.draft.copy')}
                </Button>
              </Flex>
            </Box>
          )}
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  )
}
