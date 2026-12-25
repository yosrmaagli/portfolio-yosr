import {
  Box,
  Container,
  Flex,
  Grid,
  Heading,
  Image,
  Stack,
  Text,
  Wrap,
  WrapItem,
} from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../ui/SectionHeading'
import Tag from '../ui/Tag'
import HtmlBlock from '../ui/HtmlBlock'
import experiences from '../../data/experiencesData'

export default function ExperienceSection() {
  const { t } = useTranslation()

  return (
    <Box
      as="section"
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-title"
      className="content-band experience-band"
    >
      <Container maxW="1200px">
        <SectionHeading id="experience-title" title={t('experienceSection.title')} />

        <Stack spacing={5}>
          {experiences.map((item) => (
            <Grid className="experience-card" key={item.id}>
              <Flex className="experience-logo" align="center" justify="center">
                <Image src={item.image} alt={t(item.placeKey)} loading="lazy" decoding="async" />
              </Flex>
              <Stack spacing={4}>
                <Flex className="experience-heading">
                  <Box>
                    <Heading as="h3">{t(item.titleKey)}</Heading>
                    <Text>{t(item.placeKey)}</Text>
                  </Box>
                  <Box className="experience-date">
                    <Text>
                      {t(item.startDateKey)} - {t(item.endDateKey)}
                    </Text>
                  </Box>
                </Flex>
                <HtmlBlock html={t(item.htmlKey)} />
                <Wrap spacing={2}>
                  {item.skills.map((skill) => (
                    <WrapItem key={skill}>
                      <Tag variant="quiet">{t(skill)}</Tag>
                    </WrapItem>
                  ))}
                </Wrap>
              </Stack>
            </Grid>
          ))}
        </Stack>
      </Container>
    </Box>
  )
}
