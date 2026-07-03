import { type Product } from "@/lib/products";
import candle from "@/assets/p-candle.jpg";

export const deStressKitsProducts: Product[] = [
  {
    id: "scented-candle",
    name: "Champagne Soy Candle",
    category: "Wellness & Lifestyle",
    occasion: ["Diwali", "Wellness"],
    price: 1199,
    image: candle,
    badge: "HR Loved",
    recipient: ["Employees", "Clients"],
    customizable: false,
  },
];
