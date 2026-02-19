"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function Navbar() {
  const { count } = useCart();

  return (
    <header className="border-b border-white/10 bg-black/20 backdrop-blur">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="text-lg font-bold tracking-wide">
          🛒 NextEcom
        </Link>

        <nav className="flex items-center gap-5 text-sm text-white/80">
          <Link href="/products" className="hover:text-white">
            Products
          </Link>
          <Link href="/cart" className="hover:text-white">
            Cart{" "}
            <span className="ml-1 rounded-full bg-indigo-600 px-2 py-0.5 text-xs font-semibold text-white">
              {count}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
