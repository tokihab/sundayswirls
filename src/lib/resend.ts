import { Resend } from 'resend'
import { formatPrice } from '@/shared/utils/format-price'
import type { CartItem } from '@/features/cart/types/cart.types'

const client = new Resend(process.env.RESEND_API_KEY!)

// ─── Email types ────────────────────────────────────────────────────────────

export interface OrderEmailData {
  orderId: string
  customer: { name: string; email: string; phone: string }
  items: CartItem[]
  totalCents: number
  address: string
  deliveryTime: string
  deliveryDate: string | null
  paymentMethod: 'mollie' | 'cash'
}

// ─── HTML builder ───────────────────────────────────────────────────────────

function buildOwnerEmailHtml(d: OrderEmailData): string {
  const rows = d.items
    .map((item) => {
      const name = item.type === 'product' ? item.productName : item.comboName
      const lineTotal =
        item.type === 'product'
          ? item.unitPriceInCents * item.quantity
          : item.totalPriceInCents * item.quantity
      return `<tr>
        <td style="padding:6px 12px;border-bottom:1px solid #f0e8da">${item.quantity}× ${name}</td>
        <td style="padding:6px 12px;border-bottom:1px solid #f0e8da;text-align:right">${formatPrice(lineTotal)}</td>
      </tr>`
    })
    .join('')

  const dateStr = d.deliveryDate
    ? new Date(d.deliveryDate).toLocaleDateString('en-NL', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
      })
    : 'TBD'

  const payLabel = d.paymentMethod === 'cash' ? 'Cash on Delivery' : 'Online (Mollie) — payment pending'

  return `<!DOCTYPE html>
<html lang="en">
<body style="font-family:sans-serif;color:#3D2416;max-width:600px;margin:0 auto;padding:24px">
  <h1 style="color:#C47028;font-size:24px;margin-bottom:4px">New Order — Sunday Swirls</h1>
  <p style="color:#888;margin-top:0">Order ID: <code>${d.orderId}</code></p>

  <h2 style="font-size:16px;margin-top:24px;border-bottom:2px solid #f0e8da;padding-bottom:6px">Customer</h2>
  <table cellpadding="0" cellspacing="0" style="width:100%">
    <tr><td style="padding:4px 0;color:#888;width:120px">Name</td><td>${d.customer.name}</td></tr>
    <tr><td style="padding:4px 0;color:#888">Email</td><td><a href="mailto:${d.customer.email}">${d.customer.email}</a></td></tr>
    <tr><td style="padding:4px 0;color:#888">Phone</td><td>${d.customer.phone}</td></tr>
  </table>

  <h2 style="font-size:16px;margin-top:24px;border-bottom:2px solid #f0e8da;padding-bottom:6px">Delivery</h2>
  <table cellpadding="0" cellspacing="0" style="width:100%">
    <tr><td style="padding:4px 0;color:#888;width:120px">Address</td><td>${d.address}</td></tr>
    <tr><td style="padding:4px 0;color:#888">Date</td><td>${dateStr}</td></tr>
    <tr><td style="padding:4px 0;color:#888">Time</td><td>${d.deliveryTime}</td></tr>
  </table>

  <h2 style="font-size:16px;margin-top:24px;border-bottom:2px solid #f0e8da;padding-bottom:6px">Order Items</h2>
  <table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">
    ${rows}
    <tr>
      <td style="padding:10px 12px;font-weight:bold">Total</td>
      <td style="padding:10px 12px;font-weight:bold;text-align:right">${formatPrice(d.totalCents)}</td>
    </tr>
  </table>

  <h2 style="font-size:16px;margin-top:24px;border-bottom:2px solid #f0e8da;padding-bottom:6px">Payment</h2>
  <p style="margin:4px 0">${payLabel}</p>

  <p style="margin-top:32px;font-size:12px;color:#aaa">Sunday Swirls order system — reply to this email to contact the customer.</p>
</body>
</html>`
}

// ─── Send ────────────────────────────────────────────────────────────────────

export async function sendOrderEmailToOwner(data: OrderEmailData) {
  const ownerEmail = process.env.OWNER_EMAIL
  if (!ownerEmail) throw new Error('OWNER_EMAIL env var not set')

  const from = process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev'

  return client.emails.send({
    from,
    to: ownerEmail,
    // Reply-to lets the owner reply directly to the customer
    replyTo: data.customer.email,
    subject: `New Order — ${data.customer.name} — ${formatPrice(data.totalCents)}`,
    html: buildOwnerEmailHtml(data),
  })
}
