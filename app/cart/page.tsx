"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import CartItemRow from "@/components/CartItemRow";

export default function CartPage() {
  const { items, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-2xl bg-white/5 p-8 text-center">
        <h1 className="text-2xl font-bold">Your Cart is Empty</h1>
        <p className="mt-2 text-white/70">Add some products to continue.</p>

        <Link
          href="/products"
          className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-3 font-semibold hover:opacity-90"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Cart</h1>
        <button
          onClick={clearCart}
          className="rounded-xl border border-red-400/50 px-4 py-2 text-sm text-red-200 hover:bg-red-500/10"
        >
          Clear Cart
        </button>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <CartItemRow key={item.id} item={item} />
        ))}
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-white/5 p-5">
        <p className="text-lg font-semibold">Total</p>
        <p className="text-2xl font-bold">₹{total}</p>
      </div>

      <div className="flex gap-3">
        <Link
          href="/products"
          className="rounded-xl border border-white/15 px-5 py-3 font-semibold hover:bg-white/5"
        >
          Continue Shopping
        </Link>

        <Link
          href="/checkout"
          className="rounded-xl bg-green-600 px-5 py-3 font-semibold hover:opacity-90"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
