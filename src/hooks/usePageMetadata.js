import { useEffect } from 'react'
import { useColorMode } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'

export default function usePageMetadata() {
  const { t, i18n } = useTranslation()
  const { colorMode } = useColorMode()
  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage
    document.title = t('meta.title')
    const metadata = {
      'meta[name="description"]': t('meta.description'),
      'meta[property="og:title"]': t('meta.title'),
      'meta[property="og:description"]': t('meta.description'),
      'meta[property="og:locale"]': i18n.resolvedLanguage === 'fr' ? 'fr_FR' : 'en_US',
      'meta[name="twitter:title"]': t('meta.title'),
      'meta[name="twitter:description"]': t('meta.description'),
      'meta[name="theme-color"]': colorMode === 'dark' ? '#0d0f12' : '#f8f9f5',
    }
    Object.entries(metadata).forEach(([selector, content]) =>
      document.querySelector(selector)?.setAttribute('content', content),
    )
  }, [t, i18n.resolvedLanguage, colorMode])
}
