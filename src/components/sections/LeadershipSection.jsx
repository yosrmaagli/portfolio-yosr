import { Box, Container, Flex, Heading, Icon, SimpleGrid, Text } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { FiCalendar, FiCheckCircle, FiUsers } from 'react-icons/fi'
import SectionHeading from '../ui/SectionHeading'
import HighlightedText from '../ui/HighlightedText'
import { asArray } from '../../utils/content'
const leadershipIcons = [FiUsers, FiCalendar, FiCheckCircle]

export default function LeadershipSection() {
  const { t } = useTranslation()
  const leadershipItems = asArray(t('leadershipSection.items', { returnObjects: true }))
  return (
    <Box
      as="section"
      id="leadership"
      tabIndex={-1}
      aria-labelledby="leadership-title"
      className="content-band leadership-band"
    >
      <Container maxW="1200px">
        <SectionHeading id="leadership-title" title={t('leadershipSection.title')} />

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
          {leadershipItems.map((item, index) => (
            <Box className="leadership-card" key={`${item.role}-${item.org}`}>
              <Flex className="leadership-card-head">
                <Box className="leadership-icon" aria-hidden="true">
                  <Icon as={leadershipIcons[index % leadershipIcons.length]} />
                </Box>
                <Box className="leadership-title" minW={0}>
                  <Heading as="h3">{item.role}</Heading>
                  <Text className="leadership-org">{item.org}</Text>
                </Box>
              </Flex>
              <Text>
                <HighlightedText>{item.text}</HighlightedText>
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  )
}
