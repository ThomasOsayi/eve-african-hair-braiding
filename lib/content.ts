// All site copy and business details live here, so Eve's real content
// can be swapped in without touching layout. Items marked VERIFY are
// reasonable assumptions that Eve should confirm before launch.

export type Photo = {
  src: string;
  alt: string;
  w: number;
  h: number;
  /** object-position for cropped slots, e.g. "50% 30%" */
  pos?: string;
};

const p = (name: string, alt: string, w: number, h: number, pos?: string): Photo => ({
  src: `/images/${name}.jpg`,
  alt,
  w,
  h,
  pos,
});

export const PHOTOS = {
  lavender: p("lavender-ponytail", "Lavender and purple feed-in braids pulled into a high ponytail", 712, 962, "50% 35%"),
  knotlessLong: p("knotless-long", "Long, small knotless braids with clean triangle parts", 712, 964, "50% 30%"),
  kidsStitch: p("kids-stitch-braids", "Stitch braids with curly ends on a young client", 712, 962, "50% 35%"),
  boho: p("boho-knotless", "Boho knotless braids with curls woven through", 912, 924),
  bohoBack: p("boho-knotless-back", "Boho knotless braids, back view", 729, 922),
  box: p("box-braids-classic", "Classic box braids, jet black, with blue accents", 682, 923, "50% 30%"),
  kinky: p("kinky-twists-burgundy", "Burgundy kinky twists with coiled ends", 712, 854),
  mensStitch: p("mens-stitch-cornrows", "Men's stitch cornrows with sharp parts", 674, 926, "50% 40%"),
  kidsBeads: p("kids-braids-beads", "Kids' braids, half up, finished with beads", 917, 932),
  feedIn: p("jumbo-feed-in-blonde", "Jumbo feed-in braids with a blonde blend", 925, 914),
  silver: p("silver-cornrow-updo", "Silver feed-in cornrows swept into an updo", 908, 907),
  ropeTwists: p("rope-twists-honey", "Long rope twists fading into honey ends", 915, 953),
  mohawkCurls: p("braided-mohawk-curls", "Braided mohawk with burgundy curls", 666, 712),
  mensFreestyle: p("mens-freestyle-braids", "Men's freestyle braids with curved parts", 808, 924),
  stitchCurls: p("stitch-braids-curls", "Feed-in stitch braids with face-framing curls", 832, 860),
  twistMohawk: p("twist-mohawk-caramel", "Twisted mohawk with caramel curly ends", 911, 924),
  bob: p("braided-bob", "Box braids cut into an angled bob", 537, 804),
  knotlessWaves: p("knotless-burgundy-waves", "Small burgundy knotless braids with wavy ends", 692, 950),
  mensBack: p("mens-cornrows-back", "Men's straight-back cornrows", 530, 829),
  mensFreestyle2: p("mens-freestyle-braids-2", "Men's braids with triangle parts", 675, 898),
  springTwists: p("spring-twists", "Shoulder-length spring twists with a side part", 1206, 1202, "50% 30%"),
  swirlStitch: p("swirl-stitch-cornrows", "Freestyle stitch cornrows with swirled parts", 1206, 1058),
  mensZigzag: p("mens-zigzag-cornrows", "Men's zigzag cornrows", 1206, 1050, "45% 40%"),
  bohoHoney: p("boho-knotless-honey", "Long honey blonde boho knotless braids", 1206, 1457, "50% 25%"),
  spaceBuns: p("stitch-braids-space-buns", "Stitch braids swept into curly space buns", 1206, 1070),
} satisfies Record<string, Photo>;

export const SITE = {
  name: "Eve African Hair Braiding",
  shortName: "Eve",
  phone: "+17022022687",
  phoneDisplay: "(702) 202-2687",
  phone2: "+17027826746",
  phone2Display: "(702) 782-6746",
  area: "Las Vegas, NV",
  instagram: "eve_vegas_braids",
  instagramUrl: "https://instagram.com/eve_vegas_braids",
  url: "https://eveafricanbraiding.com",
} as const;

export const TEL = `tel:${SITE.phone}`;
export const TEL2 = `tel:${SITE.phone2}`;
export const SMS = `sms:${SITE.phone}`;
export const SMS2 = `sms:${SITE.phone2}`;

export const HERO = {
  kicker: "Eve African Hair Braiding · Las Vegas",
  title: ["Every part,", "placed by hand."],
  body: "Knotless, box, boho and stitch braids, twists and cornrows, for women, men and kids. By appointment only. Call or text Eve to book.",
};

export const INTRO = {
  text: "When you call or text, you reach Eve. Tell her the style, the length and the size you want, send a picture if you have one, and she will quote you straight and give you a time.",
  sign: "See you in the chair! Eve",
};

export type Service = { name: string; note: string; photo: Photo };

export const SERVICES: Service[] = [
  { name: "Knotless braids", note: "Small to jumbo, any length", photo: PHOTOS.knotlessLong },
  { name: "Box braids", note: "The classic, including bobs", photo: PHOTOS.box },
  { name: "Boho braids", note: "Knotless with curls left loose", photo: PHOTOS.bohoHoney },
  { name: "Stitch braids & cornrows", note: "Straight back or freestyle", photo: PHOTOS.kidsStitch },
  { name: "Kinky twists", note: "Spring, kinky and rope twists", photo: PHOTOS.springTwists },
  { name: "Feed-ins & updos", note: "Ponytails, buns, color blends", photo: PHOTOS.spaceBuns },
  { name: "Men's braids", note: "Cornrows, stitch and freestyle", photo: PHOTOS.mensZigzag },
  { name: "Kids' braids", note: "With or without beads", photo: PHOTOS.kidsBeads },
];

export const SERVICES_NOTE =
  "Every style is priced by size, length and hair. Call for a quote.";

export const GALLERY: Photo[] = [
  PHOTOS.swirlStitch,
  PHOTOS.lavender,
  PHOTOS.twistMohawk,
  PHOTOS.bob,
  PHOTOS.feedIn,
  PHOTOS.ropeTwists,
  PHOTOS.mensFreestyle,
  PHOTOS.knotlessWaves,
  PHOTOS.kinky,
  PHOTOS.stitchCurls,
  PHOTOS.mohawkCurls,
  PHOTOS.mensStitch,
];

export const VISIT = {
  photo: PHOTOS.silver,
  rows: [
    { label: "Appointments", value: "By appointment only" },
    { label: "Booking", value: "Call or text Eve directly" },
    { label: "Location", value: "Las Vegas, NV" },
    { label: "Bring", value: "A photo of the style you want" }, // VERIFY with Eve
  ],
};

export const NAV = [
  { href: "#menu", label: "Styles" },
  { href: "#work", label: "Work" },
  { href: "#book", label: "Book" },
];
