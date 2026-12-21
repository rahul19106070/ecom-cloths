import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: "men" | "women" | "streetwear" | "new-arrivals";
  sizes: string[];
  rating: number;
  reviews: number;
  description: string;
  trending?: boolean;
  newArrival?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Noir Leather Biker Jacket",
    price: 489,
    originalPrice: 650,
    image: product1,
    images: [product1, product1, product1],
    category: "men",
    sizes: ["S", "M", "L", "XL"],
    rating: 4.8,
    reviews: 124,
    description: "Classic black biker jacket with zip closure and a comfortable fit. Works well for both casual and evening wear.",
    trending: true,
  },
  {
    id: "2",
    name: "Essential Oversized Tee",
    price: 89,
    image: product2,
    images: [product2, product2, product2],
    category: "streetwear",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    rating: 4.6,
    reviews: 312,
    description: "Oversized cotton t-shirt with drop shoulders and soft fabric. Easy to style with jeans, joggers, or cargo pants.",
    trending: true,
    newArrival: true,
  },
  {
    id: "3",
    name: "Indigo Selvedge Denim",
    price: 265,
    image: product3,
    images: [product3, product3, product3],
    category: "men",
    sizes: ["28", "30", "32", "34", "36"],
    rating: 4.9,
    reviews: 89,
    description: "Dark indigo denim with a slim tapered fit. Durable stitching and everyday comfort for regular use.",
    trending: true,
  },
  {
    id: "4",
    name: "Shadow Tech Hoodie",
    price: 175,
    originalPrice: 220,
    image: product4,
    images: [product4, product4, product4],
    category: "streetwear",
    sizes: ["S", "M", "L", "XL"],
    rating: 4.7,
    reviews: 203,
    description: "Fleece hoodie with zip pockets and ribbed cuffs. A practical layer for travel, classes, and daily wear.",
    newArrival: true,
  },
  {
    id: "5",
    name: "Atelier Wool Overcoat",
    price: 725,
    image: product5,
    images: [product5, product5, product5],
    category: "men",
    sizes: ["S", "M", "L", "XL"],
    rating: 4.9,
    reviews: 67,
    description: "Long wool blend overcoat with a clean look and button closure. Suitable for winter styling and formal outfits.",
    trending: true,
  },
  {
    id: "6",
    name: "Luxe Runner Sneakers",
    price: 345,
    originalPrice: 420,
    image: product6,
    images: [product6, product6, product6],
    category: "streetwear",
    sizes: ["7", "8", "9", "10", "11", "12"],
    rating: 4.5,
    reviews: 178,
    description: "Leather and suede sneakers with a cushioned sole for comfort. Designed for daily walking and streetwear looks.",
    newArrival: true,
  },
  {
    id: "7",
    name: "Aurelie Silk Blouse",
    price: 310,
    image: product7,
    images: [product7, product7, product7],
    category: "women",
    sizes: ["XS", "S", "M", "L"],
    rating: 4.8,
    reviews: 95,
    description: "Lightweight blouse with a relaxed fit and button front. A comfortable option for office, college events, or outings.",
    trending: true,
  },
  {
    id: "8",
    name: "Tactical Cargo Pants",
    price: 195,
    image: product8,
    images: [product8, product8, product8],
    category: "streetwear",
    sizes: ["S", "M", "L", "XL"],
    rating: 4.4,
    reviews: 156,
    description: "Cotton cargo pants with utility pockets and adjustable ankle cuffs. Relaxed fit for casual street-style outfits.",
    newArrival: true,
  },
];
