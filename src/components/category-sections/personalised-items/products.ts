import { type Product } from "@/lib/products";
import aboutProductImg from "@/assets/about-product.jpg";
import aboutHeroImg from "@/assets/about-hero.jpg";
import pJournalImg from "@/assets/p-journal.jpg";
import pMugImg from "@/assets/p-mug.jpg";
import pToteImg from "@/assets/p-tote.jpg";
import pBottleImg from "@/assets/p-bottle.jpg";
import pPenImg from "@/assets/p-pen.jpg";
import pChocolateImg from "@/assets/p-chocolate.jpg";

export const personalisedItemsProducts: Product[] = [
  {
    id: "photo-frame",
    name: "Photo Frame",
    category: "Personalized Items",
    occasion: ["Birthdays", "Milestones"],
    price: 499,
    image: aboutProductImg,
    recipient: ["Employees", "Clients"],
    customizable: true,
  },
  {
    id: "wooden-sculpture",
    name: "Wooden Sculpture",
    category: "Personalized Items",
    occasion: ["Recognition", "Milestones"],
    price: 899,
    image: aboutHeroImg,
    recipient: ["Executives", "Partners"],
    customizable: true,
  },
  {
    id: "wooden-paper-caricatures",
    name: "Wooden & Paper Caricatures",
    category: "Personalized Items",
    occasion: ["Recognition", "Birthdays"],
    price: 1299,
    image: pJournalImg,
    recipient: ["Employees"],
    customizable: true,
  },
  {
    id: "mug-personal-photo",
    name: "Mugs with Personal Photos",
    category: "Personalized Items",
    occasion: ["Birthdays", "Onboarding"],
    price: 499,
    image: pMugImg,
    recipient: ["Employees", "Interns"],
    customizable: true,
  },
  {
    id: "t-shirts-personal",
    name: "T Shirts",
    category: "Personalized Items",
    occasion: ["Onboarding", "Events"],
    price: 749,
    image: pToteImg,
    recipient: ["Employees", "Interns"],
    customizable: true,
  },
  {
    id: "caps-personal",
    name: "Caps",
    category: "Personalized Items",
    occasion: ["Onboarding", "Events"],
    price: 699,
    image: pBottleImg,
    recipient: ["Employees", "Interns"],
    customizable: true,
  },
  {
    id: "engraved-pens",
    name: "Engraved Pens",
    category: "Personalized Items",
    occasion: ["Milestones", "Recognition"],
    price: 649,
    image: pPenImg,
    recipient: ["Executives", "Employees"],
    customizable: true,
  },
  {
    id: "engraved-name-plates",
    name: "Engraved Name Plates",
    category: "Personalized Items",
    occasion: ["Milestones"],
    price: 1199,
    image: pChocolateImg,
    recipient: ["Executives"],
    customizable: true,
  },
  {
    id: "engraved-diary",
    name: "Engraved Diary",
    category: "Personalized Items",
    occasion: ["Onboarding", "Milestones"],
    price: 1499,
    image: pJournalImg,
    recipient: ["Employees", "Clients"],
    customizable: true,
  },
  {
    id: "tote-bags-personal",
    name: "Tote Bags",
    category: "Personalized Items",
    occasion: ["Onboarding", "Women's Day"],
    price: 899,
    image: pToteImg,
    recipient: ["Employees"],
    customizable: true,
  },
];
