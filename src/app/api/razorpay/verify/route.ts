import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, userId } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !userId) {
      return NextResponse.json({ error: 'Missing required parameters for validation' }, { status: 400 });
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) {
      return NextResponse.json({ error: 'Razorpay secret key is not set' }, { status: 500 });
    }

    // Verify signature signature = hmac_sha256(orderId + "|" + paymentId, secret)
    const text = `${razorpay_order_id}|${razorpay_payment_id}`;
    const generated_signature = crypto
      .createHmac('sha256', secret)
      .update(text)
      .digest('hex');

    if (generated_signature !== razorpay_signature) {
      return NextResponse.json({ error: 'Payment signature verification failed' }, { status: 400 });
    }

    const supabaseAdmin = getSupabaseAdmin();

    // 1. Update the payment entry in Supabase
    const { error: payDbError } = await supabaseAdmin
      .from('payments')
      .update({
        razorpay_payment_id,
        razorpay_signature,
        status: 'captured',
      })
      .eq('razorpay_order_id', razorpay_order_id);

    if (payDbError) {
      console.warn('Database warning: Could not find or update payment record, proceeding to grant premium anyway.', payDbError);
    }

    // 2. Grant premium privileges to the user profile
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .update({
        is_premium: true,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId);

    if (profileError) {
      console.error('Database error: Failed to activate premium status.', profileError);
      return NextResponse.json({ error: 'Active payment verified but failed to write premium status' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Payment successfully captured and account upgraded to Premium.' });
  } catch (error: any) {
    console.error('Signature verification route error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
