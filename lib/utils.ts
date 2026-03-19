import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatDiscount(original: number, sale: number): number {
  return Math.round(((original - sale) / original) * 100);
}

export const FREE_SHIPPING_THRESHOLD = 1499;

export function getShippingCost(subtotal: number, hasFreeshipping?: boolean): number {
  if (hasFreeshipping) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 99;
}

export function generateOrderNumber(): string {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");
  return `FLX-${timestamp}-${random}`;
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

export const sizeGuide = {
  headers: ["Size", "Chest (cm)", "Waist (cm)", "Hip (cm)", "Inseam (cm)", "Chest (in)", "Waist (in)", "Hip (in)", "Inseam (in)"],
  rows: [
    ["XS", "82–86", "66–70", "88–92", "74", "32–34", "26–28", "35–36", "29"],
    ["S", "87–91", "71–75", "93–97", "75", "34–36", "28–30", "37–38", "30"],
    ["M", "92–97", "76–81", "98–103", "76", "36–38", "30–32", "39–41", "30"],
    ["L", "98–103", "82–87", "104–109", "77", "38–41", "32–34", "41–43", "30"],
    ["XL", "104–109", "88–93", "110–115", "78", "41–43", "35–37", "43–45", "31"],
    ["XXL", "110–116", "94–100", "116–122", "79", "43–46", "37–39", "46–48", "31"],
  ],
};

export const indiaStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Chandigarh", "Puducherry",
];
