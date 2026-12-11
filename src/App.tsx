import { Box, Grid, GridItem } from '@chakra-ui/react'
import NavBar from './components/NavBar'

function App() {
  return (
    <Box minH="100vh" bg="appBg" color="appText">
      <Grid
        templateAreas={{
          base: `'nav' 'main'`,
          lg: `'nav nav' 'aside main'`,
        }}
      >
        <GridItem area="nav">
          <NavBar />
        </GridItem>
        <GridItem area="aside" display={{ base: 'none', lg: 'block' }}>
          Aside
        </GridItem>
        <GridItem area="main">Main</GridItem>
      </Grid>
    </Box>
  )
}

export default App
