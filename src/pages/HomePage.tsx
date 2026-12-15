import FeaturedCategories from '../components/FeaturedCategories'
import FeaturedProducts from '../components/FeaturedProducts'
import HomeCarousel from '../components/HomeCarousel'
import NewlyAddedProducts from '../components/NewlyAddedProducts'
import PromoBanners from '../components/PromoBanners'

const HomePage = () => (
  <>
    <HomeCarousel />
    <FeaturedCategories />
    <PromoBanners />
    <FeaturedProducts />
    <NewlyAddedProducts />
  </>
)

export default HomePage
