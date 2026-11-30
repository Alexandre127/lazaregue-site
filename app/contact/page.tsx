import type { Metadata } from "next";
import styles from "./contact.module.css";
import ContactBody from "./_components/ContactBody";

const TITLE = "Avocat droit du numérique Paris | Contact | Lazarègue Avocats";
const DESCRIPTION =
  "Lazarègue Avocats, 18 rue de Tilsitt, Paris 17e · 01 81 70 62 00. Cyberattaque, litige informatique, RGPD, IA, fraude : exposez votre situation.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/contact",
    siteName: "Lazarègue Avocats", images: [{ url: "/og/contact", width: 1200, height: 630, alt: "Échanger avec un avocat — Lazarègue Avocats" }],
    locale: "fr_FR",
    type: "website",
  },
  twitter: { card: "summary_large_image", images: [{ url: "/og/contact", alt: "Échanger avec un avocat — Lazarègue Avocats" }], title: TITLE, description: DESCRIPTION },
};

// Fiche d'identité du cabinet (LegalService) : portée une seule fois par le
// layout racine. Plus de balisage cabinet propre à cette page (évite le doublon).

export default function Page() {
  return (
    <main id="contenu" className={styles.page}>
      <ContactBody />
    </main>
  );
}
