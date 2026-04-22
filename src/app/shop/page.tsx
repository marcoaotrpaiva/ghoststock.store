import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data";

export default async function Shop({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const resolvedParams = await searchParams;
  const category = resolvedParams.category;
  
  const filteredProducts = category 
    ? products.filter(p => p.category === category)
    : products;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter uppercase">
            {category ? category : 'All Products'}
          </h1>
          <p className="text-muted text-sm mt-2">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
          <Link href="/shop" className={`text-sm uppercase tracking-wider whitespace-nowrap ${!category ? 'font-bold border-b-2 border-foreground' : 'text-muted hover:text-foreground'}`}>All</Link>
          <Link href="/shop?category=jackets" className={`text-sm uppercase tracking-wider whitespace-nowrap ${category === 'jackets' ? 'font-bold border-b-2 border-foreground' : 'text-muted hover:text-foreground'}`}>Jackets</Link>
          <Link href="/shop?category=hoodies" className={`text-sm uppercase tracking-wider whitespace-nowrap ${category === 'hoodies' ? 'font-bold border-b-2 border-foreground' : 'text-muted hover:text-foreground'}`}>Hoodies</Link>
          <Link href="/shop?category=t-shirts" className={`text-sm uppercase tracking-wider whitespace-nowrap ${category === 't-shirts' ? 'font-bold border-b-2 border-foreground' : 'text-muted hover:text-foreground'}`}>T-Shirts</Link>
          <Link href="/shop?category=accessories" className={`text-sm uppercase tracking-wider whitespace-nowrap ${category === 'accessories' ? 'font-bold border-b-2 border-foreground' : 'text-muted hover:text-foreground'}`}>Accessories</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
        {filteredProducts.map((product) => (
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
      {filteredProducts.length === 0 && (
        <div className="text-center py-24 text-muted border border-dashed border-accent">
          No products found in this category.
        </div>
      )}
    </div>
  );
}
