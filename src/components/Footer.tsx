import { Box, Flex, HStack, Icon, IconButton, Link, Text, VStack } from '@chakra-ui/react'
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa'
import { config } from '../config/config'

const socials = [
  { label: 'Instagram', href: config.social.instagram, icon: FaInstagram },
  { label: 'Facebook', href: config.social.facebook, icon: FaFacebookF },
  { label: 'TikTok', href: config.social.tiktok, icon: FaTiktok },
]

const hasSocialLinks = socials.some((social) => Boolean(social.href))

const Footer = () => {
  const whatsappTarget = config.whatsappNumber
  const whatsappHref = whatsappTarget.startsWith('http')
    ? whatsappTarget
    : `https://wa.me/${whatsappTarget}`
  const whatsappLabel = whatsappTarget.startsWith('http')
    ? 'Chat on WhatsApp'
    : `WhatsApp: +${whatsappTarget}`

  return (
    <Box
      as="footer"
      bg="navBg"
      color="navText"
      borderTopWidth="1px"
      borderColor="divider"
      px="gutter"
      py={8}
    >
      <Flex
        maxW="6xl"
        mx="auto"
        direction={{ base: 'column', md: 'row' }}
        align={{ base: 'center', md: 'center' }}
        justify="space-between"
        gap={6}
      >
        <Box textAlign={{ base: 'center', md: 'left' }}>
          <Text fontFamily="heading" fontSize="xl" fontWeight="bold">
            {config.site.name}
          </Text>
          <Text fontSize="sm" opacity={0.8}>
            {config.site.tagline}
          </Text>
        </Box>

        <VStack spacing={3} align={{ base: 'center', md: 'flex-end' }}>
          <Link
            href={whatsappHref}
            isExternal
            display="inline-flex"
            alignItems="center"
            gap={2}
            fontWeight="medium"
            _hover={{ color: 'accent', textDecoration: 'none' }}
          >
            <Icon as={FaWhatsapp} boxSize={5} aria-hidden />
            <Text>{whatsappLabel}</Text>
          </Link>

          <HStack spacing={1}>
            {socials.map(({ label, href, icon: SocialIcon }) =>
              href ? (
                <IconButton
                  key={label}
                  as="a"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  icon={<Icon as={SocialIcon} boxSize={5} aria-hidden />}
                  variant="ghost"
                  color="navText"
                  _hover={{ bg: 'whiteAlpha.300', color: 'accent' }}
                />
              ) : (
                <IconButton
                  key={label}
                  aria-label={`${label} (link coming soon)`}
                  icon={<Icon as={SocialIcon} boxSize={5} aria-hidden />}
                  variant="ghost"
                  color="navText"
                  isDisabled
                  _disabled={{ opacity: 0.7, cursor: 'not-allowed' }}
                />
              ),
            )}
          </HStack>

          {hasSocialLinks ? null : (
            <Text fontSize="xs" opacity={0.7}>
              Social links coming soon
            </Text>
          )}
        </VStack>
      </Flex>
    </Box>
  )
}

export default Footer
