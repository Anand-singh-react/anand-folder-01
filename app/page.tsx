import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function HomePage() {
  const featured = products.slice(0, 4);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-8 shadow-xl">
        <h1 className="text-3xl font-bold">Next.js Ecommerce</h1>
        <p className="mt-2 text-white/90 max-w-2xl">
          A clean ecommerce starter project with Products, Cart, Checkout and Dynamic Routing.
        </p>

        <div className="mt-6 flex gap-3">
          <Link
            href="/products"
            className="rounded-xl bg-white px-5 py-3 text-black font-semibold hover:opacity-90"
          >
            Browse Products
          </Link>

          <Link
            href="/cart"
            className="rounded-xl border border-white/40 px-5 py-3 text-white font-semibold hover:bg-white/10"
          >
            View Cart
          </Link>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured Products</h2>
          <Link href="/products" className="text-sm text-indigo-300 hover:underline">
            View all
          </Link>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
