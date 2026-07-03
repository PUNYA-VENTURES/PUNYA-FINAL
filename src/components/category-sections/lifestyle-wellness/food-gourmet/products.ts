import { type Product } from "@/lib/products";
import chocolate from "@/assets/p-chocolate.jpg";

export const foodGourmetProducts: Product[] = [
  {
    id: "chocolate-box",
    name: "Royal Chocolate Hamper",
    category: "Festive Gifts",
    occasion: ["Diwali", "Christmas", "New Year"],
    price: 1899,
    image: chocolate,
    badge: "Festive",
    recipient: ["Clients", "Employees"],
    customizable: true,
  },
];
