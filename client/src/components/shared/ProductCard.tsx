import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  title: string;
  description?: string;
  image: string;
  imageAlt?: string;
  highlighted?: boolean;
}

export function ProductCard({ title, description, image, imageAlt, highlighted = false }: Props) {
  return (
    <Card className="group border-0 bg-transparent shadow-none">
      <CardContent className="flex flex-col items-center p-0 text-center">
        <div className="flex h-[220px] w-full items-center justify-center overflow-hidden rounded-2xl sm:h-[260px]">
          <motion.img
            src={image}
            alt={imageAlt ?? title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
            whileHover={{ scale: 1.07 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            data-testid={`img-product-${title.replace(/\s+/g, "-").toLowerCase()}`}
          />
        </div>
        <h3
          className={`mt-4 text-center [font-family:'EB_Garamond',Helvetica] ${
            highlighted ? "text-2xl font-semibold text-[#516228]" : "text-xl font-medium text-neutral-950"
          } leading-8`}
        >
          {title}
        </h3>
        {description && (
          <p className="mt-2 max-w-[272px] text-center [font-family:'Inter',Helvetica] text-sm font-normal leading-5 text-[#4a5565]">
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
