import { type Product } from "@/lib/products";
import candle from "@/assets/p-candle.jpg";
import bottle from "@/assets/p-bottle.jpg";
import mug from "@/assets/p-mug.jpg";

export const ecoFriendlyProducts: Product[] = [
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
    id: "ceramic-mug",
    name: "Heritage Ceramic Mug",
    category: "Office Essentials",
    occasion: ["Onboarding", "Birthdays"],
    price: 699,
    image: mug,
    recipient: ["Employees"],
    customizable: true,
  },
];
