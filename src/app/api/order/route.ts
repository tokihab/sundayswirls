import { type NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { sendOrderEmailToOwner, sendReceiptEmailToCustomer } from '@/lib/resend'
import type { CartItem } from '@/features/cart/types/cart.types'

interface OrderBody {
  customer: { name: string; email: string; phone: string }
  items: CartItem[]
  totalCents: number
  address: string
  deliveryTime: string
  deliveryDate: string | null
  paymentMethod: 'mollie' | 'cash'
}

export async function POST(req: NextRequest) {
  try {
    const body: OrderBody = await req.json()
    const { customer, items, totalCents, address, deliveryTime, deliveryDate, paymentMethod } = body

    // ── 1. Server-side validation ─────────────────────────────────────────
    if (!customer?.name || !customer?.email || !customer?.phone)
      return NextResponse.json({ error: 'Name, email, and phone are required.' }, { status: 400 })
    if (!address || !deliveryTime)
      return NextResponse.json({ error: 'Address and delivery time are required.' }, { status: 400 })
    if (!items?.length)
      return NextResponse.json({ error: 'Cart is empty.' }, { status: 400 })

    // ── 2. EMAIL first — owner notification + customer receipt ──────────
    //    Both run before the DB so the owner always gets the order.
    const fallbackId = `email-${Date.now()}`
    const emailPayload = { orderId: fallbackId, customer, items, totalCents, address, deliveryTime, deliveryDate, paymentMethod }

    try {
      await sendOrderEmailToOwner(emailPayload)
    } catch (emailErr: unknown) {
      const msg = emailErr instanceof Error ? emailErr.message : String(emailErr)
      console.error('[order] Owner email failed:', msg)
      return NextResponse.json({ error: `Could not send order email: ${msg}` }, { status: 500 })
    }

    // Receipt to customer — non-blocking (don't fail if this errors)
    sendReceiptEmailToCustomer(emailPayload).catch((e: unknown) =>
      console.error('[order] Customer receipt failed:', e instanceof Error ? e.message : e)
    )

    // ── 3. DATABASE — optional, logged but non-blocking ───────────────────
    //    If the Supabase keys are wrong or the SQL hasn't been run yet,
    //    the order still succeeds because the email already went through.
    let orderId = fallbackId
    try {
      const db = supabaseAdmin()
      const { data, error } = await db
        .from('orders')
        .insert({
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

      if (error) {
        // Log the full Supabase error so it's visible in Vercel function logs
        console.error('[order] Supabase insert failed (order still placed via email):', {
          code:    error.code,
          message: error.message,
          details: error.details,
          hint:    error.hint,
        })
      } else if (data?.id) {
        orderId = data.id
      }
    } catch (dbEx: unknown) {
      console.error('[order] Supabase exception (non-fatal):', dbEx instanceof Error ? dbEx.message : dbEx)
    }

    // ── 4. Payment handling ───────────────────────────────────────────────
    if (paymentMethod === 'mollie') {
      // TODO: uncomment when MOLLIE_API_KEY is set
      // const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! })
      // const payment = await mollie.payments.create({ ... })
      // return NextResponse.json({ success: true, orderId, checkoutUrl: payment.getCheckoutUrl() })
      return NextResponse.json({
        success: true,
        orderId,
        message: 'Order received! Online payment is coming soon — we will contact you to confirm and arrange payment.',
      })
    }

    return NextResponse.json({
      success: true,
      orderId,
      message: 'Order placed! Check your email — we will confirm your slot soon.',
    })

  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    console.error('[order] Unexpected error:', msg)
    return NextResponse.json({ error: 'Unexpected server error.' }, { status: 500 })
  }
}
