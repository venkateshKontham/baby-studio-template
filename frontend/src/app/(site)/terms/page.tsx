import { LegalPage } from "@/components/legal/legal-page";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Terms & Conditions",
  description: "Booking, payment, rescheduling and image-use terms for Baby Studio photography sessions.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms"
      updated="December 2026"
      intro="These terms apply to photography sessions booked with the studio. By sending a booking request you agree to them."
      sections={[
        {
          heading: "Booking requests",
          paragraphs: [
            "A booking request is not a confirmed booking. Your session is confirmed only when the studio confirms it in writing and any agreed retainer has been received.",
          ],
        },
        {
          heading: "Payments",
          paragraphs: [
            "Prices, retainers and payment schedules are confirmed in writing before your session. Prices shown on this website may change.",
          ],
        },
        {
          heading: "Rescheduling and cancellation",
          items: [
            "Newborn sessions are scheduled flexibly around your baby's arrival.",
            "Other sessions can be rescheduled once with reasonable notice.",
            "If your child is unwell, please let us know and we will rearrange at no cost.",
          ],
        },
        {
          heading: "Safety",
          paragraphs: [
            "Your child's safety always comes first. The photographer may decline any pose or prop that they judge to be unsafe, and a parent or guardian must remain present throughout the session.",
          ],
        },
        {
          heading: "Copyright and image use",
          paragraphs: [
            "The studio retains copyright in the photographs. You receive a personal licence to print and share your images for non-commercial use.",
            "The studio will not use photographs of your child for portfolio, website, social media or marketing purposes without your separate written consent.",
          ],
        },
        {
          heading: "Liability",
          paragraphs: [
            "In the unlikely event that photographs cannot be delivered due to circumstances beyond our control, liability is limited to a refund of amounts paid for the affected session.",
          ],
        },
      ]}
    />
  );
}
