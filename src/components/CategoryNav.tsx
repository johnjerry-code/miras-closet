import { Box, Heading, Link, Stack } from '@chakra-ui/react'
import { Link as RouterLink, useLocation, useSearchParams } from 'react-router-dom'
import { categories, categoryLabels, type Category } from '../data/categories'

interface CategoryLinkProps {
  to: string
  label: string
  active: boolean
  onNavigate?: () => void
}

const CategoryLink = ({ to, label, active, onNavigate }: CategoryLinkProps) => (
  <Link
    as={RouterLink}
    to={to}
    onClick={onNavigate}
    aria-current={active ? 'page' : undefined}
    display="block"
    px={3}
    py={2}
    borderRadius="md"
    fontWeight={active ? 'semibold' : 'medium'}
    bg={active ? 'navBg' : 'transparent'}
    color={active ? 'navText' : 'appText'}
    borderLeftWidth="3px"
    borderColor={active ? 'accent' : 'transparent'}
    _hover={{ bg: active ? 'navBg' : 'blackAlpha.100', textDecoration: 'none' }}
    _focusVisible={{ outline: '2px solid', outlineColor: 'accent', outlineOffset: '2px' }}
  >
    {label}
  </Link>
)

interface CategoryLinksProps {
  onNavigate?: () => void
  variant?: 'desktop' | 'mobile'
}

export const CategoryLinks = ({ onNavigate }: CategoryLinksProps) => {
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const selected = searchParams.get('category')
  const isCatalogue = pathname === '/catalogue'
  const isKnownCategory = selected !== null && categories.includes(selected as Category)
  const allActive = isCatalogue && !isKnownCategory

  return (
    <Stack as="ul" spacing={1} listStyleType="none" m={0} p={0}>
      <Box as="li">
        <CategoryLink to="/catalogue" label="All" active={allActive} onNavigate={onNavigate} />
      </Box>
      {categories.map((category) => (
        <Box as="li" key={category}>
          <CategoryLink
            to={`/catalogue?category=${category}`}
            label={categoryLabels[category]}
            active={isCatalogue && selected === category}
            onNavigate={onNavigate}
          />
        </Box>
      ))}
    </Stack>
  )
}

const CategoryNav = () => {
  return (
    <Box
      as="nav"
      aria-labelledby="categories-heading"
      h="100%"
      overflowY="auto"
      bg="asideBg"
      borderRightWidth="1px"
      borderColor="divider"
      px="gutter"
      py={8}
    >
      <Heading
        id="categories-heading"
        as="h2"
        fontSize="sm"
        textTransform="uppercase"
        letterSpacing="wide"
        mb={4}
      >
        Categories
      </Heading>
      <CategoryLinks />
    </Box>
  )
}

export default CategoryNav
