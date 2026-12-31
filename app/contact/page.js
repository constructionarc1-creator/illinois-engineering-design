import ContactHero from "@/components/contact/ContactHero";
import ContactInformation from "@/components/contact/ContactInformation";
import ContactForm from "@/components/contact/ContactForm";

import "@/styles/contact.css";

export const metadata = {
  title: "Contact Us | Illinois Engineering Design",
  description:
    "Get in touch with Illinois Engineering Design to discuss your architectural and engineering design requirements.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactInformation />
      <ContactForm />
    </main>
  );
}