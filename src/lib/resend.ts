import { Resend } from 'resend'
import { formatPrice } from '@/shared/utils/format-price'
import type { CartItem } from '@/features/cart/types/cart.types'

const client = new Resend(process.env.RESEND_API_KEY!)

// ─── Shared types ────────────────────────────────────────────────────────────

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

// ─── Shared helpers ───────────────────────────────────────────────────────────

function formatDate(d: string | null) {
  if (!d) return 'TBD — to be confirmed'
  return new Date(d).toLocaleDateString('en-NL', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })
}

function itemRows(items: CartItem[]) {
  return items.map((item) => {
    const name = item.type === 'product' ? item.productName : item.comboName
    const lineTotal =
      item.type === 'product'
        ? item.unitPriceInCents * item.quantity
        : item.totalPriceInCents * item.quantity
    return `<tr>
      <td style="padding:6px 12px;border-bottom:1px solid #f0e8da;color:#3D2416">${item.quantity}× ${name}</td>
      <td style="padding:6px 12px;border-bottom:1px solid #f0e8da;text-align:right;color:#3D2416">${formatPrice(lineTotal)}</td>
    </tr>`
  }).join('')
}

// ─── Owner notification email ─────────────────────────────────────────────────

function buildOwnerEmailHtml(d: OrderEmailData): string {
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
    <tr><td style="padding:4px 0;color:#888">Date</td><td>${formatDate(d.deliveryDate)}</td></tr>
    <tr><td style="padding:4px 0;color:#888">Time</td><td>${d.deliveryTime}</td></tr>
  </table>

  <h2 style="font-size:16px;margin-top:24px;border-bottom:2px solid #f0e8da;padding-bottom:6px">Items</h2>
  <table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">
    ${itemRows(d.items)}
    <tr>
      <td style="padding:10px 12px;font-weight:bold">Total</td>
      <td style="padding:10px 12px;font-weight:bold;text-align:right">${formatPrice(d.totalCents)}</td>
    </tr>
  </table>

  <h2 style="font-size:16px;margin-top:24px;border-bottom:2px solid #f0e8da;padding-bottom:6px">Payment</h2>
  <p style="margin:4px 0">${payLabel}</p>

  <p style="margin-top:32px;font-size:12px;color:#aaa">Reply to this email to contact the customer directly.</p>
</body></html>`
}

export async function sendOrderEmailToOwner(data: OrderEmailData) {
  const ownerEmail = process.env.OWNER_EMAIL
  if (!ownerEmail) throw new Error('OWNER_EMAIL env var not set')
  const from = process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev'

  return client.emails.send({
    from,
    to: ownerEmail,
    replyTo: data.customer.email,
    subject: `New Order — ${data.customer.name} — ${formatPrice(data.totalCents)}`,
    html: buildOwnerEmailHtml(data),
  })
}

// ─── Customer receipt email ───────────────────────────────────────────────────

function buildReceiptHtml(d: OrderEmailData): string {
  const shortId   = d.orderId.slice(0, 8).toUpperCase()
  const payLabel  = d.paymentMethod === 'cash' ? 'Cash on Delivery' : 'Pay Online (Mollie) — we will send a payment link'

  return `<!DOCTYPE html>
<html lang="en">
<body style="font-family:sans-serif;color:#3D2416;max-width:600px;margin:0 auto;padding:0">

  <!-- Header band -->
  <div style="background:#3D2416;padding:28px 24px;text-align:center">
    <p style="margin:0;font-size:22px;font-weight:bold;color:#FFF3D0;letter-spacing:0.5px">Sunday Swirls</p>
    <p style="margin:4px 0 0;font-size:13px;color:#c9a97a">Handmade cinnamon rolls · Enschede</p>
  </div>

  <!-- Body -->
  <div style="padding:28px 24px">

    <h1 style="font-size:22px;margin:0 0 6px;color:#C47028">Your order is confirmed!</h1>
    <p style="margin:0 0 4px;font-size:15px">Hi ${d.customer.name},</p>
    <p style="margin:0 0 20px;font-size:15px;color:#666">
      Thank you for your order! We will bake your rolls fresh and deliver them at your chosen time.
    </p>

    <!-- Order reference -->
    <div style="background:#FFF3D0;border-radius:8px;padding:12px 16px;margin-bottom:20px;font-size:14px">
      <strong>Order reference:</strong> #${shortId}
    </div>

    <!-- Items table -->
    <h2 style="font-size:15px;margin:0 0 8px;border-bottom:2px solid #f0e8da;padding-bottom:6px">What you ordered</h2>
    <table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin-bottom:16px">
      ${itemRows(d.items)}
      <tr style="background:#FFF3D0">
        <td style="padding:10px 12px;font-weight:bold;font-size:15px">Total</td>
        <td style="padding:10px 12px;font-weight:bold;text-align:right;font-size:15px">${formatPrice(d.totalCents)}</td>
      </tr>
    </table>

    <!-- Delivery details -->
    <h2 style="font-size:15px;margin:0 0 8px;border-bottom:2px solid #f0e8da;padding-bottom:6px">Delivery details</h2>
    <table cellpadding="0" cellspacing="0" style="width:100%;margin-bottom:16px">
      <tr><td style="padding:4px 0;color:#888;width:110px;font-size:14px">Address</td><td style="font-size:14px">${d.address}</td></tr>
      <tr><td style="padding:4px 0;color:#888;font-size:14px">Date</td><td style="font-size:14px">${formatDate(d.deliveryDate)}</td></tr>
      <tr><td style="padding:4px 0;color:#888;font-size:14px">Time</td><td style="font-size:14px">${d.deliveryTime}</td></tr>
    </table>

    <!-- Payment -->
    <h2 style="font-size:15px;margin:0 0 8px;border-bottom:2px solid #f0e8da;padding-bottom:6px">Payment</h2>
    <p style="font-size:14px;margin:0 0 24px;color:#555">${payLabel}</p>

    <!-- Closing note -->
    <p style="font-size:14px;color:#666;border-top:1px solid #f0e8da;padding-top:16px;margin-top:0">
      Questions? Reply to this email and we will get back to you.
      <br>Can't wait to deliver your rolls! 🌀
    </p>
  </div>

  <!-- Footer -->
  <div style="background:#f7f0e3;padding:16px 24px;text-align:center;font-size:12px;color:#999">
    Sunday Swirls · Enschede, Netherlands
  </div>

</body></html>`
}

export async function sendReceiptEmailToCustomer(data: OrderEmailData) {
  const shortId = data.orderId.slice(0, 8).toUpperCase()
  const from    = process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev'

  return client.emails.send({
    from,
    to: data.customer.email,
    subject: `Order Confirmed #${shortId} — Sunday Swirls`,
    html: buildReceiptHtml(data),
  })
}
