import { Box } from '@chakra-ui/react'

export default function Tag({ children, variant = 'default' }) {
  return (
    <Box as="span" className={`tag tag-${variant}`}>
      {children}
    </Box>
  )
}
