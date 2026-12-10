import { LegalPage } from "@/components/legal/legal-page";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "How Baby Studio collects, uses and protects personal information and photographs of children.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      updated="December 2026"
      intro="We take the privacy of families, and especially of children, seriously. This policy explains what we collect, why, and the choices you have."
      sections={[
        {
          heading: "Information we collect",
          items: [
            "Contact details you give us: name, email address and mobile number.",
            "Booking details: session type, package, preferred date and time, your baby's age or due date and any notes.",
            "Photographs taken during your session.",
            "Basic technical data needed to run the website securely (for example, server logs).",
          ],
        },
        {
          heading: "How we use it",
          items: [
            "To respond to enquiries and manage bookings.",
            "To deliver your photographs through a private online gallery.",
            "To meet legal, accounting and tax obligations.",
          ],
          paragraphs: [
            "We do not sell personal information, and we do not use it for third-party advertising.",
          ],
        },
        {
          heading: "Photographs of children",
          paragraphs: [
            "Client galleries are private by default and shared only with the parent or guardian who booked.",
            "We never publish photographs of your child on this website, social media or in marketing without separate, explicit written consent from a parent or guardian. Consent can be withdrawn at any time, and we will remove the images we control.",
          ],
        },
        {
          heading: "Storage and retention",
          paragraphs: [
            "Data is stored with reputable providers using encryption in transit. Booking records are kept only as long as needed for the purposes above and our legal obligations; photographs are kept for the period stated in your package.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "You can ask to access, correct or delete your personal information, or withdraw consent, by contacting the studio using the details on the contact page. Applicable data-protection law (for example, India's Digital Personal Data Protection Act, 2023) may give you further rights.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "This site stores your chosen colour theme in your browser's local storage. It does not use advertising cookies.",
          ],
        },
      ]}
    />
  );
}
