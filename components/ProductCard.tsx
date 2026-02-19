import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group rounded-2xl bg-white/5 p-4 shadow-lg transition hover:bg-white/10"
    >
      <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-black/30">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover transition group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>

      <h3 className="mt-4 line-clamp-1 text-lg font-semibold">
        {product.title}
      </h3>
      <p className="mt-1 text-sm text-white/60 line-clamp-2">
        {product.description}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-lg font-bold">₹{product.price}</span>
        <span className="rounded-xl bg-indigo-600 px-3 py-1 text-xs font-semibold">
          View
        </span>
      </div>
    </Link>
  );
}
