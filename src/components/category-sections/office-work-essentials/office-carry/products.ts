import { type Product } from "@/lib/products";
import tote from "@/assets/p-tote.jpg";

export const officeCarryProducts: Product[] = [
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
