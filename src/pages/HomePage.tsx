import FeaturedCategories from '../components/FeaturedCategories'
import FeaturedProducts from '../components/FeaturedProducts'
import HomeCarousel from '../components/HomeCarousel'
import NewlyAddedProducts from '../components/NewlyAddedProducts'

const HomePage = () => (
  <>
    <HomeCarousel />
    <FeaturedCategories />
    <FeaturedProducts />
    <NewlyAddedProducts />
  </>
)

export default HomePage
