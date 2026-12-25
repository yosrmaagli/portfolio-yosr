import { useToast } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'

export default function useCopyText() {
  const toast = useToast()
  const { t } = useTranslation()
  return async (text, successKey, errorKey) => {
    try {
      await navigator.clipboard.writeText(text)
      toast({ title: t(successKey), status: 'success', duration: 2500, isClosable: true })
    } catch {
      toast({ title: t(errorKey), status: 'error', duration: 6000, isClosable: true })
    }
  }
}
