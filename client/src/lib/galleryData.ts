export type GalleryOrientation = "tall" | "square" | "wide";

export type GalleryCategory =
  | "Orchards"
  | "Products"
  | "Production"
  | "Packaging"
  | "Harvest";

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: GalleryCategory;
  orientation: GalleryOrientation;
}

export const galleryCategories = [
  "All",
  "Orchards",
  "Products",
  "Production",
  "Packaging",
  "Harvest",
] as const;

export const galleryItems: GalleryItem[] = [
  {
    id: "olive-sorting-line",
    src: "/gallery/IMG_1228.webp",
    title: "Olive Sorting Line",
    category: "Production",
    orientation: "tall",
  },
  {
    id: "olive-orchard-canopy",
    src: "/gallery/alena-illa-DqbdKOoW0z4-unsplash (1).webp",
    title: "Olive Orchard Canopy",
    category: "Orchards",
    orientation: "tall",
  },
  {
    id: "mixed-olive-selection",
    src: "/gallery/alexander-schimmeck-1UlNCVG7d80-unsplash.webp",
    title: "Mixed Olive Selection",
    category: "Products",
    orientation: "wide",
  },
  {
    id: "sliced-green-olives",
    src: "/gallery/IMG_1274.webp",
    title: "Sliced Green Olives",
    category: "Products",
    orientation: "square",
  },
  {
    id: "golden-olive-grove",
    src: "/gallery/flor-saurina-xWijL2q3xAM-unsplash.webp",
    title: "Golden Olive Grove",
    category: "Orchards",
    orientation: "wide",
  },
  {
    id: "factory-processing-line",
    src: "/gallery/IMG_1243.webp",
    title: "Factory Processing Line",
    category: "Production",
    orientation: "tall",
  },
  {
    id: "stuffed-olive-plate",
    src: "/gallery/mustafa-akin-aZemcS3SIm8-unsplash (1).webp",
    title: "Stuffed Olive Plate",
    category: "Products",
    orientation: "square",
  },
  {
    id: "black-olive-branch",
    src: "/gallery/domie-sharpin-XFi4gDxhfoQ-unsplash.webp",
    title: "Black Olive Branch",
    category: "Orchards",
    orientation: "tall",
  },
  {
    id: "mixed-olive-bowls",
    src: "/gallery/engin-akyurt-_z9F13chk5U-unsplash (1).webp",
    title: "Mixed Olive Bowls",
    category: "Products",
    orientation: "square",
  },
  {
    id: "export-packaging-tanks",
    src: "/gallery/IMG_1259.webp",
    title: "Export Packaging Tanks",
    category: "Packaging",
    orientation: "tall",
  },
  {
    id: "olive-branch-at-sunset",
    src: "/gallery/lucio-patone-Gt4FnWPbjfo-unsplash (1).webp",
    title: "Olive Branch at Sunset",
    category: "Orchards",
    orientation: "wide",
  },
  {
    id: "marinated-green-olives",
    src: "/gallery/michael-collett-E6fs6G3dQ_s-unsplash.webp",
    title: "Marinated Green Olives",
    category: "Products",
    orientation: "wide",
  },
  {
    id: "production-facility",
    src: "/gallery/IMG_1271.webp",
    title: "Production Facility",
    category: "Production",
    orientation: "tall",
  },
  {
    id: "green-olive-branch-detail",
    src: "/gallery/janine-joles--8nbY8W2YEE-unsplash.webp",
    title: "Green Olive Branch Detail",
    category: "Orchards",
    orientation: "tall",
  },
  {
    id: "premium-black-olives",
    src: "/gallery/nick-karvounis-hoY7yzZ6NWY-unsplash.webp",
    title: "Premium Black Olives",
    category: "Products",
    orientation: "wide",
  },
  {
    id: "harvest-crates",
    src: "/gallery/eric-prouzet-QiL38hZVfBM-unsplash (1).webp",
    title: "Harvest Crates",
    category: "Harvest",
    orientation: "tall",
  },
  {
    id: "fresh-green-olives",
    src: "/gallery/alexander-schimmeck-wgORzBD2P8U-unsplash (1).webp",
    title: "Fresh Green Olives",
    category: "Products",
    orientation: "square",
  },
  {
    id: "olive-orchard-path",
    src: "/gallery/jorgen-hendriksen-kMK53hkrYy4-unsplash.webp",
    title: "Olive Orchard Path",
    category: "Orchards",
    orientation: "tall",
  },
  {
    id: "olive-processing-machine",
    src: "/gallery/IMG_1282.webp",
    title: "Olive Processing Machine",
    category: "Production",
    orientation: "tall",
  },
  {
    id: "fresh-red-olives",
    src: "/gallery/mana5280-w57xGIqkhB8-unsplash.webp",
    title: "Fresh Red Olives",
    category: "Products",
    orientation: "wide",
  },
  {
    id: "sunlit-olive-branch",
    src: "/gallery/victoria-todorova-0BE7SCBeUpU-unsplash (1).webp",
    title: "Sunlit Olive Branch",
    category: "Orchards",
    orientation: "tall",
  },
  {
    id: "black-olive-bowl",
    src: "/gallery/simone-impei-u_8uu3yWPrg-unsplash.webp",
    title: "Black Olive Bowl",
    category: "Products",
    orientation: "square",
  },
  {
    id: "production-conveyor",
    src: "/gallery/IMG_1244.webp",
    title: "Production Conveyor",
    category: "Production",
    orientation: "tall",
  },
  {
    id: "fresh-green-olive-bowl",
    src: "/gallery/louis-hansel-R6YgjlQF9s8-unsplash.webp",
    title: "Fresh Green Olive Bowl",
    category: "Products",
    orientation: "square",
  },
  {
    id: "young-olive-branches",
    src: "/gallery/nazar-hrabovyi-lIuxlN0zSjs-unsplash.webp",
    title: "Young Olive Branches",
    category: "Orchards",
    orientation: "wide",
  },
  {
    id: "stuffed-green-olives",
    src: "/gallery/antonio-molin-4C25CSqK2PI-unsplash (1).webp",
    title: "Stuffed Green Olives",
    category: "Products",
    orientation: "square",
  },
  {
    id: "olive-grove-canopy",
    src: "/gallery/milada-vigerova-mDa8FAg782c-unsplash.webp",
    title: "Olive Grove Canopy",
    category: "Orchards",
    orientation: "tall",
  },
  {
    id: "brined-green-olives",
    src: "/gallery/engin-akyurt-n1RMlcDFv7k-unsplash (2).webp",
    title: "Brined Green Olives",
    category: "Products",
    orientation: "wide",
  },
  {
    id: "ripening-olive-branch",
    src: "/gallery/mykhailo-karlov-09PvON7zXyw-unsplash.webp",
    title: "Ripening Olive Branch",
    category: "Orchards",
    orientation: "tall",
  },
  {
    id: "olive-branch-detail",
    src: "/gallery/quentin-martinez-i7CPFsiDKkc-unsplash.webp",
    title: "Olive Branch Detail",
    category: "Orchards",
    orientation: "tall",
  },
  {
    id: "prepared-sliced-olives",
    src: "/gallery/IMG_1293.webp",
    title: "Prepared Sliced Olives",
    category: "Products",
    orientation: "square",
  },
  {
    id: "bulk-green-olives",
    src: "/gallery/mirza-polat-fmF5kKKvgzI-unsplash.webp",
    title: "Bulk Green Olives",
    category: "Products",
    orientation: "wide",
  },
  {
    id: "mediterranean-mixed-olives",
    src: "/gallery/alexander-schimmeck-SusBy2v_D3I-unsplash (1).webp",
    title: "Mediterranean Mixed Olives",
    category: "Products",
    orientation: "wide",
  },
  {
    id: "olive-orchard-view",
    src: "/gallery/alena-illa-DqbdKOoW0z4-unsplash.webp",
    title: "Olive Orchard View",
    category: "Orchards",
    orientation: "tall",
  },
  {
    id: "olive-grove-close-up",
    src: "/gallery/olha-tatdot-fNOnlZux1pQ-unsplash.webp",
    title: "Olive Grove Close-Up",
    category: "Orchards",
    orientation: "tall",
  },
  {
    id: "olive-grove-branches",
    src: "/gallery/nadine-marfurt-DyEdTr9eqPo-unsplash (1).webp",
    title: "Olive Grove Branches",
    category: "Orchards",
    orientation: "wide",
  },
  {
    id: "olive-harvest-branch",
    src: "/gallery/ryan-cuerden-A0-OSDD7T18-unsplash (1).webp",
    title: "Olive Harvest Branch",
    category: "Harvest",
    orientation: "tall",
  },
  {
    id: "sunlit-olive-branch-detail",
    src: "/gallery/victoria-todorova-0BE7SCBeUpU-unsplash.webp",
    title: "Sunlit Olive Branch Detail",
    category: "Orchards",
    orientation: "tall",
  },
  {
    id: "olive-tree-branches",
    src: "/gallery/emre-RuqOeMvPlzQ-unsplash.webp",
    title: "Olive Tree Branches",
    category: "Orchards",
    orientation: "tall",
  },
];
