"use client";

import { useCartStore } from "@/lib/store";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const [mounted, setMounted] = useState(false);
  const cart = useCartStore();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate checkout
    alert("Order placed successfully! This is a mock checkout.");
    cart.clearCart();
    router.push("/");
  };

  if (!mounted) return null;

  if (cart.items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-3xl font-bold tracking-tighter uppercase mb-4">Checkout</h1>
        <p className="text-muted mb-8">Your cart is empty.</p>
        <Link href="/shop" className="bg-foreground text-background px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-muted transition-colors">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Form */}
        <div>
          <h1 className="text-3xl font-bold tracking-tighter uppercase mb-8">Checkout</h1>
          <form onSubmit={handleCheckout} className="space-y-8">
            <div>
              <h2 className="text-xl font-bold uppercase tracking-widest text-muted mb-4 border-b border-accent pb-2 text-sm">Contact Information</h2>
              <div className="space-y-4">
                <input required type="email" placeholder="Email" className="w-full bg-transparent border border-accent p-3 focus:border-foreground outline-none transition-colors" />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold uppercase tracking-widest text-muted mb-4 border-b border-accent pb-2 text-sm">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="First Name" className="w-full bg-transparent border border-accent p-3 focus:border-foreground outline-none transition-colors" />
                <input required type="text" placeholder="Last Name" className="w-full bg-transparent border border-accent p-3 focus:border-foreground outline-none transition-colors" />
                <input required type="text" placeholder="Address" className="col-span-2 w-full bg-transparent border border-accent p-3 focus:border-foreground outline-none transition-colors" />
                <input required type="text" placeholder="City" className="w-full bg-transparent border border-accent p-3 focus:border-foreground outline-none transition-colors" />
                <input required type="text" placeholder="Postal Code" className="w-full bg-transparent border border-accent p-3 focus:border-foreground outline-none transition-colors" />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold uppercase tracking-widest text-muted mb-4 border-b border-accent pb-2 text-sm">Payment (Mock)</h2>
              <div className="space-y-4">
                <input required type="text" placeholder="Card Number" className="w-full bg-transparent border border-accent p-3 focus:border-foreground outline-none transition-colors" />
                <div className="grid grid-cols-2 gap-4">
                  <input required type="text" placeholder="MM/YY" className="w-full bg-transparent border border-accent p-3 focus:border-foreground outline-none transition-colors" />
                  <input required type="text" placeholder="CVC" className="w-full bg-transparent border border-accent p-3 focus:border-foreground outline-none transition-colors" />
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-foreground text-background py-4 uppercase font-bold tracking-widest hover:bg-muted transition-colors">
              Pay ${cart.totalPrice()}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-accent/10 p-8 h-fit lg:sticky lg:top-24">
          <h2 className="text-xl font-bold tracking-tighter uppercase mb-6">Order Summary</h2>
          <div className="space-y-4 mb-8">
            {cart.items.map(item => (
              <div key={`${item.product.id}-${item.size}`} className="flex items-center gap-4">
                <div className="relative h-16 w-12 bg-accent flex-shrink-0">
                  <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                  <span className="absolute -top-2 -right-2 bg-foreground text-background text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.product.name}</p>
                  {item.size && <p className="text-xs text-muted">Size: {item.size}</p>}
                </div>
                <p className="font-medium text-sm">${item.product.price * item.quantity}</p>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm border-t border-accent pt-6 mb-6">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <span>${cart.totalPrice()}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span>Free</span>
            </div>
          </div>

          <div className="flex justify-between font-bold text-lg border-t border-accent pt-6">
            <span>Total</span>
            <span>${cart.totalPrice()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
