/**
 * Content model. Data files in src/content are plain typed modules today and
 * map 1:1 to the API resources planned for Phase 5 (categories, gallery,
 * packages, testimonials, faqs, blog). Components only depend on these types.
 */

export const CATEGORY_SLUGS = ["newborn", "milestone", "cake-smash", "maternity", "family"] as const;
export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  blurDataURL?: string;
  /** True for template sample imagery that must be replaced with real, consented photos. */
  isDemo: boolean;
}

export interface PhotographyCategory {
  slug: CategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  description: string[];
  idealAge: string;
  benefits: { title: string; body: string }[];
  heroImage: ImageAsset;
  coverImage: ImageAsset;
}

export interface GalleryImage {
  id: string;
  category: CategorySlug;
  image: ImageAsset;
  caption: string;
}

export interface PackageAddOn {
  id: string;
  name: string;
  price: number;
  unit?: string;
}

export interface PhotographyPackage {
  id: string;
  category: CategorySlug;
  name: string;
  description: string;
  /** Price in Indian Rupees. */
  price: number;
  durationMinutes: number;
  editedPhotos: number;
  includes: string[];
  addOnIds: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  category: CategorySlug;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Must stay true until real, permission-granted reviews replace the samples. */
  isSample: boolean;
}

export const FAQ_TOPICS = [
  "Booking",
  "Sessions & safety",
  "Photos & delivery",
  "Pricing & payments",
] as const;
export type FaqTopic = (typeof FAQ_TOPICS)[number];

export interface FaqItem {
  id: string;
  topic: FaqTopic;
  question: string;
  answer: string;
  categories?: CategorySlug[];
}

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "tip"; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: CategorySlug;
  /** ISO calendar date (YYYY-MM-DD). */
  publishedOn: string;
  readingMinutes: number;
  image: ImageAsset;
  body: ArticleBlock[];
  isDemo: boolean;
}
