import { useRef } from 'react'
import {
  Box,
  Container,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  HStack,
  Icon,
  IconButton,
  Image,
  Link,
  Stack,
  Text,
  useColorMode,
  useDisclosure,
} from '@chakra-ui/react'
import { FiMenu, FiMoon, FiSun } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import profileThumb from '../../assets/profile-96.webp'
import useSectionNavigation from '../../hooks/useSectionNavigation'
import LanguageSwitch from './LanguageSwitch'
import { asArray } from '../../utils/content'

function NavLinks({ items, activeSection, onNavigate }) {
  return items.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      className={activeSection === item.href.slice(1) ? 'nav-link-active' : ''}
      aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
      onClick={(event) => onNavigate?.(event, item.href)}
    >
      {item.label}
    </Link>
  ))
}

export default function SiteHeader() {
  const { t } = useTranslation()
  const { colorMode, toggleColorMode } = useColorMode()
  const menu = useDisclosure()
  const activeSection = useSectionNavigation()
  const pendingNavigation = useRef(null)
  const menuButton = useRef(null)
  const returnFocus = useRef(null)
  const links = asArray(t('nav.items', { returnObjects: true }))
  const allLinks = asArray(t('nav.allItems', { returnObjects: true }))
  const navigateAfterClose = () => {
    const href = pendingNavigation.current
    pendingNavigation.current = null
    if (!href) return
    // The drawer has now released its scroll lock and restored focus.
    const target = document.getElementById(href.slice(1))
    if (window.location.hash !== href) window.location.hash = href
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'start' })
  }
  return (
    <>
      <Box as="header" className="site-header">
        <Container maxW="1200px">
          <Flex className="nav-wrap">
            <Link href="#home" className="brand-mark" aria-label={t('actions.home')}>
              <Box className="brand-circuit">
                <Image
                  className="brand-photo"
                  src={profileThumb}
                  alt=""
                  width="42"
                  height="42"
                  decoding="async"
                />
              </Box>
              <Text as="span">Yosr Maagli</Text>
            </Link>
            <HStack as="nav" aria-label={t('nav.label')} className="desktop-nav" spacing={1}>
              <NavLinks items={links} activeSection={activeSection} />
            </HStack>
            <HStack spacing={2} flexShrink={0}>
              <LanguageSwitch />
              <IconButton
                aria-label={t('actions.toggleTheme')}
                aria-pressed={colorMode === 'dark'}
                icon={<Icon as={colorMode === 'dark' ? FiSun : FiMoon} />}
                onClick={toggleColorMode}
                className="icon-action"
              />
              <IconButton
                ref={menuButton}
                aria-label={t('actions.openMenu')}
                aria-expanded={menu.isOpen}
                aria-controls={menu.isOpen ? 'mobile-navigation' : undefined}
                icon={<FiMenu />}
                onClick={() => {
                  returnFocus.current = menuButton.current
                  menu.onOpen()
                }}
                className="icon-action mobile-menu-button"
              />
            </HStack>
          </Flex>
        </Container>
      </Box>
      <Drawer
        isOpen={menu.isOpen}
        placement="right"
        onClose={menu.onClose}
        onCloseComplete={navigateAfterClose}
        finalFocusRef={returnFocus}
      >
        <DrawerOverlay />
        <DrawerContent className="mobile-drawer">
          <DrawerHeader>{t('nav.label')}</DrawerHeader>
          <DrawerCloseButton aria-label={t('actions.closeMenu')} />
          <DrawerBody>
            <Stack
              as="nav"
              id="mobile-navigation"
              aria-label={t('nav.label')}
              spacing={1}
              className="mobile-nav"
            >
              <NavLinks
                items={allLinks}
                activeSection={activeSection}
                onNavigate={(event, href) => {
                  if (
                    event.button !== 0 ||
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey
                  )
                    return
                  event.preventDefault()
                  pendingNavigation.current = href
                  returnFocus.current = document.getElementById(href.slice(1))
                  menu.onClose()
                }}
              />
              <Box pt={5} pb={5}>
                <LanguageSwitch />
              </Box>
            </Stack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  )
}
