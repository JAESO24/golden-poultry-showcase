import { motion, useReducedMotion } from "framer-motion";
import { media } from "@/lib/siteData";

type BrandMarkProps = {
  className?: string;
};

export default function BrandMark({ className = "brand-mark" }: BrandMarkProps) {
  const reduceMotion = useReducedMotion() === true;

  return (
    <motion.img
      className={className}
      src={media.logo}
      alt=""
      aria-hidden="true"
      decoding="async"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.94, rotate: -4 }}
      animate={reduceMotion ? undefined : { opacity: 1, scale: 1, rotate: 0, y: [0, -1.8, 0] }}
      transition={reduceMotion ? undefined : {
        type: "tween",
        duration: 0.45,
        ease: "easeOut",
        y: { duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
      }}
      whileHover={reduceMotion ? undefined : { scale: 1.05, rotate: 3, transition: { duration: 0.2 } }}
      whileTap={reduceMotion ? undefined : { scale: 0.96, rotate: 0 }}
    />
  );
}
