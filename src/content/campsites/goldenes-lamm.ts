import type { CampsiteConfig } from "../types";

/**
 * Wohnmobil-Stellplatz Goldenes Lamm — Weißenbach am Lech, Tirol.
 * Inhalte 100 % aus raw/digest (eigene Quelle). Stellplatz am Hotel-Gasthof Goldenes Lamm.
 */
const IMG = "/campsites/goldenes-lamm";

const goldenesLamm: CampsiteConfig = {
  name: "Wohnmobil-Stellplatz Goldenes Lamm",
  shortName: "Goldenes Lamm",
  slug: "goldenes-lamm",
  ort: "Weißenbach am Lech",
  region: "Tirol",
  brandKind: "Wohnmobil-Stellplatz",
  regionLong: "Lechtal · Naturparkregion Reutte · Tirol",

  heroVariant: "center",

  claim: "Dein Stellplatz mitten in den Lechtaler Bergen",
  claimEmphasis: "Lechtaler Bergen",
  emailDetail: "euer hauseigenes Fischwasser am Weißenbach",
  intro:
    "Mit dem Wohnmobil ankommen, wo die Lechtaler und Allgäuer Alpen direkt beginnen: ein ebener, gebührenpflichtiger Stellplatz in Gasthausnähe — mit Strom, Wasser und Entsorgung inklusive.",

  logo: { src: `${IMG}/logo-977d365b6f.png`, alt: "Goldenes Lamm Logo" },

  statement: {
    text: "Du stellst dein Wohnmobil dort ab, wo die Lechtaler Berge direkt am Gasthof beginnen.",
    emphasis: "direkt am Gasthof",
  },

  pillars: [
    {
      title: "Gasthof gleich nebenan",
      text: "Frühstücksbuffet, 4-Gänge-Menü und das WC im Haus — der Stellplatz liegt direkt am Gasthof.",
      image: { src: `${IMG}/gallery-7d4c114201.webp`, alt: "Hotel-Gasthof Goldenes Lamm in Weißenbach am Lech" },
    },
    {
      title: "Persönlich empfangen",
      text: "Familie Schweißgut führt das Goldene Lamm — René, Corina und ihre Söhne heißen dich willkommen.",
      image: { src: `${IMG}/gallery-898dfc2656.webp`, alt: "Rezeption im Hotel-Gasthof Goldenes Lamm" },
    },
    {
      title: "Hauseigenes Fischwasser",
      text: "Fliegenfischen im eigenen Revier am Weißenbach — nur 200 Meter vom Haus, mit Reviereinweisung.",
      image: { src: `${IMG}/gallery-38c6f4dda1.webp`, alt: "Fliegenfischer am Weißenbach im hauseigenen Revier" },
    },
  ],

  usps: ["Strom inklusive", "Wasser & Entsorgung", "Hunde willkommen", "Zentrum zu Fuß", "E-Bike-Verleih", "Eigenes Fischwasser"],

  trust: {
    heading: "Womit überrascht dich das Goldene Lamm?",
    headingEmphasis: "Goldene Lamm",
    intro:
      "Ein ebener Stellplatz mitten in Weißenbach am Lech — mit Strom, Ver- und Entsorgung, kurzen Wegen ins Zentrum und einem Gasthof samt eigenem Fischwasser direkt nebenan.",
  },

  awards: [],

  saison: { von: "Mitte April", bis: "Ende Juni" },

  hero: {
    aerial: { src: `${IMG}/gallery-4c7a55d478.webp`, alt: "Bergpanorama über Weißenbach am Lech mit Blick in die Lechtaler Alpen" },
  },

  breather: {
    image: { src: `${IMG}/gallery-66e9c6db81.webp`, alt: "Der Lech mäandert durch das Lechtal zwischen den Bergen" },
    line: "Der Lech — einer der naturbelassensten Flüsse Europas.",
  },

  camping: {
    heading: "Dein Stellplatz im Goldenen Lamm",
    intro:
      "Ein gebührenpflichtiger Wohnmobil-Stellplatz in den Bergen, direkt am Hotel-Gasthof Goldenes Lamm — mit allem, was du für eine unkomplizierte Nacht im Lechtal brauchst.",
    features: [
      {
        title: "Ebener Wohnmobil-Stellplatz",
        text: "Überwiegend ebener, befestigter und geschotterter Untergrund in Gasthausnähe, das Zentrum erreichst du zu Fuß.",
        image: { src: `${IMG}/amenity-60bb3cd838.webp`, alt: "Wohnmobil-Stellplatz am Goldenen Lamm vor den Bergen" },
      },
      {
        title: "Frühstück & 4-Gänge-Abendmenü",
        text: "Frühstücksbuffet für € 17 und ein 4-Gänge-Abendmenü für € 28 im Hotel, auf Vorreservierung auch für Camper.",
        image: { src: `${IMG}/gallery-a9fad58fe1.webp`, alt: "Frisch angerichtetes Gericht aus der Küche im Goldenen Lamm" },
      },
      {
        title: "E-Bikes & E-Auto-Laden",
        text: "Drei E-Bikes für Erwachsene und eines für Kinder zum Verleih, dazu zwei E-Auto-Ladestationen vor dem Haus.",
        image: { src: `${IMG}/gallery-fe49e63b39.webp`, alt: "E-Bikes an einer Rastbank am See in der Region" },
      },
      {
        title: "Wander- & Radwege",
        text: "Spazier-, Wander- und Radwege starten direkt vor der Tür, am Lech entlang und hinauf in die Berge.",
        image: { src: `${IMG}/gallery-2e25e6ce12.webp`, alt: "Wanderer auf einer Alm in den Lechtaler Alpen" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg ins Lechtal",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die Fernpassstraße bis Reutte, dann auf der B198 ins Lechtal nach Weißenbach — der Stellplatz liegt in Gasthausnähe.",
      },
      {
        title: "Mit der Bahn",
        text: "Bahnhof Reutte in Tirol, weiter mit dem Regionalbus ins Lechtal; ein ÖPNV-Anschluss ist in der Nähe.",
      },
      {
        title: "Anreise & Saison",
        text: "Anreise täglich zwischen 12 und 20 Uhr · Saison von Mitte April bis Ende Juni (2026 familiär bedingt früher; ab 2027 wieder bis Ende Oktober).",
      },
    ],
  },

  galerie: {
    heading: "Rund um Weißenbach am Lech",
    headingEmphasis: "Weißenbach",
    intro:
      "Berge, Bergseen und der wilde Lech — ein paar Eindrücke aus der Naturparkregion Reutte rund um deinen Stellplatz.",
    tag: "Lechtal · Tirol",
    images: [
      { src: `${IMG}/gallery-b13c94f2de.webp`, alt: "Steg an einem türkisen Bergsee an einem Sommertag" },
      { src: `${IMG}/gallery-16a90db130.webp`, alt: "Bergsee zwischen den Gipfeln in der Naturparkregion Reutte" },
      { src: `${IMG}/hero-33acd89628.webp`, alt: "Burgenwelt und Highline bei Reutte im Sommer" },
      { src: `${IMG}/gallery-bf40894df6.webp`, alt: "Aussicht von der Burgruine Ehrenberg über das Tal" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Stellplatz",
    headingEmphasis: "deinen Stellplatz",
    intro:
      "Sag uns Anreise und Nächte — Familie Schweißgut bestätigt dir deinen Wohnmobil-Stellplatz persönlich.",
    pricesArePlaceholder: false,
    priceNote:
      "Preis pro Wohnmobil/Nacht · ab 2. Nacht € 20 · zzgl. Ortstaxe € 3 pro Erwachsener/Nacht · Barzahlung. Strom, Wasser und Entsorgung inklusive. Hinweis: 2026 nur bis Ende Juni geöffnet (familiäre Gründe); ab Mitte April 2027 wieder regulär.",
    highlight: {
      title: "Alles inklusive",
      text: "Strom, Frisch- und Brauchwasser, Müll und Chemie-WC-Entsorgung sind im Preis enthalten.",
    },
    categories: [
      { id: "wohnmobil", label: "Wohnmobil-Stellplatz", perNight: 27 },
    ],
  },

  kontakt: {
    coords: { lat: 47.441324, lng: 10.638304 },
    tel: "+43 5678 5216",
    telHref: "tel:+4356785216",
    mail: "hotel@goldenes-lamm.at",
    facebook: "https://www.facebook.com/goldeneslammtirol/",
    adresse: "Oberbach 14 · 6671 Weißenbach am Lech · Tirol",
  },

  languages: ["DE"],

  nav: [
    { label: "Stellplatz", href: "#camping", children: [
      { label: "Stellplatz", href: "#camping" },
      { label: "Preise", href: "#booking" },
    ]},
    { label: "Region", href: "#galerie" },
    { label: "Preise & Anreise", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default goldenesLamm;
