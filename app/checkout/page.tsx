"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  function placeOrder() {
    setPlaced(true);
    clearCart();
  }

  if (placed) {
    return (
      <div className="rounded-2xl bg-white/5 p-8 text-center">
        <h1 className="text-3xl font-bold text-green-300">Order Placed 🎉</h1>
        <p className="mt-2 text-white/70">
          Your order has been placed successfully.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold">Checkout</h1>

      <div className="rounded-2xl bg-white/5 p-6">
        <h2 className="text-xl font-semibold">Shipping Details</h2>

        <form className="mt-4 grid gap-4">
          <input
            placeholder="Full Name"
            className="w-full rounded-xl bg-black/30 px-4 py-3 outline-none ring-1 ring-white/10 focus:ring-indigo-500"
          />
          <input
            placeholder="Phone Number"
            className="w-full rounded-xl bg-black/30 px-4 py-3 outline-none ring-1 ring-white/10 focus:ring-indigo-500"
          />
          <input
            placeholder="Address"
            className="w-full rounded-xl bg-black/30 px-4 py-3 outline-none ring-1 ring-white/10 focus:ring-indigo-500"
          />
        </form>
      </div>

      <div className="rounded-2xl bg-white/5 p-6">
        <h2 className="text-xl font-semibold">Order Summary</h2>

        <div className="mt-4 space-y-2 text-white/80">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>
                {item.title} x {item.qty}
              </span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}

          <div className="mt-4 flex justify-between border-t border-white/10 pt-4 text-lg font-bold">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>

        <button
          onClick={placeOrder}
          disabled={items.length === 0}
          className="mt-5 w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold hover:opacity-90 disabled:opacity-40"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
