import { type Product } from "@/lib/products";
import pMugImg from "@/assets/p-mug.jpg";
import aboutProductImg from "@/assets/about-product.jpg";
import collFestiveImg from "@/assets/coll-festive.jpg";
import collWellnessImg from "@/assets/coll-wellness.jpg";

export const othersProducts: Product[] = [
  {
    id: "premium-accessories",
    name: "Premium Accessories",
    category: "Others",
    occasion: ["Milestones"],
    price: 699,
    image: pMugImg,
    recipient: ["Employees", "Clients"],
    customizable: true,
  },
  {
    id: "luxury-addons",
    name: "Luxury Add-ons",
    category: "Others",
    occasion: ["Milestones"],
    price: 899,
    image: aboutProductImg,
    recipient: ["Executives", "Clients"],
    customizable: true,
  },
  {
    id: "curated-essentials",
    name: "Curated Essentials",
    category: "Others",
    occasion: ["Diwali", "New Year"],
    price: 1299,
    image: collFestiveImg,
    recipient: ["Employees"],
    customizable: false,
  },
  {
    id: "signature-collections",
    name: "Signature Collections",
    category: "Others",
    occasion: ["Diwali", "Christmas"],
    price: 1999,
    image: collWellnessImg,
    badge: "Premium",
    recipient: ["Clients", "Executives"],
    customizable: false,
  },
];
