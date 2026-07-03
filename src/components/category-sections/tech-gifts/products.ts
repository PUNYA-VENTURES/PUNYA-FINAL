import { type Product } from "@/lib/products";
import earbuds from "@/assets/p-earbuds.jpg";
import bottle from "@/assets/p-bottle.jpg";

export const techGiftsProducts: Product[] = [
  {
    id: "navy-earbuds",
    name: "Navy Wireless Earbuds Pro",
    category: "Executive Gifting",
    occasion: ["Milestones", "Tech"],
    price: 4499,
    image: earbuds,
    badge: "Premium",
    recipient: ["Executives"],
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
];
