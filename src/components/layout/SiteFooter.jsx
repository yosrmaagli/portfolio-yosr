import { Box, Button, Container, Flex, Link, Text } from '@chakra-ui/react'
import { FiArrowUp, FiPrinter } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'

export default function SiteFooter() {
  const { t } = useTranslation()
  return (
    <Box as="footer" className="site-footer">
      <Container maxW="1200px">
        <Flex className="footer-row">
          <Box>
            <Text fontWeight="800">Yosr Maagli</Text>
            <Text className="footer-note">
              {t('subtitle.role')} · {new Date().getFullYear()}
            </Text>
          </Box>
          <Flex as="nav" aria-label={t('nav.footer')} gap={4} flexWrap="wrap">
            <Link href="#leadership">{t('sidebar.leadership')}</Link>
            <Link href="#profile">{t('profileSection.title')}</Link>
          </Flex>
          <Flex gap={3} flexWrap="wrap">
            <Button
              onClick={() => window.print()}
              className="secondary-action"
              leftIcon={<FiPrinter />}
            >
              {t('actions.print')}
            </Button>
            <Button as="a" href="#home" className="secondary-action" rightIcon={<FiArrowUp />}>
              {t('actions.backToTop')}
            </Button>
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}
