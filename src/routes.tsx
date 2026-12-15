import type { RouteRecord } from 'vite-react-ssg'
import RootLayout from './layouts/RootLayout'
import AboutPage from './pages/AboutPage'
import CataloguePage from './pages/CataloguePage'
import CheckoutPage from './pages/CheckoutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import PrivacyPage from './pages/PrivacyPage'
import ProductPage from './pages/ProductPage'
import ShippingReturnsPage from './pages/ShippingReturnsPage'
import TermsPage from './pages/TermsPage'
import products from './data/products.json'

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'catalogue', element: <CataloguePage /> },
      {
        path: 'product/:id',
        element: <ProductPage />,
        getStaticPaths: () => products.map((product) => `product/${product.id}`),
      },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'shipping-returns', element: <ShippingReturnsPage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: 'terms', element: <TermsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
