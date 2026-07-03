import { welcomeKitProducts } from "@/components/category-sections/employee-gifts/welcome-kit/products";
import { rewardsRecognitionProducts } from "@/components/category-sections/employee-gifts/rewards-recognition/products";
import { learningWorkshopsProducts } from "@/components/category-sections/employee-gifts/learning-workshops/products";
import { milestoneGiftsProducts } from "@/components/category-sections/business-gifts/milestone-gifts/products";
import { eventSeminarGiftsProducts } from "@/components/category-sections/business-gifts/event-seminar-gifts/products";
import { vipExecutiveGiftingProducts } from "@/components/category-sections/business-gifts/vip-executive-gifts/products";
import { techGiftsProducts } from "@/components/category-sections/tech-gifts/products";
import { deskEssentialsProducts } from "@/components/category-sections/office-work-essentials/desk-essentials/products";
import { meetingsConferenceProducts } from "@/components/category-sections/office-work-essentials/meetings-conference/products";
import { officeCarryProducts } from "@/components/category-sections/office-work-essentials/office-carry/products";
import { homeLivingProducts } from "@/components/category-sections/lifestyle-wellness/home-living/products";
import { travelProducts } from "@/components/category-sections/lifestyle-wellness/travel/products";
import { apparelsProducts } from "@/components/category-sections/lifestyle-wellness/apparels/products";
import { ecoFriendlyProducts } from "@/components/category-sections/lifestyle-wellness/eco-friendly/products";
import { foodGourmetProducts } from "@/components/category-sections/lifestyle-wellness/food-gourmet/products";
import { deStressKitsProducts } from "@/components/category-sections/lifestyle-wellness/de-stress-kits/products";
import { physicalFitnessProducts } from "@/components/category-sections/lifestyle-wellness/physical-fitness/products";
import { personalisedItemsProducts } from "@/components/category-sections/personalised-items/products";
import { othersProducts } from "@/components/category-sections/others/products";

export type Product = {
  id: string;
  name: string;
  category: string;
  occasion: string[];
  price: number;
  image: string;
  badge?: string;
  recipient: string[];
  customizable: boolean;
};

// Combine all product lists
const rawProducts: Product[] = [
  ...welcomeKitProducts,
  ...rewardsRecognitionProducts,
  ...learningWorkshopsProducts,
  ...milestoneGiftsProducts,
  ...eventSeminarGiftsProducts,
  ...vipExecutiveGiftingProducts,
  ...techGiftsProducts,
  ...deskEssentialsProducts,
  ...meetingsConferenceProducts,
  ...officeCarryProducts,
  ...homeLivingProducts,
  ...travelProducts,
  ...apparelsProducts,
  ...ecoFriendlyProducts,
  ...foodGourmetProducts,
  ...deStressKitsProducts,
  ...physicalFitnessProducts,
  ...personalisedItemsProducts,
  ...othersProducts,
];

// De-duplicate products by ID
const seenIds = new Set<string>();
export const products = rawProducts.filter((p) => {
  if (seenIds.has(p.id)) return false;
  seenIds.add(p.id);
  return true;
});

export const categories = [
  "Employee Kits",
  "Festive Gifts",
  "Executive Gifting",
  "Office Essentials",
  "Wellness & Lifestyle",
  "Training Programs",
];

export const occasions = [
  "Diwali",
  "Christmas",
  "Eid",
  "Women's Day",
  "Men's Day",
  "New Year",
  "Birthdays",
  "Milestones",
];

export const budgetRanges = [
  { label: "Under ₹500", min: 0, max: 500 },
  { label: "₹500 - ₹1500", min: 500, max: 1500 },
  { label: "₹1500 - ₹3000", min: 1500, max: 3000 },
  { label: "₹3000 - ₹5000", min: 3000, max: 5000 },
  { label: "₹5000+", min: 5000, max: 999999 },
];

export const recipients = ["Employees", "Executives", "Clients", "Partners", "Interns"];

export function formatINR(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}
