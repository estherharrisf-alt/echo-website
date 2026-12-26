/** Facts about Echo. Leave a value as null until Echo supplies it. */
export const company: {
  name: string; motto: string; address: string[]; facebook: string;
  phone: string | null; whatsapp: string | null; email: string | null; staffPortal: string | null;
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
  /** Set to true once Echo confirms the sample building prices in src/lib/cost.ts. */
  ratesApproved: false,
  /** Set to true once src/components/logo.tsx matches Echo's official logo file. */
  logoApproved: false,
};
