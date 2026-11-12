import Razorpay from "razorpay";
import { NextResponse } from "next/server";

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// The enquiry fee is set here on the server. The browser used to send the
// amount, which let anyone create a ₹1 order and still get a valid payment.
const ENQUIRY_FEE_INR = 99;

export async function POST() {
  try {
    const order = await razorpay.orders.create({
      amount: ENQUIRY_FEE_INR * 100,
      currency: "INR",
    });
    return NextResponse.json(order);
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ error: "Could not create order" }, { status: 500 });
  }
}
