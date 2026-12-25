import { Box, Link } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import SiteHeader from './components/layout/SiteHeader'
import SiteFooter from './components/layout/SiteFooter'
import HeroSection from './components/sections/HeroSection'
import ExperienceSection from './components/sections/ExperienceSection'
import ProjectsSection from './components/sections/ProjectsSection'
import SkillsSection from './components/sections/SkillsSection'
import EducationSection from './components/sections/EducationSection'
import LeadershipSection from './components/sections/LeadershipSection'
import MilestoneSection from './components/sections/MilestoneSection'
import ProfileSection from './components/sections/ProfileSection'
import ContactSection from './components/sections/ContactSection'
import usePageMetadata from './hooks/usePageMetadata'
import './styles/tokens.css'
import './App.css'
import './styles/interactions.css'
import './styles/print.css'

export default function App() {
  const { t } = useTranslation()
  usePageMetadata()
  return (
    <Box className="portfolio-shell">
      <Link href="#main-content" className="skip-link" tabIndex={0}>
        {t('actions.skipToContent')}
      </Link>
      <SiteHeader />
      <Box as="main" id="main-content" tabIndex={-1}>
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <LeadershipSection />
        <MilestoneSection />
        <ProfileSection />
        <ContactSection />
      </Box>
      <SiteFooter />
    </Box>
  )
}
