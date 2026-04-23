import { ReactNode } from "react";
import { motion } from "framer-motion";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  bgImage?: string;
  children?: ReactNode;
  titleColor?: string;
  minHeight?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  bgImage = "/figmaAssets/productshero.png",
  children,
  titleColor = "text-[#627631]",
  minHeight = "min-h-[420px]",
}: Props) {
  return (
    <section
      className={`relative w-full overflow-hidden ${minHeight} px-6 pb-20 pt-20 md:px-10 lg:px-20 xl:px-56 xl:pt-24 xl:pb-[180px]`}
      style={{
        backgroundImage: `linear-gradient(180deg,rgba(250,247,240,0.0) 0%,rgba(148,146,142,0.2) 100%), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="mx-auto flex w-full max-w-[992px] flex-col items-center text-center">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 0.5 }}
            className="[font-family:'Inter',Helvetica] text-base font-semibold tracking-[1.6px] text-[#55672a]"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-4 [font-family:'EB_Garamond',Helvetica] text-[42px] font-medium leading-tight sm:text-6xl xl:text-7xl xl:leading-[90px] ${titleColor}`}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-[768px] [font-family:'Inter',Helvetica] text-base font-medium leading-7 text-[#39443c] sm:text-lg md:text-xl md:leading-[32.5px]"
          >
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
