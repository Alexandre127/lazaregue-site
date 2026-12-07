import type { Metadata } from "next";
import styles from "./piece.module.css";

/**
 * Pièce vidéo consultable depuis des conclusions (lien + QR code).
 *
 * Page HORS SITE, volontairement dépouillée :
 *  - adresse neutre (jeton aléatoire), sans nom de partie ni référence de
 *    dossier ; aucune entrée de menu, absente du sitemap ;
 *  - noindex/nofollow/noarchive (balise ci-dessous + en-tête X-Robots-Tag posé
 *    sur /v/* dans next.config.mjs, qui couvre aussi le fichier vidéo) ;
 *  - sans habillage ni mesure d'audience (voir components/layout/hors-pieces) ;
 *  - accessible à toute personne disposant du lien : ce n'est PAS un espace
 *    confidentiel.
 *
 * Exceptions assumées à la charte : pas de H1 en Bebas ni de BreadcrumbList —
 * la page n'appartient pas à l'arborescence du site et n'affiche que la
 * légende de la pièce.
 *
 * Fichier : remultiplexage MP4 « faststart » du fichier d'origine (déjà en
 * MP4 : vidéo H.264 Main 640×352, 30 i/s ; audio AAC-LC stéréo 44,1 kHz),
 * SANS réencodage — flux copiés tels quels, piste audio conservée. Empreinte
 * SHA-256 des paquets identique pour l'original et le fichier publié :
 *   vidéo 734ad742…a7dad
 *   audio af210b7c…05d3a
 * (métadonnées de conteneur retirées, « faststart » placé pour une lecture
 * immédiate en streaming). Date de la vidéo — 3 mai 2022 — établie par le
 * bordereau de pièces et les conclusions (pièce n° 10).
 */

const VIDEO = "/v/0ac0g1xkb3.mp4";
const AFFICHE = "/v/0ac0g1xkb3.jpg";

export const metadata: Metadata = {
  title: "Vidéo promotionnelle — 3 mai 2022",
  description: "Vidéo — 3 mai 2022 — 1 min 58 s.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  // Pas d'aperçu riche en cas de partage du lien.
  openGraph: null,
  twitter: null,
};

export default function Page() {
  return (
    <main id="contenu" className={styles.page}>
      <div className={styles.cadre}>
        <h1 className={styles.titre}>Vidéo promotionnelle — 3 mai 2022 — 1 min 58 s</h1>
        <video
          className={styles.lecteur}
          controls
          playsInline
          preload="metadata"
          poster={AFFICHE}
          width={640}
          height={352}
        >
          <source src={VIDEO} type="video/mp4" />
          <a href={VIDEO}>Ouvrir la vidéo</a>
        </video>
        <p className={styles.note}>Pièce reproduite sans réencodage : l&apos;image et le son sont identiques au fichier d&apos;origine.</p>
      </div>
    </main>
  );
}
