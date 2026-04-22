"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { useEffect, useState } from "react";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const cart = useCartStore();

  // Handle hydration mismatch with Zustand persist
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold tracking-tighter uppercase mb-12">Shopping Cart</h1>

      {cart.items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 border border-dashed border-accent">
          <p className="text-muted mb-8">Your cart is currently empty.</p>
          <Link href="/shop" className="bg-foreground text-background px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-muted transition-colors">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="hidden sm:grid grid-cols-6 gap-4 text-xs font-medium uppercase tracking-wider text-muted border-b border-accent pb-4">
              <div className="col-span-3">Product</div>
              <div className="col-span-1 text-center">Quantity</div>
              <div className="col-span-1 text-right">Total</div>
              <div className="col-span-1"></div>
            </div>

            {cart.items.map((item) => (
              <div key={`${item.product.id}-${item.size}`} className="grid grid-cols-1 sm:grid-cols-6 gap-4 py-4 border-b border-accent items-center">
                <div className="col-span-3 flex gap-4">
                  <div className="relative h-24 w-20 bg-accent flex-shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <Link href={`/product/${item.product.id}`} className="font-medium hover:text-muted transition-colors">
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-muted mt-1">${item.product.price}</p>
                    {item.size && <p className="text-xs text-muted mt-2 uppercase">Size: {item.size}</p>}
                  </div>
                </div>

                <div className="col-span-1 flex items-center justify-center gap-3">
                  <button 
                    onClick={() => cart.updateQuantity(item.product.id, item.size, item.quantity - 1)}
                    className="p-1 hover:bg-accent rounded transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-4 text-center text-sm">{item.quantity}</span>
                  <button 
                    onClick={() => cart.updateQuantity(item.product.id, item.size, item.quantity + 1)}
                    className="p-1 hover:bg-accent rounded transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <div className="col-span-1 text-right font-medium">
                  ${item.product.price * item.quantity}
                </div>

                <div className="col-span-1 flex justify-end">
                  <button 
                    onClick={() => cart.removeItem(item.product.id, item.size)}
                    className="text-muted hover:text-red-500 transition-colors p-2"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-accent/20 p-8 h-fit">
            <h2 className="text-xl font-bold tracking-tighter uppercase mb-6">Order Summary</h2>
            
            <div className="space-y-4 text-sm mb-8 border-b border-accent pb-6">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span>${cart.totalPrice()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Shipping</span>
                <span>Calculated at checkout</span>
              </div>
            </div>
            
            <div className="flex justify-between font-bold text-lg mb-8">
              <span>Total</span>
              <span>${cart.totalPrice()}</span>
            </div>

            <Link 
              href="/checkout"
              className="block w-full bg-foreground text-background text-center py-4 uppercase font-bold tracking-widest hover:bg-muted transition-colors"
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
