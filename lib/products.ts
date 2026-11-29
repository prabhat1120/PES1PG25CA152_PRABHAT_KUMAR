export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "p1",
    name: "Everyday Backpack",
    description: "A lightweight everyday backpack with a padded laptop sleeve, water-resistant fabric and practical pockets.",
    price: 1499,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "p2",
    name: "Wireless Headphones",
    description: "Comfortable over-ear headphones for music, study sessions and everyday listening.",
    price: 2299,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "p3",
    name: "Classic Wrist Watch",
    description: "A clean, minimal watch design that works with casual and formal outfits.",
    price: 1899,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "p4",
    name: "Running Sneakers",
    description: "Everyday sneakers with a cushioned sole and breathable upper for comfortable movement.",
    price: 2799,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "p5",
    name: "Ceramic Coffee Mug",
    description: "A reusable ceramic mug for your morning coffee, tea or desk setup.",
    price: 399,
    category: "Home",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558f503f8?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "p6",
    name: "Desk Lamp",
    description: "A simple modern desk lamp to brighten your workspace or bedside table.",
    price: 999,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "p7",
    name: "Sunglasses",
    description: "Classic everyday sunglasses with a lightweight frame and versatile styling.",
    price: 799,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "p8",
    name: "Bluetooth Speaker",
    description: "A compact portable speaker for listening to podcasts and music at home or outdoors.",
    price: 1599,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85"
  }
];

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
