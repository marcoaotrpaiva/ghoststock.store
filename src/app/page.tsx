import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data";

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="Ghoststock Hero"
            fill
            className="object-cover opacity-40 brightness-50"
            priority
          />
        </div>
        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-6 text-white drop-shadow-lg">
            Embrace the Shadows
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl">
            Premium high-contrast streetwear. Designed for the minimalists, the night walkers, and the avant-garde.
          </p>
          <Link
            href="/shop"
            className="bg-white text-black px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors"
          >
            Shop the Collection
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold tracking-tighter uppercase">Featured Drops</h2>
          <Link href="/shop" className="text-sm uppercase tracking-wider text-muted hover:text-foreground border-b border-muted pb-1 transition-all">
            View All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <Link href={`/product/${product.id}`} key={product.id} className="group flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-accent">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-sm tracking-wide">{product.name}</h3>
                  <p className="text-muted text-sm capitalize">{product.category}</p>
                </div>
                <span className="font-medium text-sm">${product.price}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h2 className="text-3xl font-bold tracking-tighter uppercase mb-8">Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[60vh] md:h-[40vh]">
          <Link href="/shop?category=jackets" className="relative group overflow-hidden bg-accent">
            <Image src="/images/jackets.png" alt="Jackets" fill className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-2xl font-bold uppercase tracking-widest drop-shadow-md">Jackets</span>
            </div>
          </Link>
          <Link href="/shop?category=hoodies" className="relative group overflow-hidden bg-accent">
            <Image src="/images/hoodies.png" alt="Hoodies" fill className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-2xl font-bold uppercase tracking-widest drop-shadow-md">Hoodies</span>
            </div>
          </Link>
          <Link href="/shop?category=accessories" className="relative group overflow-hidden bg-accent">
            <Image src="/images/accessories.png" alt="Accessories" fill className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-2xl font-bold uppercase tracking-widest drop-shadow-md">Accessories</span>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
