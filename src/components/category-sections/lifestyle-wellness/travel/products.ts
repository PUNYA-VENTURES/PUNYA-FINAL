import { type Product } from "@/lib/products";
import candle from "@/assets/p-candle.jpg";
import bottle from "@/assets/p-bottle.jpg";
import tote from "@/assets/p-tote.jpg";

export const travelProducts: Product[] = [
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
  {
    id: "gold-bottle",
    name: "Insulated Champagne Bottle",
    category: "Wellness & Lifestyle",
    occasion: ["Onboarding", "Wellness"],
    price: 1299,
    image: bottle,
    recipient: ["Employees"],
    customizable: true,
  },
  {
    id: "leather-tote",
    name: "Tan Leather Tote",
    category: "Employee Kits",
    occasion: ["Onboarding", "Women's Day"],
    price: 2499,
    image: tote,
    badge: "New",
    recipient: ["Employees"],
    customizable: true,
  },
];
