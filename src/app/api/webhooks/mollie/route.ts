import { type NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { sendOrderEmailToOwner } from '@/lib/resend'

/**
 * POST /api/webhooks/mollie
 *
 * Mollie sends webhooks as application/x-www-form-urlencoded (not JSON).
 * The body is simply: id=tr_xxxx
 *
 * IMPORTANT: Always re-fetch the payment from Mollie to verify status.
 * Never trust the webhook body alone — it's just a notification trigger.
 */
export async function POST(req: NextRequest) {
  try {
    // ── Parse form-encoded body ────────────────────────────────────────────
    const form = await req.formData()
    const paymentId = form.get('id')?.toString()

    if (!paymentId) {
      return NextResponse.json({ error: 'Missing payment id' }, { status: 400 })
    }

    // ── Fetch real payment status from Mollie ─────────────────────────────
    // Skeleton — uncomment when Mollie API key is live:
    //
    // import createMollieClient from '@mollie/api-client'
    // const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! })
    // const payment = await mollie.payments.get(paymentId)
    //
    // if (!payment.isPaid()) {
    //   // Not paid yet (pending, failed, expired) — do nothing
    //   return NextResponse.json({ received: true })
    // }
    //
    // const orderId = payment.metadata?.orderId
    // if (!orderId) return NextResponse.json({ error: 'No orderId in metadata' }, { status: 400 })

    // ── Update order status in Supabase ───────────────────────────────────
    // const db = supabaseAdmin()
    // const { data: order } = await db
    //   .from('orders')
    //   .update({ status: 'paid', mollie_payment_id: paymentId })
    //   .eq('id', orderId)
    //   .select()
    //   .single()
    //
    // Send confirmation email once wired...

    console.log('[Mollie webhook] received payment id:', paymentId, '— skeleton, no action taken')
    return NextResponse.json({ received: true })

  } catch (err) {
    console.error('[Mollie webhook] error:', err)
    return NextResponse.json({ error: 'Webhook handler error' }, { status: 500 })
  }
}
