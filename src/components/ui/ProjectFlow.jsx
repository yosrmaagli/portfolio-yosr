import { Box, Flex } from '@chakra-ui/react'

export default function ProjectFlow({ steps, label }) {
  return (
    <Flex as="ol" className="project-flow" aria-label={label}>
      {steps.map((step, index) => (
        <Box as="li" key={`${step}-${index}`}>
          <span>{step}</span>
          {index < steps.length - 1 && (
            <span className="flow-connector" aria-hidden="true">
              →
            </span>
          )}
        </Box>
      ))}
    </Flex>
  )
}
