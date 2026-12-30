import { motion, type HTMLMotionProps } from 'framer-motion';
import { type ReactNode } from 'react';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  strong?: boolean;
  hover?: boolean;
  className?: string;
}

export function GlassCard({ children, strong, hover, className = '', ...rest }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hover ? { y: -6, scale: 1.015 } : undefined}
      className={`${strong ? 'glass-strong' : 'glass'} rounded-3xl ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
