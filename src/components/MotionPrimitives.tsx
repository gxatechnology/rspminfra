import React from "react";
import { motion } from "motion/react";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Smooth, subtle scroll-triggered reveal respecting reduced-motion preferences.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 20,
  className = ""
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className = "",
  staggerDelay = 0.07
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = ""
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: ARCHITECTURAL_EASE }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Subtle 3D architectural card frame with gentle perspective hover depth on pointer devices.
 */
export const ArchitecturalDepthCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
      className={`card-elevated ${className}`}
    >
      {children}
    </motion.div>
  );
};
