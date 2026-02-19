"use client";

import type { Product } from "@/types/product";
import { useCart } from "@/lib/cart";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold hover:opacity-90"
    >
      Add to Cart
    </button>
  );
}
