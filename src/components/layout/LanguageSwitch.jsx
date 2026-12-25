import { Button, HStack } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'

export default function LanguageSwitch() {
  const { t, i18n } = useTranslation()
  return (
    <HStack role="group" className="language-switch" spacing={1} aria-label={t('actions.language')}>
      {['en', 'fr'].map((lang) => (
        <Button
          key={lang}
          type="button"
          lang={lang}
          aria-label={lang === 'fr' ? 'Français' : 'English'}
          className={i18n.resolvedLanguage === lang ? 'language-active' : ''}
          aria-pressed={i18n.resolvedLanguage === lang}
          onClick={() => i18n.changeLanguage(lang)}
        >
          {lang.toUpperCase()}
        </Button>
      ))}
    </HStack>
  )
}
