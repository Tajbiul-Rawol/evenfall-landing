// Checkout rules: shipping, GST and form validation. Plain TypeScript so it can be unit tested.
import { FREE_SHIPPING_CENTS } from "./pricing.ts";

export type ShippingMethod = "standard" | "express";

export const SHIPPING_OPTIONS: Record<ShippingMethod, { title: string; eta: string; cents: number }> = {
  standard: { title: "Standard", eta: "3 to 5 business days", cents: 995 },
  express: { title: "Express", eta: "1 to 2 business days", cents: 1495 },
};

/** Standard shipping is free over the threshold. Express always costs extra. */
export function shippingCents(method: ShippingMethod, subtotalCents: number): number {
  if (method === "standard" && subtotalCents >= FREE_SHIPPING_CENTS) return 0;
  return SHIPPING_OPTIONS[method].cents;
}

/** Australian prices include 10% GST, so the GST part of a total is one eleventh of it. */
export function gstIncludedCents(totalCents: number): number {
  return Math.round(totalCents / 11);
}

export const AU_STATES = ["ACT", "NSW", "NT", "QLD", "SA", "TAS", "VIC", "WA"] as const;

export type CheckoutFields = {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  apartment: string;
  suburb: string;
  state: string;
  postcode: string;
  phone: string;
};

export type CheckoutErrors = Partial<Record<keyof CheckoutFields, string>>;

export const EMPTY_FIELDS: CheckoutFields = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  apartment: "",
  suburb: "",
  state: "",
  postcode: "",
  phone: "",
};

/** Returns a message for each field that needs fixing; an empty object means the form is valid. */
export function validateCheckout(fields: CheckoutFields): CheckoutErrors {
  const errors: CheckoutErrors = {};
  const value = (key: keyof CheckoutFields) => fields[key].trim();

  if (!value("email")) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) errors.email = "Enter an email like name@example.com.";

  if (!value("firstName")) errors.firstName = "Enter your first name.";
  if (!value("lastName")) errors.lastName = "Enter your last name.";
  if (!value("address")) errors.address = "Enter your street address.";
  if (!value("suburb")) errors.suburb = "Enter your suburb.";
  if (!(AU_STATES as readonly string[]).includes(value("state"))) errors.state = "Choose your state or territory.";

  if (!value("postcode")) errors.postcode = "Enter your postcode.";
  else if (!/^\d{4}$/.test(value("postcode"))) errors.postcode = "Postcodes have 4 digits.";

  const phoneDigits = value("phone").replace(/[\s()+-]/g, "");
  if (value("phone") && !/^\d{8,12}$/.test(phoneDigits)) errors.phone = "Enter a phone number, or leave this empty.";

  return errors;
}
