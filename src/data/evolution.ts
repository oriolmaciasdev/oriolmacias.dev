/**
 * The versions shown on /evolution, oldest first. Each one was rebuilt from its
 * commit and measured the same way: first visit to the English home at 1280px,
 * every response uncompressed. Images: public/images/evolution/<image>-{640,1280}.webp.
 * @file src/data/evolution.ts
 */
import type { Localized } from "../i18n";

export interface SiteVersion {
    /** ISO date of the commit. */
    date: string;
    commit: string;
    image: string;
    /** Everything the first visit downloads, in KB (1 KB = 1000 bytes). */
    downloadKb: number;
    /** JavaScript in files plus inline scripts, in KB (1 KB = 1000 bytes). */
    scriptKb: number;
    title: Localized;
    body: Localized;
}

export const SITE_VERSIONS: SiteVersion[] = [
    {
        date: "2025-03-18",
        commit: "9f3ac1cb8e8b1edac5dcd64e509ad8f8b8a05787",
        image: "2025-03",
        downloadKb: 631,
        scriptKb: 167,
        title: {
            en: "The first version, with sample data",
            es: "La primera versión, con datos de ejemplo",
            fr: "La première version, avec des données d'exemple",
            de: "Die erste Version, mit Beispieldaten",
        },
        body: {
            en: "One page in English, built with Astro and React. The photo was still an empty box and the email was made up, but the dark background and the red are the ones you see today.",
            es: "Una sola página en inglés, hecha con Astro y React. La foto era un hueco y el correo, inventado, pero el fondo oscuro y el rojo son los de hoy.",
            fr: "Une seule page en anglais, faite avec Astro et React. La photo était un cadre vide et l'adresse e-mail était fictive, mais le fond sombre et le rouge sont ceux d'aujourd'hui.",
            de: "Eine einzige Seite auf Englisch, gebaut mit Astro und React. Das Foto war noch ein leerer Rahmen und die E-Mail-Adresse erfunden, aber der dunkle Hintergrund und das Rot sind bis heute geblieben.",
        },
    },
    {
        date: "2025-04-01",
        commit: "f4ac4f99119b43f872e6731b1621cfba53cf4b01",
        image: "2025-04",
        downloadKb: 4543,
        scriptKb: 206,
        title: {
            en: "Three languages and a photo that weighed too much",
            es: "Tres idiomas y una foto que pesaba demasiado",
            fr: "Trois langues et une photo trop lourde",
            de: "Drei Sprachen und ein viel zu großes Foto",
        },
        body: {
            en: "Spanish and French arrived, with real data and a CV to download. It was also the slowest version: the photo alone took 3.9 MB.",
            es: "Llegaron el español y el francés, los datos reales y el CV para descargar. También fue la versión más pesada: solo la foto ocupaba 3,9 MB.",
            fr: "L'espagnol et le français sont arrivés, avec de vraies données et un CV à télécharger. C'était aussi la version la plus lourde : la photo pesait à elle seule 3,9 Mo.",
            de: "Spanisch und Französisch kamen dazu, mit echten Daten und einem Lebenslauf zum Herunterladen. Es war auch die schwerste Version: Allein das Foto hatte 3,9 MB.",
        },
    },
    {
        date: "2025-12-03",
        commit: "959b3e6fb7dd1b59845d653c49c3980a80425449",
        image: "2025-12",
        downloadKb: 579,
        scriptKb: 14,
        title: {
            en: "The same page without React",
            es: "La misma página, sin React",
            fr: "La même page, sans React",
            de: "Dieselbe Seite ohne React",
        },
        body: {
            en: "A CV barely needs JavaScript, so I rewrote every component without React. The photo now comes in the size each screen needs, and German completes the four languages.",
            es: "Un CV apenas necesita JavaScript, así que reescribí todos los componentes sin React. La foto se sirve en el tamaño que necesita cada pantalla y el alemán completa los cuatro idiomas.",
            fr: "Un CV n'a presque pas besoin de JavaScript : j'ai donc réécrit tous les composants sans React. La photo est servie à la taille adaptée à chaque écran et l'allemand complète les quatre langues.",
            de: "Ein Lebenslauf braucht kaum JavaScript, also habe ich alle Komponenten ohne React neu geschrieben. Das Foto wird in der passenden Größe für jeden Bildschirm geliefert, und mit Deutsch sind es vier Sprachen.",
        },
    },
    {
        date: "2026-06-22",
        commit: "9e9b6bf69cb899558e43598d89f36f324ec3a5fa",
        image: "2026-06",
        downloadKb: 347,
        scriptKb: 14,
        title: {
            en: "A blog, and a clearer first screen",
            es: "Un blog y una portada más clara",
            fr: "Un blog et un premier écran plus clair",
            de: "Ein Blog und ein klarerer Einstieg",
        },
        body: {
            en: "The first screen now says what I do, where I am and when I could start. The blog opened, and Google Analytics went away with its cookies.",
            es: "La portada ya dice qué hago, dónde estoy y cuándo podría empezar. Se abrió el blog y desapareció Google Analytics, con sus cookies.",
            fr: "Le premier écran indique désormais ce que je fais, où je suis et quand je pourrais commencer. Le blog a ouvert, et Google Analytics a disparu avec ses cookies.",
            de: "Der erste Bildschirm zeigt jetzt, was ich mache, wo ich bin und wann ich anfangen könnte. Der Blog ging online, und Google Analytics verschwand samt Cookies.",
        },
    },
    {
        date: "2027-01-01",
        commit: "e801a9dee081d25ada5b3627d8f37855dd0e1fdc",
        image: "2027-01",
        downloadKb: 376,
        scriptKb: 10,
        title: {
            en: "Today",
            es: "Hoy",
            fr: "Aujourd'hui",
            de: "Heute",
        },
        body: {
            en: "More posts, corrected CV facts, a legal notice and wider pages for reading. Every change goes through automatic checks for colour contrast, translations and code errors before it is published.",
            es: "Más artículos, datos del CV corregidos, un aviso legal y páginas más anchas para leer. Antes de publicarse, cada cambio pasa comprobaciones automáticas de contraste, traducciones y errores de código.",
            fr: "Plus d'articles, des informations du CV corrigées, des mentions légales et des pages plus larges pour la lecture. Avant d'être publié, chaque changement passe des contrôles automatiques de contraste, de traductions et d'erreurs de code.",
            de: "Mehr Beiträge, korrigierte Angaben im Lebenslauf, ein Impressum und breitere Seiten zum Lesen. Vor der Veröffentlichung durchläuft jede Änderung automatische Prüfungen auf Kontrast, Übersetzungen und Codefehler.",
        },
    },
];
