export type Client = {
  id: string;
  name: string;
  logo: string;
  /** Optional display width hint for very wide/wordmark logos */
  wide?: boolean;
};

export const clients: Client[] = [
  { id: "wakeb", name: "Wakeb", logo: "/images/clients/wakeb-logo.png" },
  { id: "wazin", name: "Wazin", logo: "/images/clients/wazin.svg" },
  { id: "houya", name: "Houya", logo: "/images/clients/Houya.png" },
  { id: "saudi-dates", name: "Saudi Dates", logo: "/images/clients/saudl-Dates.svg", wide: true },
  { id: "ncpd-academy", name: "NCPD Academy", logo: "/images/clients/The-Electronic-Palm-and-Dates-Academy.svg", wide: true },
  { id: "krz", name: "KRZ", logo: "/images/clients/krz-2.png" },
  { id: "mouzare", name: "Mouzare", logo: "/images/clients/Mouzare.png" },
  { id: "alhusayni", name: "Alhusayni", logo: "/images/clients/alhusayni.png" },
  { id: "alsoliman", name: "Al Soliman", logo: "/images/clients/alslman.png" },
  { id: "icb", name: "ICB Schools", logo: "/images/clients/icbschools.png" },
  { id: "way14", name: "Way14", logo: "/images/clients/way14-2.png" },
  { id: "juliet", name: "Juliet Divers", logo: "/images/clients/my.juliet.png" },
];
