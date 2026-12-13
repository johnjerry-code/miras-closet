import PagePlaceholder from '../components/PagePlaceholder'
import { config } from '../config/config'

const HomePage = () => (
  <PagePlaceholder title={config.site.name} description={config.site.tagline} />
)

export default HomePage
