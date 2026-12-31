import { motion } from "motion/react";

const MotionDiv = motion.div;

/* Slides its children up once, as they enter the viewport. */
export default function Reveal({ children, className, delay = 0 }) {
  return (
    <MotionDiv
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionDiv>
  );
}
