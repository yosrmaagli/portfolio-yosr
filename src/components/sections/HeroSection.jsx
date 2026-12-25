import { Box, Button, Container, Flex, Grid, Heading, Image, Stack, Text } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { FiArrowDown, FiDownload, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi'
import profileImage from '../../assets/profile-720.webp'
import { EMAIL, LINKEDIN } from '../../data/site'

export default function HeroSection() {
  const { t } = useTranslation()
  return (
    <Box as="section" id="home" tabIndex={-1} aria-labelledby="home-title" className="hero-section">
      <Container maxW="1200px" className="hero-container">
        <Grid className="hero-grid">
          <Stack className="hero-copy" spacing={0}>
            <Flex className="hero-meta">
              <span>
                <i className="pulse-dot" aria-hidden="true" />
                {t('hero.status')}
              </span>
              <span>
                <FiMapPin aria-hidden="true" />
                {t('hero.location')}
              </span>
            </Flex>
            <Heading as="h1" id="home-title" className="hero-title">
              {t('hero.title')} <span>{t('hero.specialty')}</span>
            </Heading>
            <Text className="hero-lede">{t('hero.lede')}</Text>
            <Flex className="hero-actions">
              <Button
                as="a"
                href="#projects"
                className="primary-action"
                rightIcon={<FiArrowDown />}
              >
                {t('actions.viewProjects')}
              </Button>
              <Button
                as="a"
                href={`${import.meta.env.BASE_URL}Yosr-Maagli-CV.pdf`}
                download="Yosr-Maagli-CV.pdf"
                className="secondary-action"
                leftIcon={<FiDownload />}
              >
                {t('actions.downloadCV')}
              </Button>
              <Button
                as="a"
                href={`mailto:${EMAIL}`}
                className="secondary-action social-link"
                aria-label={t('actions.contact')}
              >
                <FiMail aria-hidden="true" />
              </Button>
              <Button
                as="a"
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="secondary-action social-link"
              >
                <FiLinkedin aria-hidden="true" />
              </Button>
            </Flex>
          </Stack>
          <Box className="lab-panel">
            <Box className="portrait-frame">
              <Image
                src={profileImage}
                alt="Yosr Maagli"
                width="720"
                height="720"
                decoding="async"
                fetchPriority="high"
              />
            </Box>
          </Box>
        </Grid>
      </Container>
    </Box>
  )
}
