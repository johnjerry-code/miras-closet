import { Box, Grid, GridItem } from '@chakra-ui/react'
import { Outlet } from 'react-router-dom'
import NavBar from './components/NavBar'

function App() {
  return (
    <Box minH="100vh" bg="appBg" color="appText">
      <Grid
        templateAreas={{
          base: `'nav' 'main'`,
          lg: `'nav nav' 'aside main'`,
        }}
        templateColumns={{ base: '1fr', lg: '220px minmax(0, 1fr)' }}
      >
        <GridItem area="nav">
          <NavBar />
        </GridItem>
        <GridItem area="aside" display={{ base: 'none', lg: 'block' }}>
          Aside
        </GridItem>
        <GridItem area="main">
          <Outlet />
        </GridItem>
      </Grid>
    </Box>
  )
}

export default App
