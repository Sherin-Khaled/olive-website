import type { CarouselItem } from "@/components/shared/Carousel";

export const greenOlives: CarouselItem[] = [
  {
    id: "sliced-green",
    title: "Sliced Green Olives",
    description: "Pre-sliced olives, perfect for salads, pizzas, and ready-to-use food applications.",
    image: "/Home/productsSection/3greenslicedolives.png",
  },
  {
    id: "whole-green",
    title: "Whole Green Olives",
    description: "Natural whole olives, firm in texture and rich in flavor, ideal for traditional use and bulk supply.",
    image: "/Home/productsSection/3greenolives.png",
  },
  {
    id: "pitted-green",
    title: "Pitted Green Olives",
    description: "Seedless olives, convenient for processing and consumption across various food industries.",
    image: "/Home/productsSection/3pittedgreenolives.png",
  },
];

export const blackOlives: CarouselItem[] = [
  {
    id: "sliced-black",
    title: "Sliced Black Olives",
    description: "Convenient sliced olives, ideal for fast food preparation and ready-to-use applications.",
    image: "/Home/productsSection/3slicedolives.png",
  },
  {
    id: "whole-black",
    title: "Whole Black Olives",
    description: "Whole black olives with a rich taste and smooth texture, suitable for various culinary uses.",
    image: "/Home/productsSection/3blackolives.png",
  },
  {
    id: "pitted-black",
    title: "Pitted Black Olives",
    description: "Seedless black olives, easy to use in processing and packaging for different markets.",
    image: "/Home/productsSection/3pittedblackolives.png",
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

export const catalogOliveOil = {
  id: "olive-oil",
  title: "Cold-Pressed Olive Oil",
  note: "Extra virgin olive oil, cold-pressed within 24 hours of harvest.",
  image: "/catalog/healthy-product-olive-oil.png",
};

export const catalogPremium = [
  { id: "cp1", title: "Kalamata Olives", note: "Greek-style • Wine-cured", image: "/catalog/Kalamata_Olives_1777283183448.png" },
  { id: "cp2", title: "Natural Black Olives", note: "Sun-cured • Mediterranean", image: "/catalog/black_olives_at_category_page_1777283183446.png" },
  catalogOliveOil,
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
  { id: "jars", title: "Glass & Plastic Jars", description: "450g and up — retail-ready", icon: "/figmaAssets/container.svg" },
  { id: "containers", title: "Plastic Containers", description: "Food service: 5kg & 10kg", icon: "/figmaAssets/container-4.svg" },
  { id: "barrels", title: "Plastic Barrels", description: "Bulk export: up to 160kg", icon: "/figmaAssets/container-2.svg" },
  { id: "cans", title: "Cans", description: "Suitable for black & green olives", icon: "/figmaAssets/container-1.svg" },
];

export const certifications = [
  {
    id: "halal",
    logo: "/Home/certification-section/halal.png",
  },
  {
    id: "haccp",
    logo: "/Home/certification-section/haccp.png",
  },
  {
    id: "iso22000",
    logo: "/Home/certification-section/iso.png",
  },
  {
    id: "organic",
    logo: "/Home/certification-section/organic.png",
  },
  {
    id: "eu",
    logo: "/Home/certification-section/eu.png",
  },
  {
    id: "fda",
    logo: "/Home/certification-section/fda.png",
  },
];

export const stats = [
  { value: "20+", label: "Years of Experience" },
  { value: "35+", label: "Countries Served" },
  { value: "500+", label: "Tons Per Month" },
  { value: "100%", label: "Quality Guarantee" },
];

export const exportRegions = [
  { id: "europe", region: "Europe", countries: ["germany", "france", "italy", "spain", "netherlands", "uk"] },
  { id: "middleEast", region: "Middle East", countries: ["uae", "saudiArabia", "qatar", "kuwait", "jordan", "lebanon"] },
  { id: "northAmerica", region: "North America", countries: ["unitedStates", "canada", "mexico"] },
  { id: "asia", region: "Asia", countries: ["japan", "southKorea", "singapore", "malaysia"] },
  { id: "africa", region: "Africa", countries: ["nigeria", "kenya", "southAfrica", "morocco"] },
  { id: "oceania", region: "Australia / Oceania", countries: ["australia", "newZealand"] },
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
];

// Product details mapping for ProductDetails page
export type ProductDetail = {
  id: string;
  category: string;
  name: string;
  processingType: string;
  variety: string;
  origin: string;
  color: string;
  presentation: string;
  productCategory: string;
  servingTitle: string;
  servingMethod: string;
  servingDescription: string;
  ingredients: string;
  allergens: string;
  details: string;
  nutrition: {
    energy: string;
    fat: string;
    saturatedFat: string;
    carbohydrates: string;
    sugars: string;
    protein: string;
    salt: string;
  };
  storage: string;
};

const DEFAULT_GREEN = {
  category: "Green Olives",
  processingType: "Pasteurized Product",
  origin: "Egypt",
  color: "Green",
  ingredients:
    "Green olives, water, sea salt, acidity regulators: citric acid and lactic acid, antioxidant: ascorbic acid.",
  allergens: "Does not contain allergens.",
  storage:
    "Store in a cool, dry place away from direct sunlight. Once opened, keep refrigerated and consume within 14 days.",
  nutrition: {
    energy: "707 kJ / 172 kcal",
    fat: "18 g",
    saturatedFat: "3.0 g",
    carbohydrates: "0 g",
    sugars: "0 g",
    protein: "1.0 g",
    salt: "3.0 g",
  },
};

const DEFAULT_BLACK = {
  category: "Black Olives",
  processingType: "Pasteurized Product",
  origin: "Egypt",
  color: "Black",
  ingredients:
    "Black olives, water, sea salt, acidity regulators: citric acid and lactic acid, antioxidant: ascorbic acid.",
  allergens: "Does not contain allergens.",
  storage:
    "Store in a cool, dry place away from direct sunlight. Once opened, keep refrigerated and consume within 14 days.",
  nutrition: {
    energy: "610 kJ / 148 kcal",
    fat: "15 g",
    saturatedFat: "2.5 g",
    carbohydrates: "1 g",
    sugars: "0 g",
    protein: "1.0 g",
    salt: "3.0 g",
  },
};

const DEFAULT_PICKLED = {
  category: "Pickles",
  processingType: "Pickled Product",
  origin: "Egypt",
  color: "Varied",
  ingredients: "Vegetables, water, vinegar, sea salt, acidity regulator: citric acid.",
  allergens: "Does not contain allergens.",
  storage:
    "Store in a cool, dry place away from direct sunlight. Once opened, keep refrigerated and consume within 14 days.",
  nutrition: {
    energy: "75 kJ / 18 kcal",
    fat: "0.2 g",
    saturatedFat: "0 g",
    carbohydrates: "3.0 g",
    sugars: "1.0 g",
    protein: "0.8 g",
    salt: "2.5 g",
  },
};

function detectPresentationFromTitle(title = "") {
  const t = title.toLowerCase();
  if (t.includes("pitted")) return "Pitted";
  if (t.includes("sliced")) return "Sliced";
  if (t.includes("whole")) return "Whole";
  if (t.includes("stuffed")) return "Stuffed";
  return "Standard";
}

function detectVarietyFromTitle(title = "") {
  const t = title.toLowerCase();
  if (t.includes("kalamata")) return "Kalamata";
  if (t.includes("manzanilla") || t.includes("manzanilla")) return "Manzanilla";
  if (t.includes("jalape")) return "Jalapeño";
  if (t.includes("green")) return "Green";
  if (t.includes("black")) return "Black";
  return "Mixed";
}

const allProducts = [
  ...catalogGreen,
  ...catalogBlack,
  ...catalogPremium,
  ...catalogPickled,
  ...greenOlives,
  ...blackOlives,
  ...stuffedOlives,
  ...fullCatalog,
];

export const productDetails: Record<string, ProductDetail> = allProducts.reduce((acc, p) => {
  const title: string = (p as any).title || "Product";
  const id: string = (p as any).id || title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  // Determine category defaults
  let base = DEFAULT_GREEN;
  if (catalogBlack.find((c) => c.id === id) || title.toLowerCase().includes("black")) base = DEFAULT_BLACK;
  if (catalogPickled.find((c) => c.id === id) || title.toLowerCase().includes("pickled") || title.toLowerCase().includes("pickled") || title.toLowerCase().includes("pickle")) base = DEFAULT_PICKLED;

  const presentation = detectPresentationFromTitle(title);
  const variety = detectVarietyFromTitle(title);

  const detailsText =
    presentation === "Pitted"
      ? "Pitted and ready to use."
      : presentation === "Whole"
      ? "Contains pits."
      : presentation === "Stuffed"
      ? "Hand-stuffed variety."
      : "Standard product.";

  acc[id] = {
    id,
    category: base.category,
    name: title,
    processingType: base.processingType,
    variety,
    origin: base.origin,
    color: base.color || (title.toLowerCase().includes("green") ? "Green" : title.toLowerCase().includes("black") ? "Black" : "Varied"),
    presentation,
    productCategory: "1",
    servingTitle: "Serving suggestion",
    servingMethod: "Serve chilled",
    servingDescription: "Ideal for appetizers, salads, pizza, pasta, and Mediterranean dishes.",
    ingredients: base.ingredients,
    allergens: base.allergens,
    details: detailsText,
    nutrition: base.nutrition,
    storage: base.storage,
  };

  return acc;
}, {} as Record<string, ProductDetail>);

productDetails["olive-oil"] = {
  id: "olive-oil",
  category: "Premium Products",
  name: "Cold-Pressed Olive Oil",
  processingType: "Extra Virgin Olive Oil",
  variety: "Olive Oil",
  origin: "Egypt",
  color: "Golden Green",
  presentation: "Bottle",
  productCategory: "Premium",
  servingTitle: "Serving suggestion",
  servingMethod: "Serve chilled",
  servingDescription: "Ideal for salads, Mediterranean dishes, marinades, appetizers, and premium food service.",
  ingredients: "100% extra virgin olive oil.",
  allergens: "Does not contain allergens.",
  details: "Extra virgin olive oil, cold-pressed to preserve its natural flavor, aroma, and freshness.",
  nutrition: {
    energy: "3389 kJ / 824 kcal",
    fat: "91.6 g",
    saturatedFat: "13.8 g",
    carbohydrates: "0 g",
    sugars: "0 g",
    protein: "0 g",
    salt: "0 g",
  },
  storage: "Store in a cool, dry place away from direct sunlight. Close tightly after opening.",
};
