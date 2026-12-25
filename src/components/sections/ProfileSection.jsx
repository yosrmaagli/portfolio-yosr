import { Box, Container, Flex, Grid, Heading, Icon, Text } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { FiCheckCircle, FiRadio, FiTool, FiUsers, FiZap } from 'react-icons/fi'
import SectionHeading from '../ui/SectionHeading'
import { asArray } from '../../utils/content'
const strengthIcons = [FiCheckCircle, FiUsers, FiZap, FiTool]

export default function ProfileSection() {
  const { t } = useTranslation()
  const profileSoftSkills = asArray(t('profileSection.softSkills', { returnObjects: true }))
  const profileLanguages = asArray(t('profileSection.languages', { returnObjects: true }))
  return (
    <Box
      as="section"
      id="profile"
      tabIndex={-1}
      aria-labelledby="profile-title"
      className="content-band profile-band"
    >
      <Container maxW="1200px">
        <SectionHeading id="profile-title" title={t('profileSection.title')} />

        <Box className="profile-card profile-console">
          <Grid className="profile-console-grid">
            <Box className="profile-module language-module">
              <Flex className="profile-card-head">
                <Box className="profile-icon" aria-hidden="true">
                  <Icon as={FiRadio} />
                </Box>
                <Heading as="h3">{t('profileSection.languagesTitle')}</Heading>
              </Flex>
              <Grid className="language-level-grid">
                {profileLanguages.map((language) => {
                  const score = Number.parseInt(language.scale, 10) || 0
                  return (
                    <Box className="language-level" key={`${language.name}-${language.level}`}>
                      <Text className="language-code" aria-hidden="true">
                        {language.code}
                      </Text>
                      <Box className="language-level-top">
                        <Text as="strong">{language.name}</Text>
                        <Text as="span">{language.level}</Text>
                      </Box>
                      <Flex className="language-meter" aria-hidden="true">
                        {[0, 1, 2, 3].map((step) => (
                          <Box
                            as="span"
                            className={step < score ? 'meter-segment is-active' : 'meter-segment'}
                            key={step}
                          />
                        ))}
                      </Flex>
                    </Box>
                  )
                })}
              </Grid>
            </Box>

            <Box className="profile-module strengths-module">
              <Flex className="profile-card-head">
                <Box className="profile-icon" aria-hidden="true">
                  <Icon as={FiCheckCircle} />
                </Box>
                <Heading as="h3">{t('profileSection.strengthsTitle')}</Heading>
              </Flex>
              <Grid className="strength-grid">
                {profileSoftSkills.map((skill, index) => {
                  const StrengthIcon = strengthIcons[index % strengthIcons.length]
                  return (
                    <Flex className="strength-item" key={skill}>
                      <Box className="strength-bullet" aria-hidden="true">
                        <Icon as={StrengthIcon} />
                      </Box>
                      <Text>{skill}</Text>
                    </Flex>
                  )
                })}
              </Grid>
            </Box>
          </Grid>
        </Box>
      </Container>
    </Box>
  )
}
