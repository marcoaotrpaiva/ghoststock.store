import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/data";
import ProductActions from "@/components/ProductActions";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = products.find((p) => p.id === resolvedParams.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <div className="text-sm text-muted mb-8 tracking-wide">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/shop?category=${product.category}`} className="hover:text-foreground capitalize">{product.category}</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Images Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[3/4] bg-accent w-full overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col pt-4 md:pt-12 sticky top-24 h-fit">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase mb-4">{product.name}</h1>
          <p className="text-xl font-medium mb-8">${product.price}</p>
          
          <div className="text-muted leading-relaxed mb-12">
            <p>{product.description}</p>
          </div>

          <ProductActions product={product} />
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-32 pt-16 border-t border-accent">
          <h2 className="text-2xl font-bold tracking-tighter uppercase mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <Link href={`/product/${p.id}`} key={p.id} className="group flex flex-col gap-4">
                <div className="relative aspect-[3/4] overflow-hidden bg-accent">
                  <Image
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-sm tracking-wide">{p.name}</h3>
                    <p className="text-muted text-sm capitalize">{p.category}</p>
                  </div>
                  <span className="font-medium text-sm">${p.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
