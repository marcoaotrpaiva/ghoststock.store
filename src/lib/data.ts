export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string[];
  description: string;
  sizes?: string[];
};

export const products: Product[] = [
  {
    id: "p1",
    name: "Obsidian Chain Purse",
    price: 240,
    category: "accessories",
    images: ["/images/products/obsidian-purse.png"],
    description: "A sleek, minimal dark leather purse with heavy matte-black chain detailing. Perfect for night outs and streetwear fits."
  },
  {
    id: "p2",
    name: "Phantom Oversized Hoodie",
    price: 120,
    category: "hoodies",
    images: ["/images/products/phantom-hoodie.png"],
    description: "Heavyweight drop-shoulder hoodie in washed charcoal. Minimal branding, maximum comfort and drape.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "p3",
    name: "Tactical Utility Jacket",
    price: 280,
    category: "jackets",
    images: ["/images/products/tactical-jacket.png"],
    description: "Water-resistant cropped utility jacket with multi-pocket system and industrial hardware.",
    sizes: ["M", "L", "XL"]
  },
  {
    id: "p4",
    name: "Chrome Mini Bag",
    price: 180,
    category: "accessories",
    images: ["/images/products/chrome-bag.png"],
    description: "Reflective silver micro-bag for essentials. Elevates any high-contrast editorial look."
  },
  {
    id: "p5",
    name: "Noir Leather Trench",
    price: 450,
    category: "jackets",
    images: ["/images/products/tactical-jacket.png"], // Reuse for now
    description: "Full-length faux leather trench coat. Structured shoulders, belted waist, purely cinematic silhouette but highly functional.",
    sizes: ["S", "M", "L"]
  },
  {
    id: "p6",
    name: "Ghost Graphic Tee",
    price: 65,
    category: "t-shirts",
    images: ["/images/products/phantom-hoodie.png"], // Reuse for now
    description: "Boxy fit heavy cotton tee with high-density puff print on the back. Washed for a vintage feel.",
    sizes: ["S", "M", "L", "XL"]
  }
];
