import { demoImage } from "./images";
import type { CategorySlug, PhotographyCategory } from "./types";

export const categories: PhotographyCategory[] = [
  {
    slug: "newborn",
    name: "Newborn Photography",
    shortName: "Newborn",
    tagline: "The first, fleeting days, captured gently.",
    summary:
      "Calm, safety-first sessions in the first weeks, when newborns are sleepiest and curl up naturally.",
    description: [
      "Newborn sessions are relaxed, unhurried and led entirely by your baby. We keep the studio warm, pause for every feed and cuddle, and only use poses that are comfortable and safe.",
      "Expect soft light, simple wraps and natural textures, with time for portraits of parents and siblings if you would like them.",
    ],
    idealAge: "Ideally 5 to 15 days old",
    benefits: [
      {
        title: "Safety first",
        body: "Every pose is supported, and composite techniques are used where a pose needs it.",
      },
      {
        title: "Baby-led pace",
        body: "Sessions allow time for feeding, settling and cuddles. There is never a rush.",
      },
      {
        title: "Warm, quiet studio",
        body: "A heated studio with white noise, so your baby stays settled and comfortable.",
      },
      {
        title: "Clean wraps & props",
        body: "Fabrics and props are washed and sanitised after every single session.",
      },
    ],
    heroImage: demoImage("hero-newborn"),
    coverImage: demoImage("newborn-1"),
  },
  {
    slug: "milestone",
    name: "Baby Milestone Photography",
    shortName: "Milestones",
    tagline: "Sitting up, first smiles, first steps.",
    summary:
      "Celebrate the big little moments, from the first smile at three months to the first steps at one year.",
    description: [
      "Milestone sessions follow your baby's development: tummy time and first smiles, confident sitting, crawling and those wobbly first steps.",
      "Many families book a milestone series so the photographs tell the story of a whole year.",
    ],
    idealAge: "3, 6, 9 and 12 months",
    benefits: [
      {
        title: "Personality on display",
        body: "Playful prompts and favourite toys bring out real expressions.",
      },
      { title: "Series option", body: "Book several milestones together for a consistent, beautiful set." },
      {
        title: "Short, happy sessions",
        body: "Shorter sessions planned around naps keep little ones cheerful.",
      },
      { title: "Set styling included", body: "Themed set-ups chosen with you to match each stage." },
    ],
    heroImage: demoImage("hero-milestone"),
    coverImage: demoImage("milestone-1"),
  },
  {
    slug: "cake-smash",
    name: "Cake Smash Photography",
    shortName: "Cake Smash",
    tagline: "One candle, a whole lot of joy.",
    summary:
      "A styled first-birthday shoot: portraits first, then a cake to explore, and a splash clean-up to finish.",
    description: [
      "We start with calm portraits in the birthday set, then bring out the cake and let your little one decide what happens next.",
      "A gentle splash in the bath at the end means your baby goes home clean, and you get a few extra bubbly photos.",
    ],
    idealAge: "Around the first birthday (11 to 13 months)",
    benefits: [
      {
        title: "Themed set design",
        body: "Backdrops, bunting and balloons styled around your chosen colours.",
      },
      { title: "Cake coordination", body: "Tips on smash-friendly cakes and allergy-aware options." },
      { title: "Splash clean-up", body: "A warm bath set-up for bubbly bonus photos and an easy trip home." },
      { title: "Portrait + play", body: "Classic birthday portraits as well as the fun, messy moments." },
    ],
    heroImage: demoImage("hero-cake-smash"),
    coverImage: demoImage("cake-smash-1"),
  },
  {
    slug: "maternity",
    name: "Maternity Photography",
    shortName: "Maternity",
    tagline: "Celebrate the bump, and the becoming.",
    summary:
      "Elegant studio or golden-hour portraits that celebrate pregnancy, with gowns and styling support.",
    description: [
      "Maternity portraits are about how this moment feels. We guide every pose so you feel comfortable and confident, solo or with your partner and children.",
      "Choose a minimal studio look, flowing gowns, or soft outdoor light at golden hour.",
    ],
    idealAge: "Ideally between 28 and 34 weeks",
    benefits: [
      { title: "Studio wardrobe", body: "A curated selection of maternity gowns in a range of sizes." },
      { title: "Guided posing", body: "Gentle, flattering direction throughout, with no experience needed." },
      { title: "Partner & siblings", body: "Include the whole family for a few portraits together." },
      { title: "Comfort breaks", body: "Seating, water and time to rest whenever you need it." },
    ],
    heroImage: demoImage("hero-maternity"),
    coverImage: demoImage("maternity-1"),
  },
  {
    slug: "family",
    name: "Family Photography",
    shortName: "Family",
    tagline: "Your people, exactly as they are.",
    summary:
      "Relaxed family portraits in the studio or outdoors, with plenty of play, laughter and real connection.",
    description: [
      "Family sessions are about connection rather than perfection. We mix a few classic group portraits with play and candid moments.",
      "Grandparents, siblings and even well-behaved pets are welcome; just let us know when you book.",
    ],
    idealAge: "Every age and every stage",
    benefits: [
      { title: "Natural direction", body: "Simple prompts that create genuine smiles and interaction." },
      { title: "Studio or outdoors", body: "Choose the studio, or a location at golden hour." },
      { title: "Wardrobe guidance", body: "Colour palettes and outfit ideas that photograph beautifully." },
      { title: "Generations welcome", body: "Extended family groupings are easy to add." },
    ],
    heroImage: demoImage("hero-family"),
    coverImage: demoImage("family-1"),
  },
];

const bySlug = new Map(categories.map((c) => [c.slug, c]));

export function getCategory(slug: string): PhotographyCategory | undefined {
  return bySlug.get(slug as CategorySlug);
}

export function categoryName(slug: CategorySlug): string {
  return bySlug.get(slug)?.shortName ?? slug;
}
