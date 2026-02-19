import Image from "next/image";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import { products } from "@/data/products";

type Props = {
  params: { id: string };
};

export default function ProductDetailsPage({ params }: Props) {
  const product = products.find((p) => p.id === params.id);

  if (!product) return notFound();

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="rounded-2xl bg-white/5 p-6 shadow-lg">
        <div className="relative h-[320px] w-full overflow-hidden rounded-2xl bg-black/30">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="text-white/70">{product.description}</p>

        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold">₹{product.price}</span>
          <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-200">
            In Stock
          </span>
        </div>

        <AddToCartButton product={product} />

        <div className="rounded-2xl bg-white/5 p-5 text-sm text-white/70">
          <p><b>Category:</b> {product.category}</p>
          <p><b>Delivery:</b> 3-5 business days</p>
          <p><b>Return:</b> 7 days return policy</p>
        </div>
      </div>
    </div>
  );
}
