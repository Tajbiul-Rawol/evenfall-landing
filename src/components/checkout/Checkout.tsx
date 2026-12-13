"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "@/components/icons";
import { Crescent } from "@/components/Logo";
import { useHasLoaded } from "@/components/shop/cartStore";
import { RadioDot, optionCard } from "@/components/shop/Offer";
import { useShop } from "@/components/shop/ShopProvider";
import type { CartLine } from "@/lib/cart";
import {
  AU_STATES,
  EMPTY_FIELDS,
  SHIPPING_OPTIONS,
  shippingCents,
  validateCheckout,
  type CheckoutErrors,
  type CheckoutFields,
  type ShippingMethod,
} from "@/lib/checkout";
import { FREE_SHIPPING_CENTS, formatAud } from "@/lib/pricing";
import { OrderSummary } from "./OrderSummary";

type PlacedOrder = {
  number: string;
  lines: CartLine[];
  fields: CheckoutFields;
  method: ShippingMethod;
  shippingCents: number;
};

// Field order on the page, used to move focus to the first field that needs fixing.
const FIELD_ORDER: (keyof CheckoutFields)[] = [
  "email",
  "firstName",
  "lastName",
  "address",
  "apartment",
  "suburb",
  "state",
  "postcode",
  "phone",
];

const card = "rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8";
const input =
  "w-full rounded-xl border border-white/10 bg-night-900 px-4 py-3 text-white placeholder:text-zinc-500 transition outline-none hover:border-white/20 focus:border-violet-300/70 focus:ring-2 focus:ring-violet-300/25 aria-invalid:border-rose-400/70";

function StepHeading({ step, id, children }: { step: number; id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="flex items-center gap-3 font-display text-3xl text-white">
      <span className="grid size-8 place-items-center rounded-full border border-violet-300/40 bg-violet-300/10 font-sans text-sm font-semibold text-violet-200">
        {step}
      </span>
      {children}
    </h2>
  );
}

type FieldProps = {
  name: keyof CheckoutFields;
  label: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: (props: {
    id: string;
    name: string;
    "aria-invalid": boolean;
    "aria-describedby"?: string;
    className: string;
  }) => React.ReactNode;
};

function Field({ name, label, error, optional, className = "", children }: FieldProps) {
  const id = `checkout-${name}`;
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm text-zinc-300">
        {label}
        {optional && <span className="text-zinc-400"> (optional)</span>}
      </label>
      {children({
        id,
        name,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
        className: input,
      })}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}

export function Checkout() {
  const { lines, subtotalCents, clear } = useShop();
  const loaded = useHasLoaded();
  const [fields, setFields] = useState<CheckoutFields>(EMPTY_FIELDS);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [method, setMethod] = useState<ShippingMethod>("standard");
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState<PlacedOrder | null>(null);
  const confirmationRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the confirmation so screen readers announce it.
  useEffect(() => {
    if (order) {
      window.scrollTo({ top: 0 });
      confirmationRef.current?.focus();
    }
  }, [order]);

  const shipping = shippingCents(method, subtotalCents);
  const errorCount = Object.keys(errors).length;

  function update(name: keyof CheckoutFields, value: string) {
    const next = { ...fields, [name]: value };
    setFields(next);
    // After the first submit, errors clear as soon as a field is fixed.
    if (attempted) setErrors(validateCheckout(next));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateCheckout(fields);
    setErrors(found);
    setAttempted(true);

    const firstInvalid = FIELD_ORDER.find((name) => found[name]);
    if (firstInvalid) {
      document.getElementById(`checkout-${firstInvalid}`)?.focus();
      return;
    }

    // Nothing is sent anywhere: this demo only pretends to place the order.
    setPlacing(true);
    const number = `EVF-${String(crypto.getRandomValues(new Uint32Array(1))[0] % 1_000_000).padStart(6, "0")}`;
    window.setTimeout(() => {
      setOrder({ number, lines, fields, method, shippingCents: shipping });
      clear();
      setPlacing(false);
    }, 900);
  }

  if (!loaded) {
    return (
      <div className="grid min-h-[50vh] place-items-center" aria-busy="true">
        <Crescent className="size-8 animate-pulse text-zinc-600" />
        <span className="sr-only">Loading your cart</span>
      </div>
    );
  }

  if (order) return <Confirmation order={order} headingRef={confirmationRef} />;

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-md flex-col items-center justify-center text-center">
        <Crescent className="size-10 text-zinc-600" />
        <h1 className="mt-5 font-display text-5xl text-white">Your cart is empty</h1>
        <p className="mt-3 text-zinc-400">Pick a pack first, then come back here to check out.</p>
        <Link
          href="/#shop"
          className="mt-8 rounded-full bg-white px-6 py-3 font-semibold text-night-950 transition hover:bg-violet-100"
        >
          Shop the launch
        </Link>
      </div>
    );
  }

  const field = (name: keyof CheckoutFields) => ({
    value: fields[name],
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => update(name, event.target.value),
  });

  return (
    <>
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.2em] text-violet-300 uppercase">Checkout</p>
        <h1 className="mt-4 font-display text-5xl leading-[0.95] text-white sm:text-6xl">
          Almost time to{" "}
          <em className="bg-linear-to-r from-violet-200 to-amber-100 bg-clip-text pr-2 text-transparent">unwind</em>
        </h1>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_26rem] lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:order-last lg:self-start">
          <OrderSummary
            lines={lines}
            shippingCents={shipping}
            shippingLabel={SHIPPING_OPTIONS[method].title}
            editable
          />
        </div>

        <form noValidate onSubmit={handleSubmit} className="space-y-6" aria-describedby="demo-note">
          <section aria-labelledby="contact-title" className={card}>
            <StepHeading step={1} id="contact-title">
              Contact
            </StepHeading>
            <div className="mt-6 grid gap-5">
              <Field name="email" label="Email" error={errors.email}>
                {(props) => (
                  <input type="email" autoComplete="email" placeholder="you@example.com" {...props} {...field("email")} />
                )}
              </Field>
            </div>
          </section>

          <section aria-labelledby="delivery-title" className={card}>
            <StepHeading step={2} id="delivery-title">
              Delivery
            </StepHeading>
            <p className="mt-2 text-sm text-zinc-400">We deliver within Australia.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field name="firstName" label="First name" error={errors.firstName}>
                {(props) => <input type="text" autoComplete="given-name" {...props} {...field("firstName")} />}
              </Field>
              <Field name="lastName" label="Last name" error={errors.lastName}>
                {(props) => <input type="text" autoComplete="family-name" {...props} {...field("lastName")} />}
              </Field>
              <Field name="address" label="Street address" error={errors.address} className="sm:col-span-2">
                {(props) => <input type="text" autoComplete="address-line1" {...props} {...field("address")} />}
              </Field>
              <Field name="apartment" label="Apartment, unit or suite" optional className="sm:col-span-2">
                {(props) => <input type="text" autoComplete="address-line2" {...props} {...field("apartment")} />}
              </Field>
              <Field name="suburb" label="Suburb" error={errors.suburb} className="sm:col-span-2">
                {(props) => <input type="text" autoComplete="address-level2" {...props} {...field("suburb")} />}
              </Field>
              <Field name="state" label="State or territory" error={errors.state}>
                {(props) => (
                  <select autoComplete="address-level1" {...props} {...field("state")}>
                    <option value="" disabled>
                      Choose…
                    </option>
                    {AU_STATES.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                )}
              </Field>
              <Field name="postcode" label="Postcode" error={errors.postcode}>
                {(props) => (
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={4}
                    {...props}
                    {...field("postcode")}
                  />
                )}
              </Field>
              <Field name="phone" label="Phone, for delivery updates" error={errors.phone} optional className="sm:col-span-2">
                {(props) => <input type="tel" autoComplete="tel" {...props} {...field("phone")} />}
              </Field>
            </div>
          </section>

          <section aria-labelledby="shipping-title" className={card}>
            <StepHeading step={3} id="shipping-title">
              Shipping
            </StepHeading>
            <fieldset className="mt-6 grid gap-3">
              <legend className="sr-only">Shipping method</legend>
              {(Object.keys(SHIPPING_OPTIONS) as ShippingMethod[]).map((value) => {
                const option = SHIPPING_OPTIONS[value];
                const cost = shippingCents(value, subtotalCents);
                return (
                  <label key={value} className={optionCard}>
                    <input
                      type="radio"
                      name="shipping"
                      value={value}
                      checked={method === value}
                      onChange={() => setMethod(value)}
                      className="sr-only"
                    />
                    <RadioDot />
                    <span className="flex-1">
                      <span className="block font-medium text-white">{option.title}</span>
                      <span className="mt-0.5 block text-sm text-zinc-400">{option.eta}</span>
                    </span>
                    <span className="font-medium text-white tabular-nums">{cost === 0 ? "Free" : formatAud(cost)}</span>
                  </label>
                );
              })}
            </fieldset>
            {method === "standard" && shipping > 0 && (
              <p className="mt-4 text-sm text-zinc-400">
                Standard shipping is free on orders over {formatAud(FREE_SHIPPING_CENTS)}.
              </p>
            )}
          </section>

          <section aria-labelledby="payment-title" className={card}>
            <StepHeading step={4} id="payment-title">
              Payment
            </StepHeading>
            <div
              id="demo-note"
              className="mt-6 flex gap-4 rounded-2xl border border-moon/20 bg-moon/[0.05] p-5 text-sm leading-relaxed text-zinc-300"
            >
              <Crescent className="mt-0.5 size-5 shrink-0 text-moon" />
              <p>
                <span className="font-medium text-white">This is a portfolio demo.</span> There is no payment step:
                no card details are asked for, nothing is charged and nothing ships. Your details stay in this browser
                tab.
              </p>
            </div>
          </section>

          <div>
            <button
              type="submit"
              disabled={placing}
              className="w-full rounded-full bg-white py-4 font-semibold text-night-950 transition hover:bg-violet-100 disabled:cursor-wait disabled:opacity-70"
            >
              {placing ? "Placing your order…" : `Place demo order · ${formatAud(subtotalCents + shipping)}`}
            </button>
            <p className="mt-3 min-h-5 text-center text-sm text-rose-300" role="alert">
              {attempted && errorCount > 0
                ? `Check the ${errorCount === 1 ? "field" : `${errorCount} fields`} marked above.`
                : ""}
            </p>
          </div>
        </form>
      </div>
    </>
  );
}

function Confirmation({
  order,
  headingRef,
}: {
  order: PlacedOrder;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const { fields } = order;
  const option = SHIPPING_OPTIONS[order.method];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_26rem] lg:gap-12">
      <div>
        <div className="grid size-14 place-items-center rounded-full border border-moon/30 bg-moon/10 text-moon">
          <CheckIcon className="size-7" />
        </div>
        <p className="mt-8 text-xs font-medium tracking-[0.2em] text-violet-300 uppercase">Order {order.number}</p>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mt-4 font-display text-5xl leading-[0.95] text-white outline-none sm:text-6xl"
        >
          Thank you,{" "}
          <em className="bg-linear-to-r from-violet-200 to-amber-100 bg-clip-text pr-2 text-transparent">
            {fields.firstName.trim()}
          </em>
        </h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-zinc-400">
          Your order is confirmed. Since this is a demo, nothing was charged and no jars are on their way, but this is
          what you would see.
        </p>

        <dl className={`${card} mt-10 grid gap-6 text-sm sm:grid-cols-2`}>
          <div>
            <dt className="text-zinc-400">Confirmation sent to</dt>
            <dd className="mt-1 break-all text-white">{fields.email.trim()}</dd>
          </div>
          <div>
            <dt className="text-zinc-400">Shipping</dt>
            <dd className="mt-1 text-white">
              {option.title}, {option.eta}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-zinc-400">Delivering to</dt>
            <dd className="mt-1 leading-relaxed text-white">
              {fields.firstName.trim()} {fields.lastName.trim()}
              <br />
              {[fields.apartment.trim(), fields.address.trim()].filter(Boolean).join(", ")}
              <br />
              {fields.suburb.trim()} {fields.state} {fields.postcode.trim()}
            </dd>
          </div>
        </dl>

        <Link
          href="/"
          className="mt-10 inline-block rounded-full border border-white/15 px-6 py-3 font-medium text-white transition hover:bg-white/10"
        >
          Back to Evenfall
        </Link>
      </div>

      <div className="lg:self-start">
        <OrderSummary lines={order.lines} shippingCents={order.shippingCents} shippingLabel={option.title} />
      </div>
    </div>
  );
}
