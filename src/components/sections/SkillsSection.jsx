import { useRef, useState } from 'react'
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Icon,
  SimpleGrid,
  Wrap,
  WrapItem,
} from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { FiCpu, FiRadio, FiTool } from 'react-icons/fi'
import SectionHeading from '../ui/SectionHeading'
import SkillDialog from '../skills/SkillDialog'
import { getSkillsBySection } from '../../data/skillsData'
import { FiBarChart2 } from 'react-icons/fi'
const skillIcons = [FiCpu, FiRadio, FiTool, FiBarChart2]

export default function SkillsSection() {
  const { t } = useTranslation()
  const skillSections = getSkillsBySection(t)
  const [selectedSkill, setSelectedSkill] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const returnFocus = useRef(null)
  return (
    <Box
      as="section"
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-title"
      className="content-band skills-band"
    >
      <Container maxW="1200px">
        <SectionHeading id="skills-title" title={t('skillsSection.title')}>
          {t('skillsSection.exploreHint')}
        </SectionHeading>

        <SimpleGrid className="skills-grid" columns={{ base: 1, md: 2, xl: 4 }} spacing={4}>
          {skillSections.map((section, index) => (
            <Box className="skill-card" key={section.id}>
              <Flex className="skill-card-head">
                <Icon as={skillIcons[index % skillIcons.length]} />
                <Heading as="h3">{section.title}</Heading>
              </Flex>
              <Wrap spacing={2}>
                {section.items.map((skill) => (
                  <WrapItem key={skill.id}>
                    <Button
                      className="skill-button"
                      aria-haspopup="dialog"
                      onClick={(event) => {
                        returnFocus.current = event.currentTarget
                        setSelectedSkill(skill)
                        setIsOpen(true)
                      }}
                    >
                      {skill.title}
                      <span aria-hidden="true">+</span>
                    </Button>
                  </WrapItem>
                ))}
              </Wrap>
            </Box>
          ))}
        </SimpleGrid>
        {selectedSkill && (
          <SkillDialog
            skill={selectedSkill}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            finalFocusRef={returnFocus}
          />
        )}
      </Container>
    </Box>
  )
}
