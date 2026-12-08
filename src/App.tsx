import { Box, Heading, Text, VStack } from '@chakra-ui/react'

function App() {
  return (
    <Box minH="100vh" display="flex" alignItems="center" justifyContent="center" px={6}>
      <VStack spacing={4} textAlign="center">
        <Heading as="h1" size="2xl">
          Mira's Closet
        </Heading>
        <Text color="gray.500">Elegant fashion, delivered via WhatsApp.</Text>
      </VStack>
    </Box>
  )
}

export default App
