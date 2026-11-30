import type { Metadata } from "next";
import { AccueilV4 } from "@/components/home/accueil-v4/AccueilV4";
import { AMIR_BARREAU } from "@/lib/equipe";

/**
 * La page d'accueil n'avait pas de métadonnées propres : elle héritait du
 * titre générique du site. C'est pourtant elle qui reçoit les recherches de
 * marque (« lazarègue avocats ») — les premières à ressortir pour un site neuf.
 */
const TITLE = "Avocat droit du numérique à Paris | Lazarègue Avocats";
const DESCRIPTION =
  "Lazarègue Avocats, cabinet en droit du numérique à Paris depuis 2016 : cybersécurité, RGPD, IA, contrats IT et contentieux, avec des experts techniques.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Lazarègue Avocats", images: [{ url: "/og-lazaregue-avocats.jpg", width: 1200, height: 630, alt: "Lazarègue Avocats — avocats en droit du numérique" }],
    locale: "fr_FR",
    type: "website",
  },
  twitter: { card: "summary_large_image", images: [{ url: "/og-lazaregue-avocats.jpg", alt: "Lazarègue Avocats — avocats en droit du numérique" }], title: TITLE, description: DESCRIPTION },
};

/**
 * Membres de l'équipe pour le balisage Person. Les intitulés reprennent
 * exactement ceux affichés dans la section équipe de la page (section-equipe) :
 * ce composant est `"use client"` et ne peut pas exporter ses données vers
 * cette page serveur, d'où la reprise à l'identique ici.
 */
const EQUIPE = [
  { nom: "Alexandre Lazarègue", intitule: "Avocat au barreau de Paris", domaine: "Cybercriminalité et gestion de crise" },
  { nom: "Sarah Hinderer", intitule: "Avocate aux barreaux de Paris et de Montréal", domaine: "Données personnelles et intelligence artificielle" },
  { nom: "Amir Ben Majed", intitule: AMIR_BARREAU, domaine: "Contrats IT et contentieux informatique" },
  { nom: "Khalid Sookia", intitule: "Consultant technique en cybersécurité", domaine: "Investigation numérique" },
  { nom: "Nadia Abchiche-Mimouni", intitule: "Maîtresse de conférences en informatique à l'Université Côte d'Azur", domaine: "Intelligence artificielle et éthique algorithmique" },
];

const CABINET_ID = "https://lazaregue-avocats.fr/#cabinet";

/**
 * Balisage de l'équipe (Person) rattaché au cabinet par son `@id` (#cabinet),
 * déclaré une seule fois dans le layout racine. La fiche d'identité du cabinet
 * (LegalService) n'est plus répétée ici : elle est portée par le layout.
 */
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": EQUIPE.map((m) => ({
    "@type": "Person",
    name: m.nom,
    jobTitle: m.intitule,
    description: m.domaine,
    worksFor: { "@id": CABINET_ID },
    url: "https://lazaregue-avocats.fr/le-cabinet",
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <AccueilV4 />
    </>
  );
}
