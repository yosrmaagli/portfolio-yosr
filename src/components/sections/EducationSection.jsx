import { Box, Container, Grid, Heading, Image, Stack, Text } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../ui/SectionHeading'
import HtmlBlock from '../ui/HtmlBlock'
import education from '../../data/educationData'

export default function EducationSection() {
  const { t } = useTranslation()

  return (
    <Box
      as="section"
      id="education"
      tabIndex={-1}
      aria-labelledby="education-title"
      className="content-band education-band"
    >
      <Container maxW="1200px">
        <Stack spacing={4} className="education-layout">
          <SectionHeading id="education-title" title={t('educationSection.title')} />

          <Grid className="education-list">
            {education.map((item, index) => (
              <Grid
                className={index === 0 ? 'education-card education-card-main' : 'education-card'}
                key={item.id}
              >
                <Image src={item.image} alt={t(item.titleKey)} loading="lazy" decoding="async" />
                <Box>
                  <Heading as="h3">{t(item.titleKey)}</Heading>
                  <Text>{t(item.placeKey)}</Text>
                  <Text className="education-date">
                    {t(item.startDateKey)} - {t(item.endDateKey)}
                  </Text>
                  {item.htmlKey ? (
                    <HtmlBlock html={t(item.htmlKey)} className="education-note" />
                  ) : null}
                </Box>
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Box>
  )
}
