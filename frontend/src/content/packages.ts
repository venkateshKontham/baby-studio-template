import type { CategorySlug, PackageAddOn, PhotographyPackage } from "./types";

/**
 * DEMO PRICING. Every price below is a sample for the template and is shown
 * with a "Demo price" label. Replace with the studio's real pricing (in INR).
 */
export const PRICES_ARE_DEMO = true;

export const addOns: PackageAddOn[] = [
  { id: "extra-edits", name: "Additional edited photographs", price: 300, unit: "per photo" },
  { id: "album", name: "Hand-bound 20-page photo album", price: 6500 },
  { id: "wall-print", name: "Framed wall print (16×20 in)", price: 4200 },
  { id: "express", name: "Express delivery in 5 working days", price: 2500 },
  { id: "sibling", name: "Sibling or family portraits", price: 1500 },
  { id: "outdoor", name: "Outdoor location (within city limits)", price: 3500 },
  { id: "wardrobe", name: "Additional gown from the studio wardrobe", price: 1200 },
];

export const packages: PhotographyPackage[] = [
  {
    id: "newborn-petite",
    category: "newborn",
    name: "Petite Newborn",
    description: "A shorter session with simple wraps and one set-up.",
    price: 12000,
    durationMinutes: 120,
    editedPhotos: 10,
    includes: ["1 set-up and 2 wraps", "Parent portraits", "Private online gallery"],
    addOnIds: ["extra-edits", "sibling", "express"],
  },
  {
    id: "newborn-signature",
    category: "newborn",
    name: "Signature Newborn",
    description: "Our most loved newborn session, with time for every pose and family portraits.",
    price: 18500,
    durationMinutes: 180,
    editedPhotos: 20,
    includes: [
      "3 set-ups and curated props",
      "Parent and sibling portraits",
      "Private online gallery",
      "2 fine-art prints",
    ],
    addOnIds: ["extra-edits", "album", "wall-print", "express"],
    popular: true,
  },
  {
    id: "newborn-heirloom",
    category: "newborn",
    name: "Heirloom Newborn",
    description: "A full experience with an heirloom album to treasure.",
    price: 26000,
    durationMinutes: 240,
    editedPhotos: 30,
    includes: ["Unlimited set-ups", "Family portraits", "Hand-bound 20-page album", "Private online gallery"],
    addOnIds: ["extra-edits", "wall-print", "express"],
  },
  {
    id: "milestone-mini",
    category: "milestone",
    name: "Milestone Mini",
    description: "A quick, cheerful session to mark one milestone.",
    price: 7500,
    durationMinutes: 60,
    editedPhotos: 8,
    includes: ["1 themed set-up", "Outfit change", "Private online gallery"],
    addOnIds: ["extra-edits", "sibling", "express"],
  },
  {
    id: "milestone-story",
    category: "milestone",
    name: "Milestone Story",
    description: "Three sessions across the first year, styled as a series.",
    price: 19500,
    durationMinutes: 90,
    editedPhotos: 30,
    includes: ["3 sessions (e.g. 3, 6 & 12 months)", "10 edited photos per session", "Matching set styling"],
    addOnIds: ["album", "wall-print"],
    popular: true,
  },
  {
    id: "cake-smash-classic",
    category: "cake-smash",
    name: "Cake Smash Classic",
    description: "Birthday portraits, the cake smash and a splash clean-up.",
    price: 9500,
    durationMinutes: 75,
    editedPhotos: 15,
    includes: ["Themed set in your colours", "Smash-friendly cake guidance", "Splash bath set-up"],
    addOnIds: ["extra-edits", "sibling", "express"],
    popular: true,
  },
  {
    id: "cake-smash-deluxe",
    category: "cake-smash",
    name: "Cake Smash Deluxe",
    description: "A custom set design with family portraits and a framed print.",
    price: 14500,
    durationMinutes: 105,
    editedPhotos: 25,
    includes: ["Custom set and balloon styling", "Family portraits", "Framed 11×14 in print"],
    addOnIds: ["extra-edits", "album", "express"],
  },
  {
    id: "maternity-studio",
    category: "maternity",
    name: "Maternity Studio",
    description: "Elegant studio portraits with two looks from our wardrobe.",
    price: 10000,
    durationMinutes: 90,
    editedPhotos: 12,
    includes: ["2 gowns from the studio wardrobe", "Partner portraits", "Private online gallery"],
    addOnIds: ["extra-edits", "wardrobe", "express"],
  },
  {
    id: "maternity-couture",
    category: "maternity",
    name: "Maternity Couture",
    description: "Studio and golden-hour outdoor portraits with styling support.",
    price: 16000,
    durationMinutes: 150,
    editedPhotos: 20,
    includes: ["Studio + outdoor session", "4 gowns", "Hair & styling guidance", "Private online gallery"],
    addOnIds: ["extra-edits", "album", "wall-print"],
    popular: true,
  },
  {
    id: "family-mini",
    category: "family",
    name: "Family Mini",
    description: "A short studio session, perfect for an updated family portrait.",
    price: 6500,
    durationMinutes: 45,
    editedPhotos: 8,
    includes: ["Up to 5 people", "1 backdrop", "Private online gallery"],
    addOnIds: ["extra-edits", "wall-print"],
  },
  {
    id: "family-legacy",
    category: "family",
    name: "Family Legacy",
    description: "A relaxed studio or outdoor session for the extended family.",
    price: 13000,
    durationMinutes: 90,
    editedPhotos: 20,
    includes: [
      "Up to 10 people",
      "Studio or outdoor location",
      "Generational groupings",
      "Private online gallery",
    ],
    addOnIds: ["extra-edits", "album", "outdoor"],
    popular: true,
  },
];

const addOnById = new Map(addOns.map((a) => [a.id, a]));

export function packagesForCategory(category: CategorySlug): PhotographyPackage[] {
  return packages.filter((p) => p.category === category);
}

export function getPackage(id: string): PhotographyPackage | undefined {
  return packages.find((p) => p.id === id);
}

export function addOnsFor(pkg: PhotographyPackage): PackageAddOn[] {
  return pkg.addOnIds.flatMap((id) => addOnById.get(id) ?? []);
}

export const popularPackages = packages.filter((p) => p.popular).slice(0, 3);
