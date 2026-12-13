import { Box, Grid, GridItem, Link } from '@chakra-ui/react'
import { Outlet } from 'react-router-dom'
import CategoryNav from './components/CategoryNav'
import Footer from './components/Footer'
import NavBar from './components/NavBar'

function App() {
  return (
    <Box minH="100vh" bg="appBg" color="appText" display="flex" flexDirection="column">
      <Link
        href="#main-content"
        position="fixed"
        top={2}
        left={2}
        zIndex="skipLink"
        transform="translateY(-200%)"
        bg="surface"
        color="appText"
        px={4}
        py={3}
        borderRadius="md"
        borderWidth="1px"
        borderColor="accent"
        fontWeight="semibold"
        _focus={{ transform: 'translateY(0)' }}
        _focusVisible={{ outline: '2px solid', outlineColor: 'accent', outlineOffset: '2px' }}
      >
        Skip to content
      </Link>
      <Grid
        templateAreas={{
          base: `'nav' 'main'`,
          lg: `'nav nav' 'aside main'`,
        }}
        templateColumns={{ base: '1fr', lg: '220px minmax(0, 1fr)' }}
        templateRows="auto 1fr"
        flex="1"
      >
        <GridItem area="nav">
          <NavBar />
        </GridItem>
        <GridItem area="aside" as="aside" display={{ base: 'none', lg: 'block' }}>
          <CategoryNav />
        </GridItem>
        <GridItem
          area="main"
          as="main"
          id="main-content"
          tabIndex={-1}
          _focus={{ outline: 'none' }}
        >
          <Outlet />
        </GridItem>
      </Grid>
      <Footer />
    </Box>
  )
}

export default App
