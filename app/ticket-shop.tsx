"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { describeItems, euro, event, paymentMethods, tiers, type TierId } from "@/lib/event";
import { Icon } from "./icons";
import { buyTickets, type CheckoutState } from "./tickets/actions";

const HOLD_SECONDS = 10 * 60;
const none = { early: 0, regular: 0, "night-plus": 0 } satisfies Record<TierId, number>;

/** "E · Tickets — unlocked" and "F · Checkout": shown only to browsers with a valid age pass. */
export default function TicketShop({ verifiedAt }: { verifiedAt: string }) {
  const [qty, setQty] = useState<Record<TierId, number>>(none);
  const [open, setOpen] = useState(false);
  const count = Object.values(qty).reduce((a, b) => a + b, 0);
  const items = tiers.map((tier) => ({ tierId: tier.id as TierId, quantity: qty[tier.id] }));
  const subtotal = tiers.reduce((sum, tier) => sum + qty[tier.id] * tier.priceEur, 0);

  const change = (id: TierId, delta: number) =>
    setQty((current) => {
      const next = current[id] + delta;
      if (next < 0 || count + delta > event.maxPerOrder) return current;
      return { ...current, [id]: next };
    });

  return (
    <div className="shop">
      <div className="verified-banner">
        <Icon name="shield" size={28} />
        <div>
          <p className="strong">Age verified — tickets unlocked.</p>
          <p className="body-s secondary">
            Urban received exactly one answer: Over 18 = yes. Nothing else left your wallet.
          </p>
        </div>
        <p className="mono-s secondary">Verified {verifiedAt} · this session</p>
      </div>

      <div className="cards">
        {tiers.map((tier) => (
          <article key={tier.id} className={qty[tier.id] > 0 ? "ticket-card selected" : "ticket-card"}>
            <div className="ticket-top">
              <div className="ticket-row">
                <span className="mono-s tertiary">{tier.no}</span>
                {"flag" in tier && <span className="flag mono-s secondary">{tier.flag}</span>}
              </div>
              <h3 className="display-m">{tier.name}</h3>
              <p className="body-s secondary">{tier.blurb}</p>
              <ul className="perks">
                {tier.perks.map((perk) => (
                  <li key={perk}>
                    <Icon name="check" size={16} /> {perk}
                  </li>
                ))}
              </ul>
            </div>
            <div className="perforation" />
            <div className="ticket-bottom">
              <div>
                <p className="price">€{tier.priceEur}</p>
                <p className="mono-s tertiary">incl. 19% VAT</p>
              </div>
              <div className="qty-stepper" role="group" aria-label={`${tier.name} tickets`}>
                <button
                  type="button"
                  aria-label={`One ${tier.name} ticket less`}
                  disabled={qty[tier.id] === 0}
                  onClick={() => change(tier.id, -1)}
                >
                  <Icon name="minus" size={20} />
                </button>
                <output aria-live="polite">{qty[tier.id]}</output>
                <button
                  type="button"
                  aria-label={`One ${tier.name} ticket more`}
                  disabled={count >= event.maxPerOrder}
                  onClick={() => change(tier.id, 1)}
                >
                  <Icon name="plus" size={20} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="selection-bar">
        <div className="selection">
          <Icon name="ticket" size={24} />
          <p className="strong">{count ? describeItems(items) : "No tickets selected"}</p>
          <p className="body-s secondary">
            Neon Nights · {event.dateShort.replace("SA", "Sa")} · {event.venue}
          </p>
        </div>
        <div className="selection-total">
          <p className="mono-s secondary">Total</p>
          <p className="amount">{euro(subtotal)}</p>
        </div>
        <button type="button" className="btn btn-primary btn-lg" disabled={!count} onClick={() => setOpen(true)}>
          Continue to checkout <Icon name="arrow-right" size={20} />
        </button>
      </div>
      {count >= event.maxPerOrder && (
        <p className="mono-s secondary">Up to {event.maxPerOrder} tickets per order.</p>
      )}

      {open && <Checkout items={items} subtotal={subtotal} onClose={() => setOpen(false)} />}
    </div>
  );
}

function Checkout({
  items,
  subtotal,
  onClose,
}: {
  items: { tierId: TierId; quantity: number }[];
  subtotal: number;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [state, formAction, pending] = useActionState<CheckoutState, FormData>(buyTickets, {});
  const [left, setLeft] = useState(HOLD_SECONDS);
  const total = subtotal + event.bookingFeeEur;

  useEffect(() => {
    dialog.current?.showModal();
    const timer = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (left <= 0) onClose();
  }, [left, onClose]);

  return (
    <dialog ref={dialog} className="drawer" aria-labelledby="checkout-title" onClose={onClose}>
      <form action={formAction} className="drawer-inner">
        <header className="drawer-head">
          <div>
            <h2 id="checkout-title" className="display-m">
              Checkout
            </h2>
            <p className="mono-s secondary hold">
              <Icon name="clock" size={14} /> Tickets held for {String(Math.floor(left / 60)).padStart(2, "0")}:
              {String(left % 60).padStart(2, "0")}
            </p>
          </div>
          <button type="button" className="icon-btn" aria-label="Close checkout" onClick={onClose}>
            <Icon name="close" size={18} />
          </button>
        </header>

        <section className="order-summary" aria-label="Your order">
          <p className="display-s">Neon Nights</p>
          <p className="body-s secondary">
            {event.dateShort.replace("SA", "Sa")} · Doors 23:00 · {event.venue}, {event.city}
          </p>
          <dl>
            {items
              .filter((item) => item.quantity > 0)
              .map((item) => {
                const tier = tiers.find((t) => t.id === item.tierId)!;
                return (
                  <div key={item.tierId}>
                    <dt>
                      {item.quantity} × {tier.name}
                    </dt>
                    <dd>{euro(item.quantity * tier.priceEur)}</dd>
                  </div>
                );
              })}
            <div>
              <dt>Booking fee</dt>
              <dd>{euro(event.bookingFeeEur)}</dd>
            </div>
            <div className="order-total">
              <dt>Total incl. VAT</dt>
              <dd>{euro(total)}</dd>
            </div>
          </dl>
        </section>

        <p className="verified-row">
          <span>
            <Icon name="shield" size={18} /> 18+ verified via EU Wallet
          </span>
          <span className="mono-s tertiary">Only “Over 18” shared</span>
        </p>

        {items.map((item) => (
          <input key={item.tierId} type="hidden" name={`qty-${item.tierId}`} value={item.quantity} />
        ))}
        <label className="input-field">
          <span className="mono-s secondary">Full name</span>
          <input name="name" autoComplete="name" required maxLength={100} />
          <span className="body-s tertiary">For the guest list. Your wallet didn’t share your name — so we ask.</span>
        </label>
        <label className="input-field">
          <span className="mono-s secondary">Email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
          <span className="body-s tertiary">Your tickets arrive here.</span>
        </label>
        <fieldset className="input-field">
          <legend className="mono-s secondary">Pay with</legend>
          <div className="segmented">
            {paymentMethods.map((method, i) => (
              <label key={method}>
                <input type="radio" name="method" value={method} defaultChecked={i === 0} />
                <span>{method}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {state.error && (
          <p className="notice" role="alert">
            <Icon name="alert" size={18} /> {state.error}
          </p>
        )}

        <div className="drawer-foot">
          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={pending}>
            {pending ? "Paying…" : `Pay ${euro(total)}`} <Icon name="lock" size={20} />
          </button>
          <p className="body-s tertiary">
            By paying you accept the AGB. Tickets are personal. Demo shop: no payment is taken.
          </p>
        </div>
      </form>
    </dialog>
  );
}
