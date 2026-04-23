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

export const packagingOptions = [
  { title: "Glass & Plastic Jars", description: "450g and up — retail-ready", icon: "/figmaAssets/container.svg" },
  { title: "Plastic Containers", description: "Food service: 5kg & 10kg", icon: "/figmaAssets/container-4.svg" },
  { title: "Plastic Barrels", description: "Bulk export: up to 160kg", icon: "/figmaAssets/container-2.svg" },
  { title: "Cans", description: "Suitable for black & green olives", icon: "/figmaAssets/container-1.svg" },
];
