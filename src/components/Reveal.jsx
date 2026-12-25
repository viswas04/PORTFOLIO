import { motion, useReducedMotion } from 'framer-motion';

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function Reveal({
  children,
  delay = 0,
  duration = 0.6,
  y = 14,
  className = '',
  as = 'div',
}) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as] || motion.div;

  return (
    <Tag
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -40px 0px' }}
      transition={{
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: EASE_OUT_EXPO,
      }}
    >
      {children}
    </Tag>
  );
}
