import type { CartItem } from '../types/cart.types'
import { getProductById } from '@/features/menu/data/products'
import { formatPrice } from '@/shared/utils/format-price'

const WHATSAPP_NUMBER = '31613321357'

function formatOrderLines(items: CartItem[]): string {
  return items
    .map((item) => {
      if (item.type === 'product') {
        return `• ${item.productName} x${item.quantity} — ${formatPrice(item.unitPriceInCents * item.quantity)}`
      }
      // combo
      const selectionSummary = item.selections
        .reduce<Record<string, number>>((acc, s) => {
          const name = getProductById(s.productId)?.name ?? s.productId
          acc[name] = (acc[name] ?? 0) + s.quantity
          return acc
        }, {})
      const selLines = Object.entries(selectionSummary)
        .map(([name, qty]) => `  ${qty}x ${name}`)
        .join('\n')
      return `• ${item.comboName} x${item.quantity} — ${formatPrice(item.totalPriceInCents * item.quantity)}\n${selLines}`
    })
    .join('\n')
}

export function buildWhatsAppUrl(params: {
  items: CartItem[]
  subtotalInCents: number
  deliveryDate?: string
  address?: string
  preferredTime?: string
}): string {
  const { items, subtotalInCents, deliveryDate, address, preferredTime } = params

  const dateStr = deliveryDate
    ? new Date(deliveryDate).toLocaleDateString('en-NL', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'Date TBD — please confirm'

  const lines = formatOrderLines(items)

  const messageParts = [
    '*Sunday Swirls Order*',
    '',
    '*Order:*',
    lines,
    '',
    `*Total: ${formatPrice(subtotalInCents)}*`,
    `*Delivery Date: ${dateStr}*`,
  ]

  if (address?.trim()) {
    messageParts.push(`*Delivery Address: ${address.trim()}*`)
  }

  if (preferredTime?.trim()) {
    messageParts.push(`*Preferred Time: ${preferredTime.trim()}*`)
  }

  messageParts.push('', 'Please confirm my order.')

  const message = messageParts.join('\n')

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
