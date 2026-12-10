import type { CategorySlug, FaqItem } from "./types";

/** Demo FAQ content describing sample studio policies. Adapt every answer to the studio's real policies. */
export const faqs: FaqItem[] = [
  {
    id: "when-to-book",
    topic: "Booking",
    question: "When should I book my session?",
    answer:
      "For newborn sessions, we recommend booking during your second trimester with an estimated due date. We then confirm the exact session date once your baby arrives. Other sessions are best booked 3 to 4 weeks in advance.",
    categories: ["newborn", "maternity"],
  },
  {
    id: "how-booking-works",
    topic: "Booking",
    question: "How does online booking work?",
    answer:
      "Choose a session type, package, date and time, then send your details. The studio reviews your request and confirms by email or phone. A slot is only reserved once the studio confirms it.",
  },
  {
    id: "reschedule",
    topic: "Booking",
    question: "Can I reschedule if my baby arrives early or is unwell?",
    answer:
      "Of course. Babies keep their own schedules. Let us know as soon as you can and we'll find the next suitable date at no extra cost.",
  },
  {
    id: "safety",
    topic: "Sessions & safety",
    question: "How do you keep newborns safe during the session?",
    answer:
      "Safety comes before any pose. A parent or assistant is always within reach, props are weighted and padded, and some poses are created as composites so that your baby is supported at all times. We never force a pose.",
    categories: ["newborn"],
  },
  {
    id: "hygiene",
    topic: "Sessions & safety",
    question: "Are props and wraps cleaned between sessions?",
    answer:
      "Yes. All wraps and fabrics are washed after every session, and hard props are sanitised. The studio is cleaned and aired between clients.",
  },
  {
    id: "session-length",
    topic: "Sessions & safety",
    question: "How long does a session last?",
    answer:
      "It depends on the package: from 45 minutes for a family mini session to up to 4 hours for an unhurried newborn session with feeding and settling breaks.",
  },
  {
    id: "what-to-bring",
    topic: "Sessions & safety",
    question: "What should we bring?",
    answer:
      "Bring everything you would need for a few hours out: feeds, spare clothes, nappies and a comforter. For maternity and family sessions, bring two or three outfit options in a coordinated palette.",
  },
  {
    id: "cake",
    topic: "Sessions & safety",
    question: "Do you provide the cake for a cake smash?",
    answer:
      "You can bring a cake from your preferred baker, or we can recommend smash-friendly options. Please tell us about any allergies when you book.",
    categories: ["cake-smash"],
  },
  {
    id: "delivery-time",
    topic: "Photos & delivery",
    question: "When will we receive our photographs?",
    answer:
      "Edited photographs are delivered in a private online gallery within 2 to 3 weeks. Express delivery in 5 working days is available as an add-on.",
  },
  {
    id: "privacy",
    topic: "Photos & delivery",
    question: "Will you share our photos online?",
    answer:
      "Never without your explicit written consent. Galleries are private by default, and we only share images publicly if a parent has given permission for those specific photos.",
  },
  {
    id: "raw-files",
    topic: "Photos & delivery",
    question: "Do you provide unedited (RAW) files?",
    answer:
      "No. Every delivered photograph is individually edited, so you receive a finished, consistent collection. You can purchase additional edited images from your gallery.",
  },
  {
    id: "deposit",
    topic: "Pricing & payments",
    question: "Is a deposit required?",
    answer:
      "In this demo policy, a booking is confirmed with a deposit once the studio accepts your request. The balance is due on the day of the session. Online payments will be added in a later release.",
  },
  {
    id: "prices-demo",
    topic: "Pricing & payments",
    question: "Are the prices on this website final?",
    answer:
      "The prices shown in this template are demo prices. The studio publishes its real pricing before launch. Prices are in Indian Rupees (INR).",
  },
  {
    id: "gift",
    topic: "Pricing & payments",
    question: "Do you offer gift vouchers?",
    answer:
      "Gift vouchers are a lovely present for expecting parents. Contact the studio to arrange one for any package.",
  },
];

export function faqsForCategory(category: CategorySlug, limit = 4): FaqItem[] {
  const specific = faqs.filter((f) => f.categories?.includes(category));
  const general = faqs.filter((f) => !f.categories);
  return [...specific, ...general].slice(0, limit);
}

export const faqPreview = ["how-booking-works", "safety", "delivery-time", "privacy"].flatMap(
  (id) => faqs.find((f) => f.id === id) ?? [],
);
