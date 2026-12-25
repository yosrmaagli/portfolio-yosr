import { Box } from '@chakra-ui/react'
import { highlightHtml } from './highlightMarkup'

// Only render repository-owned translations; never pass user or remote HTML.
export default function HtmlBlock({ html, className = '' }) {
  return (
    <Box
      className={`rich-text ${className}`}
      dangerouslySetInnerHTML={{ __html: highlightHtml(html) }}
    />
  )
}
