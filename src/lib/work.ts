const imageMods = import.meta.glob<string>("../assets/work/*.jpg", {
  eager: true,
  import: "default",
});
const assetJsonMods = import.meta.glob<{ url: string }>("../assets/work/*.asset.json", {
  eager: true,
  import: "default",
});

const logoMods = import.meta.glob<string>("../assets/logos/*.{png,svg,jpg}", {
  eager: true,
  import: "default",
});

export interface LogoItem {
  id: string;
  name: string;
  category: string;
  bg: string;
  file: string;
  dark?: boolean;
}

export const logos: LogoItem[] = [
  {
    id: "logo-hug",
    name: "HUG",
    category: "Mascot & Character",
    bg: "#FFFFFF",
    file: "logo_hug.svg",
  },
  {
    id: "logo-crescent",
    name: "Crescent",
    category: "Food & Heritage",
    bg: "#FFFFFF",
    file: "logo_crescent.png",
  },
  {
    id: "logo-desk-to-road",
    name: "DESK TO ROAD",
    category: "Adventure & Travel",
    bg: "#FFFFFF",
    file: "logo_desk_to_road.svg",
  },
  {
    id: "logo-agrashala",
    name: "Agrashala Thairisaad",
    category: "Hospitality & Cuisine",
    bg: "#FFFFFF",
    file: "logo_agrashala.svg",
  },
  {
    id: "logo-nature-drops",
    name: "nature drops",
    category: "Pure Honey & Organic",
    bg: "#FFFFFF",
    file: "logo_nature_drops.png",
  },
  {
    id: "logo-nutrova",
    name: "Nutrova",
    category: "Wellness & Nutrition",
    bg: "#FFFFFF",
    file: "logo_nutrova.png",
  },
  {
    id: "logo-zleven",
    name: "24 ZLEVEN MEDIA",
    category: "Digital Media",
    bg: "#FFFFFF",
    file: "logo_zleven.svg",
  },
  {
    id: "logo-dhruv-krishna",
    name: "Dhruv Krishna",
    category: "Fashion & Lifestyle",
    bg: "#FFFFFF",
    file: "logo_dhruv_krishna.svg",
  },
  {
    id: "logo-billerica",
    name: "Billerica Age at Home",
    category: "Living & Community",
    bg: "#FFFFFF",
    file: "logo_billerica.svg",
  },
  {
    id: "logo-mocha",
    name: "MOCHA",
    category: "Artisan Coffee",
    bg: "#FFFFFF",
    file: "logo_mocha.png",
  },
  {
    id: "logo-guild-gable",
    name: "Guild & Gable",
    category: "Architecture & Interior",
    bg: "#FFFFFF",
    file: "logo_guild_gable.svg",
  },
  {
    id: "logo-golf-lab",
    name: "Golf Lab High Performance",
    category: "Athletics & Sports",
    bg: "#FFFFFF",
    file: "logo_golf_lab.svg",
  },
];

export const getLogoById = (id: string): LogoItem | undefined => logos.find((l) => l.id === id);

export const img = (id: string): string => {
  const logo = getLogoById(id);
  if (logo) {
    return logoMods[`../assets/logos/${logo.file}`] || `/logos/${logo.file}`;
  }
  return (
    imageMods[`../assets/work/w${id}.jpg`] ||
    assetJsonMods[`../assets/work/w${id}.jpg.asset.json`]?.url ||
    `/work-images/w${id}.jpg`
  );
};

export const brandingLayout: Record<string, { spanClass: string; boxClass: string }> = {
  // Row 1: Full-width Nature Drops beekeeper hero banner
  "050": {
    spanClass: "sm:col-span-6 md:col-span-12",
    boxClass: "aspect-[1301/696]",
  },
  // Row 2: Wide honey dipper (left 2/3) + tall honey jar with bees (right 1/3)
  "051": {
    spanClass: "sm:col-span-4 md:col-span-8",
    boxClass: "aspect-[3/2] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[420px] xl:h-[510px]",
  },
  "052": {
    spanClass: "sm:col-span-2 md:col-span-4",
    boxClass: "aspect-[2/3] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[420px] xl:h-[510px]",
  },
  // Row 3: Full-width Nature Drops identity, typography & color palette board
  "053": {
    spanClass: "sm:col-span-6 md:col-span-12",
    boxClass: "aspect-[2.6/1]",
  },
  // Row 4: Three portrait Nature Drops campaign posters
  "054": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[3/4]" },
  "055": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[3/4]" },
  "057": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[3/4]" },
  // Row 5: Two wide Nature Drops mockups (tote bag + business cards)
  "056": { spanClass: "sm:col-span-3 md:col-span-6", boxClass: "aspect-[3/2]" },
  "058": { spanClass: "sm:col-span-3 md:col-span-6", boxClass: "aspect-[3/2]" },
  // Row 6: Full-width MOCHA warm sand hero banner
  "059": {
    spanClass: "sm:col-span-6 md:col-span-12",
    boxClass: "aspect-[3/1]",
  },
  // Row 7: MOCHA terracotta swatch, sage swatch & 3-bar palette
  "065": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-square" },
  "066": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-square" },
  "067": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-square" },
  // Row 8: Wide MOCHA typography specimen (left 2/3) + espresso cup mockup (right 1/3)
  "064": {
    spanClass: "sm:col-span-4 md:col-span-8",
    boxClass: "aspect-[16/10] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[420px] xl:h-[510px]",
  },
  "062": {
    spanClass: "sm:col-span-2 md:col-span-4",
    boxClass: "aspect-[3/4] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[420px] xl:h-[510px]",
  },
  // Row 9: Three portrait MOCHA mockups (wall sign, pastry box, round blade sign)
  "063": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[5/7]" },
  "060": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[5/7]" },
  "061": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[5/7]" },
  // Row 10: Full-width Bystander hero banner
  "068": {
    spanClass: "sm:col-span-6 md:col-span-12",
    boxClass: "aspect-[3/1]",
  },
  // Row 11: Bystander navy variant, emerald variant & 2-bar palette
  "069": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-square" },
  "070": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-square" },
  "071": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-square" },
  // Row 12: Bystander Poppins typography (left) + business cards mockup (right)
  "072": { spanClass: "sm:col-span-3 md:col-span-6", boxClass: "aspect-[3/2]" },
  "073": { spanClass: "sm:col-span-3 md:col-span-6", boxClass: "aspect-[3/2]" },
  // Rows 13 & 14: Six Bystander brand & hiring posters
  "074": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[4/5]" },
  "085": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[4/5]" },
  "087": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[4/5]" },
  "088": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[4/5]" },
  "089": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[4/5]" },
  "091": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[4/5]" },
};

export const packagingLayout: Record<string, { spanClass: string; boxClass: string }> = {
  // Rows 1 & 2: Two 3-column rows of product pouches, jars & boxes
  "130": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[14/15]" },
  "131": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[14/15]" },
  "135": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[14/15]" },
  "140": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[14/15]" },
  "150": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[14/15]" },
  "136": { spanClass: "sm:col-span-2 md:col-span-4", boxClass: "aspect-[14/15]" },
  // Row 3: Full-width Nutrova 4-pouch lineup hero banner
  "144": { spanClass: "sm:col-span-6 md:col-span-12", boxClass: "aspect-[3/2]" },
};

export const printLayout: Record<string, { spanClass: string; boxClass: string }> = {
  // Row 1: Vertical boAt billboard (5/12) + wide VOGUE magazine spread (7/12)
  "114": {
    spanClass: "sm:col-span-2 md:col-span-5",
    boxClass: "aspect-[5/6] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[420px] xl:h-[510px]",
  },
  "118": {
    spanClass: "sm:col-span-4 md:col-span-7",
    boxClass: "aspect-[3/2] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[420px] xl:h-[510px]",
  },
  // Row 2: Wide Interniator business card (7/12) + handbag billboard (5/12)
  "122": {
    spanClass: "sm:col-span-4 md:col-span-7",
    boxClass: "aspect-[3/2] sm:aspect-auto sm:h-[230px] md:h-[270px] lg:h-[360px] xl:h-[440px]",
  },
  "126": {
    spanClass: "sm:col-span-2 md:col-span-5",
    boxClass: "aspect-[6/5] sm:aspect-auto sm:h-[230px] md:h-[270px] lg:h-[360px] xl:h-[440px]",
  },
  // Row 3: Two equal business card mockups (Nature Drops & Redmoon)
  "145": { spanClass: "sm:col-span-3 md:col-span-6", boxClass: "aspect-[3/2]" },
  "146": { spanClass: "sm:col-span-3 md:col-span-6", boxClass: "aspect-[3/2]" },
};

export const workEditorialLayout: Record<string, { spanClass: string; boxClass: string }> = {
  ...brandingLayout,
  ...packagingLayout,
  ...printLayout,
};

export const categories = [
  {
    key: "logo",
    no: "01",
    title: "Logo Design",
    subtitle: "Logo Folio",
    ids: logos.map((l) => l.id),
  },
  {
    key: "branding",
    no: "02",
    title: "Branding",
    ids: [
      "050",
      "051",
      "052",
      "053",
      "054",
      "055",
      "057",
      "056",
      "058",
      "059",
      "065",
      "066",
      "067",
      "064",
      "062",
      "063",
      "060",
      "061",
      "068",
      "069",
      "070",
      "071",
      "072",
      "073",
      "074",
      "085",
      "087",
      "088",
      "089",
      "091",
    ],
  },
  {
    key: "social",
    no: "03",
    title: "Social Media",
    ids: [
      "075",
      "090",
      "078",
      "086",
      "101",
      "079",
      "080",
      "096",
      "081",
      "092",
      "093",
      "097",
      "094",
      "095",
      "098",
      "099",
    ],
  },
  {
    key: "packaging",
    no: "04",
    title: "Packaging",
    ids: ["130", "131", "135", "140", "150", "136", "144"],
  },
  {
    key: "print",
    no: "05",
    title: "Print Media",
    ids: ["114", "118", "122", "126", "145", "146"],
  },
] as const;
