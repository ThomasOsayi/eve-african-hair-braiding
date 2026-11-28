// Single source of truth for business info.
export const SITE = {
  name: "Eve African Hair Braiding",
  phone: "+17022022687",
  phoneDisplay: "(702) 202-2687",
  phone2: "+17027826746",
  phone2Display: "(702) 782-6746",
  address1: "610 E. Sahara Ave, Suite 12",
  address2: "Las Vegas, NV 89104",
  instagram: "eve_vegas_braids",
  instagramUrl: "https://instagram.com/eve_vegas_braids",
  mapsUrl:
    "https://maps.google.com/?q=610+E+Sahara+Ave+Suite+12+Las+Vegas+NV+89104",
  url: "https://eveafricanbraiding.com",
} as const;

export const TEL_HREF = `tel:${SITE.phone}`;
