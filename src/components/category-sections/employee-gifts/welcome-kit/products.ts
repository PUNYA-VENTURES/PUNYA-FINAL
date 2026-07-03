import { type Product } from "@/lib/products";
import journal from "@/assets/p-journal.jpg";
import mug from "@/assets/p-mug.jpg";
import bottle from "@/assets/p-bottle.jpg";
import tote from "@/assets/p-tote.jpg";

export const welcomeKitProducts: Product[] = [
  {
    id: "leather-journal",
    name: "Embossed Leather Journal",
    category: "Office Essentials",
    occasion: ["Onboarding", "Milestones"],
    price: 1499,
    image: journal,
    badge: "Bestseller",
    recipient: ["Employees", "Executives"],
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
