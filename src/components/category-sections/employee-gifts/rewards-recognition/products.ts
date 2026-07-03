import { type Product } from "@/lib/products";
import journal from "@/assets/p-journal.jpg";
import pen from "@/assets/p-pen.jpg";
import tote from "@/assets/p-tote.jpg";
import earbuds from "@/assets/p-earbuds.jpg";

export const rewardsRecognitionProducts: Product[] = [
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
    id: "gold-pen",
    name: "Signature Gold Pen Set",
    category: "Executive Gifting",
    occasion: ["Milestones", "Recognition"],
    price: 3499,
    image: pen,
    badge: "Premium",
    recipient: ["Executives", "Clients"],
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
];
