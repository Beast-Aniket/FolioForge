import { NextResponse } from 'next/server';
import { razorpay } from '@/lib/razorpay';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, amount = 299 } = body;

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const options = {
      amount: amount * 100, // Razorpay takes amount in paise (e.g. ₹299 = 29900 paise)
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    // Write to payments table
    const supabaseAdmin = getSupabaseAdmin();
    const { error: dbError } = await supabaseAdmin
      .from('payments')
      .insert({
        user_id: userId,
        razorpay_order_id: order.id,
        amount: amount,
        status: 'created',
      });

    if (dbError) {
      console.error('Database insertion error for order:', dbError);
      return NextResponse.json({ error: 'Failed to register transaction in DB' }, { status: 500 });
    }

    return NextResponse.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error: any) {
    console.error('Razorpay order creation error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
