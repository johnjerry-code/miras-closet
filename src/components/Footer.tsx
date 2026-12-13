import { Box, Text } from '@chakra-ui/react'
import { config } from '../config/config'

const Footer = () => {
  return (
    <Box
      as="footer"
      bg="navBg"
      color="navText"
      borderTopWidth="1px"
      borderColor="divider"
      px="gutter"
      py={6}
    >
      <Text fontSize="sm" textAlign="center">
        {config.site.name}
      </Text>
    </Box>
  )
}

export default Footer
