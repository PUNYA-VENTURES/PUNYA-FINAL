import { type Product } from "@/lib/products";
import journal from "@/assets/p-journal.jpg";
import pen from "@/assets/p-pen.jpg";
import mug from "@/assets/p-mug.jpg";
import earbuds from "@/assets/p-earbuds.jpg";

export const eventSeminarGiftsProducts: Product[] = [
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
