import { demoImage } from "./images";
import type { BlogPost } from "./types";

/** Demo journal articles. Practical guidance written for the template; review before publishing. */
export const blogPosts: BlogPost[] = [
  {
    slug: "preparing-for-your-newborn-session",
    title: "Preparing for your newborn photography session",
    excerpt:
      "A calm, well-fed baby makes for a beautiful session. Here's how to plan the day so everyone stays relaxed.",
    category: "newborn",
    publishedOn: "2026-10-14",
    readingMinutes: 5,
    image: demoImage("newborn-4"),
    isDemo: true,
    body: [
      {
        type: "paragraph",
        text: "Newborn sessions work best in the first two weeks, when babies sleep deeply and curl up naturally. A little preparation helps the whole session feel unhurried.",
      },
      { type: "heading", text: "The day before" },
      {
        type: "list",
        items: [
          "Pack feeds, spare clothes, nappies, wipes and a comforter.",
          "Choose two or three neutral outfits if you'd like family portraits.",
          "Plan your journey so you're not rushing on the day.",
        ],
      },
      { type: "heading", text: "On the morning" },
      {
        type: "paragraph",
        text: "Try to keep your baby awake for a little while before you leave, and plan a full feed just before arriving or as soon as you get to the studio. A sleepy, full baby settles much more easily.",
      },
      {
        type: "tip",
        text: "Dress your baby in a loose, front-opening outfit so it's easy to change without waking them.",
      },
      { type: "heading", text: "During the session" },
      {
        type: "paragraph",
        text: "We follow your baby's lead, pausing for feeds and cuddles whenever needed. Sit back, rest, and enjoy watching the session unfold.",
      },
    ],
  },
  {
    slug: "best-time-for-maternity-photos",
    title: "When is the best time for maternity photos?",
    excerpt: "Most parents choose between 28 and 34 weeks. Here's why, and how to plan around your comfort.",
    category: "maternity",
    publishedOn: "2026-09-02",
    readingMinutes: 4,
    image: demoImage("maternity-2"),
    isDemo: true,
    body: [
      {
        type: "paragraph",
        text: "Between 28 and 34 weeks your bump is beautifully defined, and most expectant parents still feel comfortable moving between poses.",
      },
      { type: "heading", text: "Planning tips" },
      {
        type: "list",
        items: [
          "Book around week 20, so you have time to plan outfits.",
          "Choose a time of day when you usually feel most energetic.",
          "If you're expecting twins, consider an earlier session (around 26 to 30 weeks).",
        ],
      },
      {
        type: "tip",
        text: "Fitted, stretchy fabrics and flowing gowns both photograph beautifully and show off your shape.",
      },
      { type: "heading", text: "Studio or outdoors?" },
      {
        type: "paragraph",
        text: "Studio sessions are comfortable whatever the weather, while golden-hour outdoor sessions give soft, glowing light. Many parents choose a combination of both.",
      },
    ],
  },
  {
    slug: "planning-a-cake-smash",
    title: "Planning a cake smash: a parent's checklist",
    excerpt:
      "From choosing the cake to the clean-up, here's everything you need for a joyful first-birthday shoot.",
    category: "cake-smash",
    publishedOn: "2026-08-11",
    readingMinutes: 4,
    image: demoImage("cake-smash-3"),
    isDemo: true,
    body: [
      {
        type: "paragraph",
        text: "A cake smash is one of the most joyful sessions we photograph. A little planning makes it relaxed for you, and a lot of fun for your one-year-old.",
      },
      { type: "heading", text: "Choosing the cake" },
      {
        type: "list",
        items: [
          "Soft sponge with light buttercream is easier for little hands than fondant.",
          "Avoid deep colours in the icing, which can stain skin and outfits.",
          "Check every ingredient for allergies, and let us know in advance.",
        ],
      },
      { type: "heading", text: "Outfits and colours" },
      {
        type: "paragraph",
        text: "Pick a simple outfit that matches your chosen set colours. Bring a spare outfit for portraits before the cake comes out.",
      },
      { type: "tip", text: "Schedule the session after a good nap. A rested baby enjoys the cake far more." },
    ],
  },
  {
    slug: "what-to-wear-family-photos",
    title: "What to wear for your family photoshoot",
    excerpt:
      "Coordinated, not matching: simple wardrobe guidance that helps every family look relaxed and timeless.",
    category: "family",
    publishedOn: "2026-07-20",
    readingMinutes: 3,
    image: demoImage("family-3"),
    isDemo: true,
    body: [
      {
        type: "paragraph",
        text: "The best family photos come from outfits that feel comfortable and work together as a palette, without everyone matching exactly.",
      },
      { type: "heading", text: "Building a palette" },
      {
        type: "list",
        items: [
          "Choose two or three main colours plus one neutral.",
          "Mix textures (knits, linen, denim) for depth.",
          "Avoid large logos and very bright neon shades.",
        ],
      },
      {
        type: "tip",
        text: "Lay everyone's outfits out together on the bed before the session to check the palette.",
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function relatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  return blogPosts.filter((p) => p.slug !== post.slug).slice(0, limit);
}
