import prisma from "@/utils/prisma";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
export const GET = async (req: NextRequest) => {
  const { searchParams } = new URL(req.url);
  const session_id = searchParams.get("session_id") as string;
  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);
    const orderId = session.metadata?.orderId;
    const cartId = session.metadata?.cartId;
    if (session.status === "complete") {
      await prisma.order.update({
        where: {
          id: Number(orderId),
        },
        data: {
          isPaid: true,
        },
      });
      await prisma.cart.delete({
        where: {
          id: Number(cartId),
        },
      });
    }
  } catch (error) {
    return NextResponse.json(null, {
      status: 500,
      statusText: "internal server error",
    });
  }
  redirect("/orders");
};
