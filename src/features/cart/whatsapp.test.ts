import { describe, expect, it } from 'vitest'
import { buildOrderMessage, buildWhatsAppUrl } from './whatsapp'
import type { CartItem } from './cart'

const details = {
  name: 'Ama Mensah',
  phone: '0241234567',
  deliveryLocation: 'East Legon, Accra',
}

const items: CartItem[] = [
  {
    key: 'p1__M__Red',
    productId: 'p1',
    name: 'Rita Dress',
    price: 120,
    image: '/img.jpg',
    size: 'M',
    color: 'Red',
    quantity: 2,
  },
  {
    key: 'p2__S__Gold',
    productId: 'p2',
    name: 'Mina Bag',
    price: 80.5,
    image: '/img2.jpg',
    size: 'S',
    color: 'Gold',
    quantity: 1,
  },
]

describe('buildOrderMessage', () => {
  it('includes customer details, item lines, and total', () => {
    const message = buildOrderMessage(details, items)
    expect(message).toContain("New order - Mira's Closet")
    expect(message).toContain('Name: Ama Mensah')
    expect(message).toContain('Phone: 0241234567')
    expect(message).toContain('Delivery location: East Legon, Accra')
    expect(message).toContain('1. Rita Dress (M, Red) x2 - GH₵ 240')
    expect(message).toContain('2. Mina Bag (S, Gold) x1 - GH₵ 80.5')
    expect(message).toContain('Total: GH₵ 320.5')
  })
})

describe('buildWhatsAppUrl', () => {
  it('builds an encoded WhatsApp URL with message text', () => {
    const url = buildWhatsAppUrl(details, items)
    expect(url.startsWith('https://rebrand.ly/placeOder?text=')).toBe(true)
    expect(url).toContain(encodeURIComponent('Rita Dress (M, Red) x2'))
    expect(url).toContain(encodeURIComponent('Total: GH₵ 320.5'))
  })
})
