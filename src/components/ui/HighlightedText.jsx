import { Box } from '@chakra-ui/react'
import { highlightPattern } from './highlightMarkup'

function highlightPlainText(text, maxHighlights = 1) {
  if (typeof text !== 'string' || !text) return text

  const regex = new RegExp(highlightPattern.source, highlightPattern.flags)
  const nodes = []
  let lastIndex = 0
  let count = 0
  let match = regex.exec(text)

  while (match && count < maxHighlights) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }

    nodes.push(
      <Box as="mark" className="text-highlight" key={`${match[0]}-${match.index}`}>
        {match[0]}
      </Box>,
    )
    lastIndex = regex.lastIndex
    count += 1
    match = regex.exec(text)
  }

  if (!nodes.length) return text
  nodes.push(text.slice(lastIndex))
  return nodes
}

export default function HighlightedText({ children, maxHighlights = 1 }) {
  return <>{highlightPlainText(children, maxHighlights)}</>
}
