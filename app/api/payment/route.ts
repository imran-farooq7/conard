import prisma from "@/utils/prisma";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export const POST = async (req: NextRequest) => {
  const headers = new Headers(req.headers);
  const origin = headers.get("origin");
  const { cartId, orderId } = await req.json();
  console.log(cartId, "from url");
  const order = await prisma.order.findFirst({
    where: {
      id: Number(orderId),
    },
  });
  const cart = await prisma.cart.findUnique({
    where: {
      id: Number(cartId),
    },
    include: {
      cartItems: {
        include: {
          product: true,
        },
      },
    },
  });
  if (!cart || !order) {
    return NextResponse.json(null, { status: 404, statusText: "not found" });
  }
  const line_items = cart.cartItems.map((item) => {
    return {
      quantity: item.amount,
      price_data: {
        currency: "usd",
        product_data: {
          name: item.product.name,
          images: [item.product.image],
        },
        unit_amount: item.product.price * 100,
      },
    };
  });
  try {
    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded",
      metadata: { orderId, cartId },
      line_items: line_items,
      mode: "payment",
      return_url: `${origin}/api/confirm?session_id={CHECKOUT_SESSION_ID}`,
    });
    return NextResponse.json({ clientSecret: session.client_secret });
  } catch (error) {
    return NextResponse.json(null, {
      status: 500,
      statusText: "internal server error",
    });
  }
};
