import { config } from '../../config/config'
import type { CartItem } from './cart'

export interface CheckoutDetails {
  name: string
  phone: string
  deliveryLocation: string
}

const formatPrice = (price: number) =>
  `GH₵ ${new Intl.NumberFormat('en-GH', { maximumFractionDigits: 2 }).format(price)}`

export const buildOrderMessage = (details: CheckoutDetails, items: CartItem[]): string => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const lines = [
    `New order - ${config.site.name}`,
    '',
    'Customer details',
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    `Delivery location: ${details.deliveryLocation}`,
    '',
    'Items',
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.size}, ${item.color}) x${item.quantity} - ${formatPrice(item.price * item.quantity)}`,
    ),
    '',
    `Total: ${formatPrice(total)}`,
  ]
  return lines.join('\n')
}

export const buildWhatsAppUrl = (details: CheckoutDetails, items: CartItem[]): string => {
  const message = buildOrderMessage(details, items)
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`
}
