export type CollectionId =
  | "serums-treatments"
  | "moisturizers-cleansers"
  | "makeup";

export type FilterId = "all" | "skincare" | CollectionId;

export type ConcernId =
  | "hydration"
  | "uneven-tone"
  | "texture"
  | "daily-skincare";

export type RitualStep = "cleanse" | "treat" | "hydrate" | "protect";

export interface Variant {
  id: string;
  label: string;
  /** Hex swatch for shade variants. */
  swatch?: string;
  /** Price difference in cents relative to the base price. */
  priceDelta?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  collection: CollectionId;
  /** Price in cents (USD). */
  price: number;
  description: string;
  highlights: string[];
  howToUse: string;
  image: string;
  altImage: string;
  imageAlt: string;
  variantLabel: string;
  variants: Variant[];
  concerns: ConcernId[];
  ritual?: RitualStep;
  bestseller: boolean;
  /** Demo rating. Every rating on this site is sample data. */
  rating: { value: number; count: number };
}

export const isSkincare = (p: Product) => p.collection !== "makeup";

export const products: Product[] = [
  {
    id: "p-vitc",
    slug: "radiance-vitamin-c-serum",
    name: "Radiance Vitamin C Serum",
    tagline: "A lightweight daily brightening serum",
    collection: "serums-treatments",
    price: 6800,
    description:
      "A lightweight serum in a glass dropper bottle, designed for the treat step of a morning ritual. This is a fictional demonstration product; the copy below is sample content.",
    highlights: [
      "Sample formula notes: vitamin C derivative, glycerin, botanical extracts",
      "Fragrance-free (demo specification)",
      "Amber glass bottle with graduated dropper",
    ],
    howToUse:
      "Apply two to three drops to clean, dry skin in the morning. Follow with moisturizer and sunscreen.",
    image: "/images/serum-hand.jpg",
    altImage: "/images/textures-beige.jpg",
    imageAlt: "A hand holding an amber glass dropper bottle of serum",
    variantLabel: "Size",
    variants: [
      { id: "30", label: "30 ml" },
      { id: "50", label: "50 ml", priceDelta: 2400 },
    ],
    concerns: ["uneven-tone", "daily-skincare"],
    ritual: "treat",
    bestseller: true,
    rating: { value: 4.8, count: 214 },
  },
  {
    id: "p-cream",
    slug: "velvet-hydration-cream",
    name: "Velvet Hydration Cream",
    tagline: "A rich, comforting everyday moisturizer",
    collection: "moisturizers-cleansers",
    price: 5800,
    description:
      "A cushiony moisturizer in a wide glass jar for the hydrate step of your ritual. This is a fictional demonstration product; the copy below is sample content.",
    highlights: [
      "Sample formula notes: glycerin, squalane, ceramide-type lipids",
      "Suitable for morning and evening (demo specification)",
      "Recyclable glass jar",
    ],
    howToUse:
      "Warm a small amount between your fingertips and press into skin morning and night after serum.",
    image: "/images/cream-jar.jpg",
    altImage: "/images/cream-smear.jpg",
    imageAlt: "A hand holding an open jar of white moisturizing cream",
    variantLabel: "Size",
    variants: [
      { id: "50", label: "50 ml" },
      { id: "100", label: "100 ml", priceDelta: 2600 },
    ],
    concerns: ["hydration", "daily-skincare"],
    ritual: "hydrate",
    bestseller: true,
    rating: { value: 4.9, count: 342 },
  },
  {
    id: "p-cleanser",
    slug: "daily-glow-cleanser",
    name: "Daily Glow Cleanser",
    tagline: "A gentle gel-to-foam cleanser",
    collection: "moisturizers-cleansers",
    price: 3600,
    description:
      "A soft-touch cleanser in a squeeze tube for the first step of your ritual. This is a fictional demonstration product; the copy below is sample content.",
    highlights: [
      "Sample formula notes: mild surfactants, aloe, glycerin",
      "Soap-free (demo specification)",
      "Squeeze tube with flip cap",
    ],
    howToUse:
      "Massage onto damp skin morning and evening, then rinse with lukewarm water.",
    image: "/images/cleanser-tube.jpg",
    altImage: "/images/skincare-set-pink.jpg",
    imageAlt: "A white cosmetic tube and box on a soft pink surface",
    variantLabel: "Size",
    variants: [
      { id: "100", label: "100 ml" },
      { id: "200", label: "200 ml", priceDelta: 1400 },
    ],
    concerns: ["texture", "daily-skincare"],
    ritual: "cleanse",
    bestseller: true,
    rating: { value: 4.7, count: 187 },
  },
  {
    id: "p-oil",
    slug: "midnight-repair-oil",
    name: "Midnight Repair Oil",
    tagline: "A silky facial oil for the evening",
    collection: "serums-treatments",
    price: 7400,
    description:
      "A nourishing facial oil in a dark glass bottle, made for the final step of an evening ritual. This is a fictional demonstration product; the copy below is sample content.",
    highlights: [
      "Sample formula notes: plant-derived oils, vitamin E",
      "Fast-absorbing finish (demo specification)",
      "UV-protective dark glass",
    ],
    howToUse:
      "Warm two drops between your palms and press over skin as the last step of your evening routine.",
    image: "/images/oil-dropper-hand.jpg",
    altImage: "/images/oil-dropper-dark.jpg",
    imageAlt: "A glass dropper releasing golden facial oil onto a hand",
    variantLabel: "Size",
    variants: [{ id: "30", label: "30 ml" }],
    concerns: ["hydration", "texture"],
    ritual: "protect",
    bestseller: true,
    rating: { value: 4.8, count: 129 },
  },
  {
    id: "p-foundation",
    slug: "soft-veil-foundation",
    name: "Soft Veil Powder Foundation",
    tagline: "A weightless, skin-like powder finish",
    collection: "makeup",
    price: 4800,
    description:
      "A finely milled powder foundation with a soft-focus, natural finish. This is a fictional demonstration product; the copy below is sample content.",
    highlights: [
      "Build from sheer to medium coverage (demo specification)",
      "Three demonstration shades",
      "Refillable compact",
    ],
    howToUse:
      "Sweep on with a soft brush over moisturized skin, building coverage where desired.",
    image: "/images/powders-brushes.jpg",
    altImage: "/images/portrait-orange.jpg",
    imageAlt: "Open pots of beige face powder beside makeup brushes",
    variantLabel: "Shade",
    variants: [
      { id: "ivory", label: "Ivory", swatch: "#F1DCC4" },
      { id: "sand", label: "Sand", swatch: "#E3C4A0" },
      { id: "honey", label: "Honey", swatch: "#C99B6D" },
    ],
    concerns: ["uneven-tone"],
    bestseller: true,
    rating: { value: 4.6, count: 98 },
  },
  {
    id: "p-lipstick",
    slug: "rose-silk-lipstick",
    name: "Rose Silk Lipstick",
    tagline: "A satin lipstick in wearable rose tones",
    collection: "makeup",
    price: 3400,
    description:
      "A comfortable satin-finish lipstick in a weighted metal case. This is a fictional demonstration product; the copy below is sample content.",
    highlights: [
      "Satin finish with medium buildable colour (demo specification)",
      "Three demonstration shades",
      "Weighted metal bullet case",
    ],
    howToUse:
      "Apply directly from the bullet or with a lip brush, starting at the centre of the lips.",
    image: "/images/lipstick-pink.jpg",
    altImage: "/images/lipsticks-row.jpg",
    imageAlt: "A pink lipstick on a soft pink background",
    variantLabel: "Shade",
    variants: [
      { id: "rose", label: "Rosewood", swatch: "#B5656B" },
      { id: "petal", label: "Petal", swatch: "#D98C93" },
      { id: "fuchsia", label: "Orchid", swatch: "#B23A7C" },
    ],
    concerns: [],
    bestseller: true,
    rating: { value: 4.8, count: 276 },
  },
  {
    id: "p-nude",
    slug: "petal-nude-lipstick",
    name: "Petal Nude Lipstick",
    tagline: "An everyday neutral in a creamy formula",
    collection: "makeup",
    price: 3400,
    description:
      "A creamy neutral lipstick for effortless everyday colour. This is a fictional demonstration product; the copy below is sample content.",
    highlights: [
      "Creamy, comfortable wear (demo specification)",
      "Two demonstration shades",
      "Weighted metal bullet case",
    ],
    howToUse:
      "Glide on from the bullet and blot with a tissue for a softer, stained look.",
    image: "/images/lipstick-nude-apply.jpg",
    altImage: "/images/lips-closeup.jpg",
    imageAlt: "A hand applying a nude pink lipstick",
    variantLabel: "Shade",
    variants: [
      { id: "nude", label: "Nude Rose", swatch: "#C8928A" },
      { id: "mauve", label: "Soft Mauve", swatch: "#A8736F" },
    ],
    concerns: [],
    bestseller: false,
    rating: { value: 4.7, count: 64 },
  },
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getProductById = (id: string) =>
  products.find((p) => p.id === id);

export const bestsellers = () => products.filter((p) => p.bestseller);

export const productsForRitual = (step: RitualStep) =>
  products.find((p) => p.ritual === step);

export function matchesFilter(p: Product, filter: FilterId): boolean {
  if (filter === "all") return true;
  if (filter === "skincare") return isSkincare(p);
  return p.collection === filter;
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) =>
    [p.name, p.tagline, p.collection.replace(/-/g, " "), p.description]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
}

export function variantPrice(p: Product, variantId?: string): number {
  const v = p.variants.find((x) => x.id === variantId);
  return p.price + (v?.priceDelta ?? 0);
}

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);

export const filterLabels: Record<FilterId, string> = {
  all: "All",
  skincare: "Skincare",
  "serums-treatments": "Serums & Treatments",
  "moisturizers-cleansers": "Moisturizers & Cleansers",
  makeup: "Makeup",
};

export const concernLabels: Record<ConcernId, string> = {
  hydration: "Hydration",
  "uneven-tone": "Uneven Skin Tone",
  texture: "Skin Texture",
  "daily-skincare": "Daily Skincare",
};

export const isFilterId = (v: string | undefined): v is FilterId =>
  !!v && v in filterLabels;

export const isConcernId = (v: string | undefined): v is ConcernId =>
  !!v && v in concernLabels;
