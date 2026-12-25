import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  HStack,
  Icon,
  IconButton,
  Link,
  Stack,
  Text,
} from '@chakra-ui/react'
import {
  FiArrowUpRight,
  FiCopy,
  FiDownload,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPrinter,
} from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { EMAIL, LINKEDIN } from '../../data/site'
import useCopyText from '../../hooks/useCopyText'
import SectionHeading from '../ui/SectionHeading'
import EmailDraft from '../contact/EmailDraft'

export default function ContactSection() {
  const { t } = useTranslation()
  const copyText = useCopyText()
  return (
    <Box
      as="section"
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="contact-section"
    >
      <Container maxW="1200px">
        <Grid className="contact-grid">
          <Box>
            <SectionHeading
              id="contact-title"
              title={t('contact.title')}
              className="contact-heading"
            >
              {t('contact.body')}
            </SectionHeading>
            <Flex gap={3} flexWrap="wrap">
              <Button
                className="secondary-action print-action"
                onClick={() => window.print()}
                leftIcon={<FiPrinter />}
              >
                {t('actions.print')}
              </Button>
              <Button
                as="a"
                href="/yosr-maagli.vcf"
                download="Yosr-Maagli.vcf"
                className="secondary-action contact-download"
                leftIcon={<FiDownload />}
              >
                {t('contact.downloadCard')}
              </Button>
            </Flex>
          </Box>
          <Stack spacing={4} className="contact-card">
            <HStack className="contact-email-row">
              <Icon as={FiMail} />
              <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>
              <IconButton
                aria-label={t('actions.copyEmail')}
                icon={<FiCopy />}
                onClick={() => copyText(EMAIL, 'contact.copySuccess', 'contact.copyError')}
                className="mini-action"
              />
            </HStack>
            <HStack>
              <Icon as={FiLinkedin} />
              <Link href={LINKEDIN} isExternal>
                LinkedIn
              </Link>
            </HStack>
            <HStack>
              <Icon as={FiMapPin} />
              <Text>{t('contact.location')}</Text>
            </HStack>
            <Flex gap={3} flexWrap="wrap" pt={2} className="contact-actions">
              <Button
                as="a"
                href={`mailto:${EMAIL}`}
                className="primary-action"
                leftIcon={<FiMail />}
              >
                {t('actions.contact')}
              </Button>
              <Button
                as="a"
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="secondary-action"
                rightIcon={<FiArrowUpRight />}
              >
                LinkedIn
              </Button>
            </Flex>
            <EmailDraft />
          </Stack>
        </Grid>
      </Container>
    </Box>
  )
}
