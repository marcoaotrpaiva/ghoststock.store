"use client";

import Link from 'next/link';
import { ShoppingBag, Menu, Search } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((state) => state.totalItems());

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <button className="sm:hidden text-foreground">
              <Menu size={24} />
            </button>
            <Link href="/" className="text-xl font-bold tracking-tighter uppercase">
              GHOSTSTOCK
            </Link>
          </div>
          
          <div className="hidden sm:flex items-center gap-8 text-sm font-medium tracking-wide">
            <Link href="/shop" className="hover:text-muted transition-colors">Shop All</Link>
            <Link href="/shop?category=hoodies" className="hover:text-muted transition-colors">Hoodies</Link>
            <Link href="/shop?category=accessories" className="hover:text-muted transition-colors">Accessories</Link>
            <Link href="/shop?category=jackets" className="hover:text-muted transition-colors">Jackets</Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-foreground hover:text-muted transition-colors">
              <Search size={20} />
            </button>
            <Link href="/cart" className="relative text-foreground hover:text-muted transition-colors">
              <ShoppingBag size={20} />
              {mounted && totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-foreground text-background text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
