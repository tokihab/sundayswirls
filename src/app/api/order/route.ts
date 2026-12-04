import { type NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { sendOrderEmailToOwner } from '@/lib/resend'
import type { CartItem } from '@/features/cart/types/cart.types'

// ─── Request body shape ──────────────────────────────────────────────────────

interface OrderBody {
  customer: { name: string; email: string; phone: string }
  items: CartItem[]
  totalCents: number
  address: string
  deliveryTime: string
  deliveryDate: string | null
  paymentMethod: 'mollie' | 'cash'
}

// ─── POST /api/order ─────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body: OrderBody = await req.json()
    const { customer, items, totalCents, address, deliveryTime, deliveryDate, paymentMethod } = body

    // ── 1. Basic server-side validation ───────────────────────────────────
    if (!customer?.name || !customer?.email || !customer?.phone) {
      return NextResponse.json({ error: 'Customer name, email, and phone are required.' }, { status: 400 })
    }
    if (!address || !deliveryTime) {
      return NextResponse.json({ error: 'Address and delivery time are required.' }, { status: 400 })
    }
    if (!items?.length) {
      return NextResponse.json({ error: 'Cart is empty.' }, { status: 400 })
    }

    // ── 2. Insert order in Supabase (service role bypasses RLS) ───────────
    const db = supabaseAdmin()
    const { data: order, error: dbError } = await db
      .from('orders')
      .insert({
        // user_id intentionally null until full auth is wired
        customer_name:  customer.name,
        customer_email: customer.email,
        customer_phone: customer.phone,
        items,
        total_cents:    totalCents,
        address,
        delivery_time:  deliveryTime,
        delivery_date:  deliveryDate ?? null,
        status: paymentMethod === 'cash' ? 'pending_cash' : 'pending',
      })
      .select('id')
      .single()

    if (dbError) {
      console.error('Supabase insert error:', dbError)
      return NextResponse.json({ error: 'Could not save order.' }, { status: 500 })
    }

    // ── 3. Send owner notification email via Resend ───────────────────────
    try {
      await sendOrderEmailToOwner({
        orderId: order.id,
        customer,
        items,
        totalCents,
        address,
        deliveryTime,
        deliveryDate,
        paymentMethod,
      })
    } catch (emailErr) {
      // Email failure should NOT fail the whole order — log and continue
      console.error('Resend email error:', emailErr)
    }

    // ── 4. Payment handling ────────────────────────────────────────────────

    if (paymentMethod === 'mollie') {
      // ── Mollie skeleton — replace with real API call when key is live ────
      //
      // import createMollieClient from '@mollie/api-client'
      // const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! })
      //
      // const payment = await mollie.payments.create({
      //   amount: { currency: 'EUR', value: (totalCents / 100).toFixed(2) },
      //   description: `Sunday Swirls Order #${order.id.slice(0, 8)}`,
      //   redirectUrl: `${process.env.NEXT_PUBLIC_SITE_URL}/order/success?id=${order.id}`,
      //   webhookUrl:  `${process.env.NEXT_PUBLIC_SITE_URL}/api/webhooks/mollie`,
      //   metadata: { orderId: order.id },
      // })
      //
      // await db.from('orders').update({ mollie_payment_id: payment.id }).eq('id', order.id)
      //
      // return NextResponse.json({ success: true, orderId: order.id, checkoutUrl: payment.getCheckoutUrl() })

      // Temporary: treat as cash order until Mollie key is live
      return NextResponse.json({
        success: true,
        orderId: order.id,
        message: 'Order placed! Online payment will be available soon — we will contact you to confirm.',
      })
    }

    // Cash on delivery
    return NextResponse.json({
      success: true,
      orderId: order.id,
      message: 'Order placed! We will confirm your order by email soon.',
    })

  } catch (err) {
    console.error('POST /api/order unexpected error:', err)
    return NextResponse.json({ error: 'Unexpected server error.' }, { status: 500 })
  }
}
