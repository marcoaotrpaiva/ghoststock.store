import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-accent mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold tracking-tighter uppercase mb-4">GHOSTSTOCK</h3>
            <p className="text-muted text-sm">
              Premium dark minimal streetwear. High contrast, highly functional.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4 uppercase text-sm tracking-widest">Shop</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href="/shop" className="hover:text-foreground">All Products</Link></li>
              <li><Link href="/shop?category=hoodies" className="hover:text-foreground">Hoodies</Link></li>
              <li><Link href="/shop?category=jackets" className="hover:text-foreground">Jackets</Link></li>
              <li><Link href="/shop?category=accessories" className="hover:text-foreground">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4 uppercase text-sm tracking-widest">Support</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href="#" className="hover:text-foreground">FAQ</Link></li>
              <li><Link href="#" className="hover:text-foreground">Shipping</Link></li>
              <li><Link href="#" className="hover:text-foreground">Returns</Link></li>
              <li><Link href="#" className="hover:text-foreground">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4 uppercase text-sm tracking-widest">Newsletter</h4>
            <p className="text-sm text-muted mb-4">Subscribe for exclusive drops and early access.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-background border border-accent px-3 py-2 text-sm flex-1 outline-none focus:border-foreground transition-colors"
              />
              <button className="bg-foreground text-background px-4 py-2 text-sm font-medium uppercase tracking-wider hover:bg-muted transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-accent mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted">
          <p>&copy; {new Date().getFullYear()} Ghoststock. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
