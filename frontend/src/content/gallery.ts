import { demoImage, type DemoImageKey } from "./images";
import type { CategorySlug, GalleryImage } from "./types";

/**
 * Public gallery. Only photographs with recorded parental consent may ever be
 * added here (see THEME_SYSTEM.md / FRONTEND_GUIDE.md). These entries are demo art.
 */
const entry = (key: DemoImageKey, category: CategorySlug, caption: string): GalleryImage => ({
  id: key,
  category,
  image: demoImage(key),
  caption,
});

export const galleryImages: GalleryImage[] = [
  entry("newborn-1", "newborn", "Wrapped and dreaming in a woven basket"),
  entry("newborn-2", "newborn", "Tiny feet, ten days new"),
  entry("newborn-3", "newborn", "A delicate flower crown"),
  entry("newborn-4", "newborn", "Soft peach tones and a knitted bonnet"),
  entry("milestone-1", "milestone", "Six months of big smiles"),
  entry("milestone-2", "milestone", "Teddy and balloons for the first birthday"),
  entry("milestone-3", "milestone", "Nine months and stacking everything"),
  entry("milestone-4", "milestone", "O-N-E: a year of wonder"),
  entry("cake-smash-1", "cake-smash", "Pink drip cake and festive bunting"),
  entry("cake-smash-2", "cake-smash", "The smash, in full swing"),
  entry("cake-smash-3", "cake-smash", "Two tiers of lavender joy"),
  entry("cake-smash-4", "cake-smash", "A candle-lit peach celebration"),
  entry("maternity-1", "maternity", "Golden hour silhouette"),
  entry("maternity-2", "maternity", "Window light and a flowing gown"),
  entry("maternity-3", "maternity", "Dusk in the meadow"),
  entry("maternity-4", "maternity", "Waiting for tiny feet"),
  entry("family-1", "family", "Hand in hand at golden hour"),
  entry("family-2", "family", "Every size of shoe in the family"),
  entry("family-3", "family", "Four of us, walking home"),
  entry("family-4", "family", "A picnic for the whole family"),
];

/**
 * Home page selection, in display order. CSS columns fill top to bottom, so
 * pairing one portrait with one landscape per column keeps the three columns even.
 */
const FEATURED_ORDER: DemoImageKey[] = [
  "newborn-1",
  "milestone-2",
  "cake-smash-1",
  "newborn-4",
  "maternity-1",
  "family-1",
];

export const featuredGallery = FEATURED_ORDER.flatMap((id) => galleryImages.find((g) => g.id === id) ?? []);

export function galleryForCategory(category: CategorySlug): GalleryImage[] {
  return galleryImages.filter((g) => g.category === category);
}
