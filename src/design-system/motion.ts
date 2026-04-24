/**
 * Shared motion animation configurations for the design system.
 * These match the patterns defined in the design system registry.
 */

/**
 * Materialize animation variants
 * Makes objects appear to materialize into existence with scale, opacity, and blur.
 */
export const materializeVariants = {
  hidden: {
    opacity: 0,
    scale: 0,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
  },
}

/**
 * Materialize transition configuration
 * Spring physics for organic, natural feel
 * Filter uses tween to prevent blur overshoot to negative values
 */
export const materializeTransition = {
  type: "spring" as const,
  damping: 25,
  stiffness: 300,
  filter: { type: "tween" as const, duration: 0.15, ease: "easeOut" as const },
}

/**
 * Marquee Scroll animation constants
 * For horizontal scrolling of overflowing text
 */
export const marqueeScrollConfig = {
  /** Duration per character in milliseconds */
  charDuration: 250,
  /** Spacing after text in em units */
  spacing: 5,
  /** Animation delay before starting in seconds */
  delay: 0.2,
  /** Ramp-up duration in seconds */
  rampUpDuration: 2,
  /** Return transition duration in milliseconds when unhovered */
  returnDuration: 800,
}
