import type { RouteRecord } from 'vite-react-ssg'
import RootLayout from './layouts/RootLayout'
import products from './data/products.json'

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        lazy: async () => {
          const { default: Component } = await import('./pages/HomePage')
          return { Component }
        },
      },
      {
        path: 'catalogue',
        lazy: async () => {
          const { default: Component } = await import('./pages/CataloguePage')
          return { Component }
        },
      },
      {
        path: 'product/:id',
        lazy: async () => {
          const { default: Component } = await import('./pages/ProductPage')
          return { Component }
        },
        getStaticPaths: () => products.map((product) => `product/${product.id}`),
      },
      {
        path: 'checkout',
        lazy: async () => {
          const { default: Component } = await import('./pages/CheckoutPage')
          return { Component }
        },
      },
      {
        path: 'about',
        lazy: async () => {
          const { default: Component } = await import('./pages/AboutPage')
          return { Component }
        },
      },
      {
        path: 'contact',
        lazy: async () => {
          const { default: Component } = await import('./pages/ContactPage')
          return { Component }
        },
      },
      {
        path: 'shipping-returns',
        lazy: async () => {
          const { default: Component } = await import('./pages/ShippingReturnsPage')
          return { Component }
        },
      },
      {
        path: 'privacy',
        lazy: async () => {
          const { default: Component } = await import('./pages/PrivacyPage')
          return { Component }
        },
      },
      {
        path: 'terms',
        lazy: async () => {
          const { default: Component } = await import('./pages/TermsPage')
          return { Component }
        },
      },
      {
        path: '*',
        lazy: async () => {
          const { default: Component } = await import('./pages/NotFoundPage')
          return { Component }
        },
      },
    ],
  },
]
