"use client";

import { useState } from "react";
import { useCartStore } from "@/lib/store";
import { Product } from "@/lib/data";

export default function ProductActions({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.sizes?.[0]
  );
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-col gap-8">
      {product.sizes && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-medium uppercase tracking-wider">Size</h3>
            <button className="text-xs text-muted underline underline-offset-4 hover:text-foreground">Size Guide</button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`py-3 border text-sm font-medium transition-colors ${
                  selectedSize === size
                    ? "border-foreground bg-foreground text-background"
                    : "border-accent hover:border-foreground"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleAddToCart}
        className={`w-full py-4 uppercase font-bold tracking-widest transition-colors ${
          added ? 'bg-green-600 text-white' : 'bg-foreground text-background hover:bg-muted'
        }`}
      >
        {added ? 'Added to Cart' : `Add to Cart — $${product.price}`}
      </button>
      
      <div className="space-y-4 text-sm text-muted pt-8 border-t border-accent">
        <p>• Free shipping on orders over $200</p>
        <p>• 14-day return policy</p>
        <p>• Authenticity guaranteed</p>
      </div>
    </div>
  );
}
