export type Leader = { name: string; role: string; bio?: string; /** A file in public/, e.g. "/leaders/name.webp". */ photo: string | null };

/** Facts about Echo. Leave a value as null (or a list empty) until Echo supplies it. */
export const company: {
  name: string; motto: string; address: string[]; facebook: string;
  phone: string | null; whatsapp: string | null; email: string | null; staffPortal: string | null;
  leaders: Leader[]; profile: string | null; clearingConfirmed: boolean; liberianOwned: boolean;
  ratesApproved: boolean; logoApproved: boolean;
} = {
  name: "Echo Group of Companies",
  motto: "Building solutions. Creating opportunities.",
  address: ["TTLB Building, Carey & Johnson Street", "Monrovia, Liberia"],
  facebook: "https://www.facebook.com/p/Echo-Group-of-Companies-61587251012449/",
  phone: null, // e.g. "+231 ..."
  whatsapp: null, // e.g. "+231 ..."
  email: null,
  /** Optional. When set, a "Staff login" link appears in the footer. */
  staffPortal: null,
  /** Shown in this order on the Leadership page. Get each person's agreement before adding them. */
  leaders: [],
  /** The company profile, e.g. "/echo-company-profile.pdf" after adding that file to public/. */
  profile: null,
  /** Set to true once Echo confirms it offers clearing and forwarding, and approves that page's wording. */
  clearingConfirmed: false,
  /** Set to true once Echo confirms it is Liberian-owned. The About page then says so. */
  liberianOwned: false,
  /** Set to true once Echo confirms the sample building prices in src/lib/cost.ts. */
  ratesApproved: false,
  /** Set to true once src/components/logo.tsx matches Echo's official logo file. */
  logoApproved: false,
};
