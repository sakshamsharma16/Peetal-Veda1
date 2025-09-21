/**
 * Framer Motion wrapper components for Peetal Veda animations
 * Premium micro-interactions with expo easing
 */
import { motion } from "framer-motion";
import { HTMLMotionProps } from "framer-motion";

// Entrance animations
export const FadeIn = ({ children, delay = 0, ...props }: HTMLMotionProps<"div"> & { delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ 
      duration: 0.6, 
      delay,
      ease: [0.25, 0.46, 0.45, 0.94] // expo out
    }}
    {...props}
  >
    {children}
  </motion.div>
);

export const SlideUp = ({ children, delay = 0, ...props }: HTMLMotionProps<"div"> & { delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ 
      duration: 0.8, 
      delay,
      ease: [0.25, 0.46, 0.45, 0.94]
    }}
    {...props}
  >
    {children}
  </motion.div>
);

export const ScaleIn = ({ children, delay = 0, ...props }: HTMLMotionProps<"div"> & { delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ 
      duration: 0.4, 
      delay,
      ease: [0.25, 0.46, 0.45, 0.94]
    }}
    {...props}
  >
    {children}
  </motion.div>
);

// Hover animations
export const HoverScale = ({ children, scale = 1.05, ...props }: HTMLMotionProps<"div"> & { scale?: number }) => (
  <motion.div
    whileHover={{ scale }}
    transition={{ duration: 0.2, ease: "easeOut" }}
    {...props}
  >
    {children}
  </motion.div>
);

export const HoverGlow = ({ children, ...props }: HTMLMotionProps<"div">) => (
  <motion.div
    whileHover={{ 
      boxShadow: "0 0 30px hsl(var(--primary) / 0.4)" 
    }}
    transition={{ duration: 0.3 }}
    {...props}
  >
    {children}
  </motion.div>
);

// Page transitions
export const PageTransition = ({ children, ...props }: HTMLMotionProps<"div">) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
    {...props}
  >
    {children}
  </motion.div>
);

// Stagger children animation
export const StaggerContainer = ({ children, ...props }: HTMLMotionProps<"div">) => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={{
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
        },
      },
    }}
    {...props}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, ...props }: HTMLMotionProps<"div">) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
      },
    }}
    {...props}
  >
    {children}
  </motion.div>
);