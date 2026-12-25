import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  Icon,
  Stack,
  Text,
  Wrap,
  WrapItem,
} from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { FiAward, FiArrowUpRight } from 'react-icons/fi'
import SectionHeading from '../ui/SectionHeading'
import Tag from '../ui/Tag'
import HighlightedText from '../ui/HighlightedText'
import { asArray } from '../../utils/content'
import { LINKEDIN_POST } from '../../data/site'

export default function MilestoneSection() {
  const { t } = useTranslation()
  const milestoneFacts = asArray(t('milestoneSection.facts', { returnObjects: true }))
  const milestoneTags = asArray(t('milestoneSection.proofTags', { returnObjects: true }))
  return (
    <Box
      as="section"
      id="milestone"
      tabIndex={-1}
      aria-labelledby="milestone-title"
      className="content-band linkedin-band"
    >
      <Container maxW="1200px">
        <Grid className="linkedin-grid">
          <Stack spacing={5} className="linkedin-copy">
            <SectionHeading
              id="milestone-title"
              title={t('milestoneSection.title')}
              className="linkedin-heading"
            />
            <Grid className="milestone-facts">
              {milestoneFacts.map((fact) => (
                <Box className="milestone-fact" key={`${fact.label}-${fact.value}`}>
                  <Text as="span">{fact.label}</Text>
                  <Text as="strong">{fact.value}</Text>
                </Box>
              ))}
            </Grid>
          </Stack>

          <Box className="milestone-proof-card">
            <Box className="milestone-proof-signal" aria-hidden="true" />
            <Flex className="milestone-proof-head">
              <Box className="milestone-proof-icon" aria-hidden="true">
                <Icon as={FiAward} />
              </Box>
              <Box minW={0}>
                <Text className="milestone-proof-kicker">{t('milestoneSection.proofKicker')}</Text>
                <Heading as="h3">{t('milestoneSection.proofTitle')}</Heading>
              </Box>
            </Flex>
            <Text className="milestone-proof-copy">
              <HighlightedText maxHighlights={2}>{t('milestoneSection.proofBody')}</HighlightedText>
            </Text>
            <Wrap spacing={2} className="milestone-proof-tags">
              {milestoneTags.map((tag) => (
                <WrapItem key={tag}>
                  <Tag>{tag}</Tag>
                </WrapItem>
              ))}
            </Wrap>
            <Button
              as="a"
              href={LINKEDIN_POST}
              target="_blank"
              rel="noreferrer"
              className="secondary-action linkedin-post-link"
              rightIcon={<FiArrowUpRight />}
            >
              {t('milestoneSection.action')}
            </Button>
          </Box>
        </Grid>
      </Container>
    </Box>
  )
}
