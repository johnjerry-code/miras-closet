import { Link } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import PagePlaceholder from '../components/PagePlaceholder'

const NotFoundPage = () => (
  <PagePlaceholder
    title="Page not found"
    description="The page you are looking for does not exist."
  >
    <Link as={RouterLink} to="/" color="accent" fontWeight="semibold" mt={6} display="inline-block">
      Back to home
    </Link>
  </PagePlaceholder>
)

export default NotFoundPage
