import type { ReactNode } from 'react'
import { Box, Heading, Text } from '@chakra-ui/react'

interface PagePlaceholderProps {
  title: string
  description?: string
  children?: ReactNode
}

const PagePlaceholder = ({ title, description, children }: PagePlaceholderProps) => {
  return (
    <Box as="section" px="gutter" py="section" maxW="6xl" mx="auto">
      <Heading as="h1" size="2xl" mb={4}>
        {title}
      </Heading>
      {description ? (
        <Text fontSize="lg" maxW="60ch">
          {description}
        </Text>
      ) : null}
      {children}
    </Box>
  )
}

export default PagePlaceholder
