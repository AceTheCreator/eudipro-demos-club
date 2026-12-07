"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { currentPass, secureCookies } from "@/lib/age-pass";
import { event, paymentMethods, tiers, type TierId } from "@/lib/event";
import { createOrder, ORDER_COOKIE } from "@/lib/orders";

export type CheckoutState = { error?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Demo purchase from the checkout drawer. Checks the age pass again on the
 * server, so the shop cannot be used without a verified wallet. No payment is taken.
 */
export async function buyTickets(_: CheckoutState, formData: FormData): Promise<CheckoutState> {
  if (!(await currentPass())) redirect("/club?age=required#tickets");

  const items = tiers.map((tier) => ({ tierId: tier.id as TierId, quantity: Number(formData.get(`qty-${tier.id}`)) }));
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  if (items.some((item) => !Number.isInteger(item.quantity) || item.quantity < 0) || count < 1 || count > event.maxPerOrder) {
    return { error: `Choose between 1 and ${event.maxPerOrder} tickets.` };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const method = String(formData.get("method") ?? "");
  if (!name || name.length > 100) return { error: "Please enter the name for the guest list." };
  if (!EMAIL.test(email) || email.length > 200) return { error: "Please enter a valid email address." };
  if (!(paymentMethods as readonly string[]).includes(method)) return { error: "Please choose how to pay." };

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * (tiers.find((tier) => tier.id === item.tierId)?.priceEur ?? 0),
    0,
  );
  const order = createOrder({
    name,
    email,
    method,
    items: items.filter((item) => item.quantity > 0),
    tickets: count,
    total: subtotal + event.bookingFeeEur,
  });

  // Only this browser may open the confirmation.
  (await cookies()).set(ORDER_COOKIE, order.id, {
    httpOnly: true,
    sameSite: "lax",
    secure: secureCookies,
    path: "/",
    maxAge: 24 * 3600,
  });
  redirect(`/club?order=${order.id}`);
}
