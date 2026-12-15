import { Box, Button, Heading, Link, Stack, Text } from '@chakra-ui/react'
import { FiMessageCircle } from 'react-icons/fi'
import { config } from '../config/config'

const ContactPage = () => {
  const whatsappHref = config.whatsappNumber.startsWith('http')
    ? config.whatsappNumber
    : `https://wa.me/${config.whatsappNumber}`

  return (
    <Box as="section" px="gutter" py="section" maxW="3xl" mx="auto">
      <Stack spacing={8}>
        <Box>
          <Text
            fontSize="sm"
            fontWeight="semibold"
            letterSpacing="widest"
            textTransform="uppercase"
            color="accent"
            mb={3}
          >
            Get in touch
          </Text>
          <Heading as="h1" size="2xl" fontFamily="heading" mb={4}>
            Contact
          </Heading>
          <Text fontSize="lg" opacity={0.9}>
            Have a question about a product, sizing, or your order? Message us on WhatsApp and
            we&apos;ll get back to you.
          </Text>
        </Box>

        <Box
          bg="surface"
          borderWidth="1px"
          borderColor="divider"
          borderRadius="2xl"
          p={{ base: 6, md: 8 }}
        >
          <Stack spacing={4} align="flex-start">
            <Heading as="h2" size="md" fontFamily="heading">
              WhatsApp
            </Heading>
            <Text opacity={0.9}>
              This is the fastest way to reach us for orders, availability, and delivery questions.
            </Text>
            <Button
              as={Link}
              href={whatsappHref}
              isExternal
              leftIcon={<FiMessageCircle />}
              bg="accent"
              color="ink"
              borderRadius="pill"
              _hover={{ bg: 'accent', opacity: 0.9, textDecoration: 'none' }}
            >
              Chat on WhatsApp
            </Button>
          </Stack>
        </Box>
      </Stack>
    </Box>
  )
}

export default ContactPage
