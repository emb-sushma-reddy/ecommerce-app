"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [ordered, setOrdered] = useState(false);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  async function placeOrder() {
    if (submitting || items.length === 0) return;

    setSubmitting(true);
    setMessage("");
    try {
      const response = await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      if (!response.ok) {
        throw new Error(`Order request failed (${response.status})`);
      }
      clearCart();
      setOrdered(true);
    } catch (error) {
      console.error("Could not place order:", error);
      setMessage("Could not place your order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10 text-gray-900">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
          &larr; Back to store
        </Link>
        <h1 className="mt-6 text-3xl font-bold">Checkout</h1>

        <section aria-labelledby="summary-heading" className="mt-6 rounded-lg bg-white p-6 shadow">
          <h2 id="summary-heading" className="text-xl font-bold">Order summary</h2>
          {ordered ? (
            <p role="status" className="mt-4 text-green-700">Order submitted successfully.</p>
          ) : items.length === 0 ? (
            <p className="mt-4 text-gray-600">Your cart is empty. Add items from the store to check out.</p>
          ) : (
            <ul className="mt-4 divide-y divide-gray-200">
              {items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-600">
                      ${item.price.toFixed(2)} each &middot; Quantity: {item.quantity}
                    </p>
                  </div>
                  <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
          {!ordered && (
            <>
              <p className="mt-4 flex justify-between border-t border-gray-200 pt-4 text-lg font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </p>
              {message && <p role="alert" className="mt-4 text-red-700">{message}</p>}
              <button
                type="button"
                onClick={placeOrder}
                disabled={items.length === 0 || submitting}
                className="mt-6 w-full rounded-md bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                {submitting ? "Placing order..." : "Place Order"}
              </button>
            </>
          )}
        </section>
      </div>
    </main>
  );
}