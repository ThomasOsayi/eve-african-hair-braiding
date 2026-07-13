// Single source of truth for business info.
// Swap PHONE + PHONE_DISPLAY once Eve gives you her real number.
export const SITE = {
  name: "Eve African Hair Braiding",
  phone: "+17025550134", // TODO: replace with real number
  phoneDisplay: "(702) 555-0134", // TODO: replace with real number
  address1: "610 E. Sahara Ave, Suite 12",
  address2: "Las Vegas, NV 89104",
  instagram: "eve_vegas_braids",
  instagramUrl: "https://instagram.com/eve_vegas_braids",
  mapsUrl:
    "https://maps.google.com/?q=610+E+Sahara+Ave+Suite+12+Las+Vegas+NV+89104",
  url: "https://eveafricanbraiding.com",
} as const;

export const TEL_HREF = `tel:${SITE.phone}`;
