import { Box, Flex, Heading, Stack, Text } from '@chakra-ui/react'
import HighlightedText from './HighlightedText'

export default function SectionHeading({ id, title, children, className = '' }) {
  return (
    <Stack spacing={3} className={`section-heading ${className}`}>
      <Flex className="section-title-row">
        <Box className="section-title-accent" aria-hidden="true" />
        <Heading as="h2" id={id} className="section-title">
          {title}
        </Heading>
      </Flex>
      {children ? (
        <Text className="section-copy">
          <HighlightedText>{children}</HighlightedText>
        </Text>
      ) : null}
    </Stack>
  )
}
