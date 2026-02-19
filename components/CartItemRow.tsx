"use client";

import Image from "next/image";
import type { CartItem } from "@/types/cart";
import { useCart } from "@/lib/cart";

export default function CartItemRow({ item }: { item: CartItem }) {
  const { updateQty, removeFromCart } = useCart();

  return (
    <div className="flex gap-4 rounded-2xl bg-white/5 p-4">
      <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-black/30">
        <Image src={item.image} alt={item.title} fill className="object-cover" />
      </div>

      <div className="flex-1">
        <p className="font-semibold">{item.title}</p>
        <p className="text-sm text-white/60">₹{item.price}</p>

        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={() => updateQty(item.id, item.qty - 1)}
            className="rounded-lg border border-white/10 px-3 py-1 hover:bg-white/5"
          >
            -
          </button>

          <span className="min-w-[30px] text-center">{item.qty}</span>

          <button
            onClick={() => updateQty(item.id, item.qty + 1)}
            className="rounded-lg border border-white/10 px-3 py-1 hover:bg-white/5"
          >
            +
          </button>

          <button
            onClick={() => removeFromCart(item.id)}
            className="ml-auto rounded-lg border border-red-400/40 px-3 py-1 text-sm text-red-200 hover:bg-red-500/10"
          >
            Remove
          </button>
        </div>
      </div>

      <div className="text-right font-semibold">
        ₹{item.price * item.qty}
      </div>
    </div>
  );
}
