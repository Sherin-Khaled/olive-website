import type { CarouselItem } from "@/components/shared/Carousel";

export const greenOlives: CarouselItem[] = [
  {
    id: "sliced-green",
    title: "Sliced Green Olives",
    description: "Pre-sliced olives, perfect for salads, pizzas, and ready-to-use food applications.",
    image: "/figmaAssets/black-olives-2.png",
  },
  {
    id: "whole-green",
    title: "Whole Green Olives",
    description: "Natural whole olives, firm in texture and rich in flavor, ideal for traditional use and bulk supply.",
    image: "/figmaAssets/green-olives-1.png",
  },
  {
    id: "pitted-green",
    title: "Pitted Green Olives",
    description: "Seedless olives, convenient for processing and consumption across various food industries.",
    image: "/figmaAssets/black-olives-1.png",
  },
];

export const blackOlives: CarouselItem[] = [
  {
    id: "sliced-black",
    title: "Sliced Black Olives",
    description: "Convenient sliced olives, ideal for fast food preparation and ready-to-use applications.",
    image: "/figmaAssets/black-olives-2-1.png",
  },
  {
    id: "whole-black",
    title: "Whole Black Olives",
    description: "Whole black olives with a rich taste and smooth texture, suitable for various culinary uses.",
    image: "/figmaAssets/green-olives-1-1.png",
  },
  {
    id: "pitted-black",
    title: "Pitted Black Olives",
    description: "Seedless black olives, easy to use in processing and packaging for different markets.",
    image: "/figmaAssets/black-olives-1-1.png",
  },
];

export const stuffedOlives: CarouselItem[] = [
  {
    id: "jalapeno-stuffed",
    title: "Jalapeño Stuffed",
    description: "Spicy and flavorful, hand-stuffed with fresh jalapeño for a bold finish.",
    image: "/figmaAssets/jalepeno-1.png",
  },
  {
    id: "pepper-stuffed",
    title: "Red Pepper Stuffed",
    description: "Sweet pepper-stuffed olives with a warm, mild flavor profile.",
    image: "/figmaAssets/jalepeno-3.png",
  },
  {
    id: "garlic-stuffed",
    title: "Garlic Stuffed",
    description: "Stuffed with whole garlic cloves for an aromatic, savory bite.",
    image: "/figmaAssets/jalepeno-4.png",
  },
];

// Catalog page sections
export const catalogGreen = [
  { id: "cg1", title: "Whole Green Olives", note: "Natural • Firm Texture", image: "/catalog/filled_olive2_1777237446893.png" },
  { id: "cg2", title: "Pitted Green Olives", note: "Seedless • Ready to use", image: "/catalog/empty_olive_1777237446892.png" },
  { id: "cg3", title: "Sliced Green Olives", note: "Pizza & Salad Ready", image: "/catalog/vecteezy_mediterranean-flavor-pitted-green-olives_53208825_1777237466558.png" },
  { id: "cg4", title: "Stuffed Green Olives", note: "Hand-stuffed varieties", image: "/catalog/stuffed_olive3_1777237734455.png" },
];

export const catalogBlack = [
  { id: "cb1", title: "Whole Black Olives", note: "Rich, smooth flavor", image: "/catalog/black_olive_alone_1777283045769.png" },
  { id: "cb2", title: "Pitted Black Olives", note: "Convenient • Seedless", image: "/catalog/pitted_black_olive_1777237446894.png" },
  { id: "cb3", title: "Sliced Black Olives", note: "Pizza & Pasta Ready", image: "/catalog/sliced-black-olive_1777237446896.png" },
  { id: "cb4", title: "Stuffed Black Olives", note: "Hand-stuffed varieties", image: "/catalog/stuffed_Black_olives_png_1777237446896.png" },
];

export const catalogPremium = [
  { id: "cp1", title: "Kalamata Olives", note: "Greek-style • Wine-cured", image: "/catalog/Kalamata_Olives_1777283183448.png" },
  { id: "cp2", title: "Natural Black Olives", note: "Sun-cured • Mediterranean", image: "/catalog/black_olives_at_category_page_1777283183446.png" },
];

export const catalogPickled = [
  { id: "pv1", title: "Pickled Lemon", note: "Traditional Egyptian style", image: "/catalog/pickled_lemon_png_1777283183453.png" },
  { id: "pv2", title: "Pickled Cucumber", note: "Classic crunchy pickles", image: "/catalog/Cucumber_pickle_1777283183447.png" },
  { id: "pv3", title: "Pickled Peppers", note: "Mild & spicy varieties", image: "/catalog/Pickled_Peppers_1777283183454.png" },
  { id: "pv4", title: "Pickled Jalapeños", note: "Hot & flavorful", image: "/catalog/Mexican_pickled_peppers_1777283183449.png" },
  { id: "pv5", title: "Pickled Onions", note: "Sweet-tangy", image: "/catalog/onion_pickled_1777283183452.png" },{ id: "pv6", title: "Mixed Pickled", note: "more than type", image: "/catalog/Mixed_pickled_boliv_1777283183451.png" },
];

// Packaging
export const cansSizes = [
  { label: "3½ CYL", sub: "110 ml / 3.7 fl oz" },
  { label: "12 oz", sub: "350 ml / 11.8 fl oz" },
  { label: "16 oz", sub: "470 ml / 15.9 fl oz" },
  { label: "32 oz", sub: "950 ml / 32.0 fl oz" },
  { label: "1 Gallon", sub: "3.78 L / 1 gal" },
  { label: "2 Gallon", sub: "7.5 L / 2 gal" },
  { label: "5 Gallon", sub: "18.9 L / 5 gal" },
  { label: "Custom Size", sub: "Made to order" },
];

export const jarSizes = [
  { label: "200g", sub: "200 g / 7 oz", image: "/figmaAssets/container.svg" },
  { label: "400g", sub: "400 g / 14 oz", image: "/figmaAssets/container.svg" },
  { label: "850g", sub: "850 g / 30 oz", image: "/figmaAssets/container-2.svg" },
  { label: "3 kg", sub: "3 kg / 6.6 lb", image: "/figmaAssets/container-2.svg" },
];

export const pouchSizes = [
  { label: "200g", sub: "200 g / 7 oz" },
  { label: "500g", sub: "500 g / 17.6 oz" },
  { label: "1 kg", sub: "1 kg / 2.2 lb" },
  { label: "2 kg", sub: "2 kg / 4.4 lb" },
];

export const packagingOptions = [
  { title: "Glass & Plastic Jars", description: "450g and up — retail-ready", icon: "/figmaAssets/container.svg" },
  { title: "Plastic Containers", description: "Food service: 5kg & 10kg", icon: "/figmaAssets/container-4.svg" },
  { title: "Plastic Barrels", description: "Bulk export: up to 160kg", icon: "/figmaAssets/container-2.svg" },
  { title: "Cans", description: "Suitable for black & green olives", icon: "/figmaAssets/container-1.svg" },
];

export const certifications = [
  {
    code: "ISO 22000",
    desc: "Food Safety Management System",
    logo: "/Home/certification-section/iso.png",
  },
  {
    code: "HACCP",
    desc: "Hazard Analysis Critical Control Points",
    logo: "/Home/certification-section/haccp.png",
  },
  {
    code: "Halal Certified",
    desc: "Certified Halal Products",
    logo: "/Home/certification-section/halal.png",
  },
  {
    code: "FDA Approved",
    desc: "US Food & Drug Administration",
    logo: "/Home/certification-section/fda.png",
  },
  {
    code: "EU Standards",
    desc: "European Union Compliant",
    logo: "/Home/certification-section/eu.png",
  },
  {
    code: "Organic Certified",
    desc: "Organic Egyptian Farming",
    logo: "/Home/certification-section/organic.png",
  },
];

export const stats = [
  { value: "20+", label: "Years of Experience" },
  { value: "35+", label: "Countries Served" },
  { value: "500+", label: "Tons Per Month" },
  { value: "100%", label: "Quality Guarantee" },
];

export const exportRegions = [
  { region: "Europe", countries: ["Germany", "France", "Italy", "Spain", "Netherlands", "UK"] },
  { region: "Middle East", countries: ["UAE", "Saudi Arabia", "Qatar", "Kuwait", "Jordan", "Lebanon"] },
  { region: "North America", countries: ["United States", "Canada", "Mexico"] },
  { region: "Asia", countries: ["Japan", "South Korea", "Singapore", "Malaysia"] },
  { region: "Africa", countries: ["Nigeria", "Kenya", "South Africa", "Morocco"] },
  { region: "Australia / Oceania", countries: ["Australia", "New Zealand"] },
];

export const fullCatalog = [
  ...greenOlives,
  ...blackOlives,
  ...stuffedOlives,
  {
    id: "pickled-veg",
    title: "Pickled Vegetables",
    description: "A medley of carrots, turnips, and cucumbers — brine-cured the traditional way.",
    image: "/figmaAssets/pickles-1.png",
  },
  {
    id: "olive-oil",
    title: "Cold-Pressed Olive Oil",
    description: "Extra virgin olive oil pressed within 24 hours of harvest for maximum freshness.",
    image: "/figmaAssets/imagewithfallback.png",
  },
];
