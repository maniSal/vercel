/**
 * GYMIX Typography Configuration - Modern Green Theme
 * Font families: Poppins (headings), Inter (body), Outfit (buttons)
 */

export const fonts = {
  family: {
    heading: '"Poppins", sans-serif',
    body: '"Inter", sans-serif',
    accent: '"Outfit", sans-serif',
    fallback: 'sans-serif',
  },
  
  // Font sizes - Updated for new hierarchy
  sizes: {
    h1: 'text-5xl md:text-6xl',    // Headlines: 48-56px
    h2: 'text-4xl md:text-5xl',    // Section titles: 36-40px
    h3: 'text-2xl md:text-3xl',    // Card titles: 24-28px
    h4: 'text-lg md:text-xl',      // Small headings: 18-20px
    body: 'text-base',             // Body text: 16px
    bodyLarge: 'text-lg',          // Large body: 18px
    bodySmall: 'text-sm',          // Small body: 14px
    small: 'text-xs',              // Tiny text: 12px
  },
  
  // Font weights
  weights: {
    light: 'font-light',           // 300
    normal: 'font-normal',         // 400
    medium: 'font-medium',         // 500
    semibold: 'font-semibold',     // 600
    bold: 'font-bold',             // 700
    extrabold: 'font-extrabold',   // 800
  },
  
  // Line heights
  lineHeights: {
    tight: 'leading-tight',        // 1.25
    snug: 'leading-snug',          // 1.375
    normal: 'leading-normal',      // 1.5
    relaxed: 'leading-relaxed',    // 1.625
    loose: 'leading-loose',        // 2
  },
  
  // Preset combinations
  presets: {
    h1: 'text-5xl md:text-6xl font-bold leading-tight',
    h2: 'text-4xl md:text-5xl font-bold leading-tight',
    h3: 'text-2xl md:text-3xl font-semibold leading-snug',
    h4: 'text-lg md:text-xl font-semibold leading-normal',
    bodyDefault: 'text-base font-normal leading-relaxed',
    bodyLarge: 'text-lg font-normal leading-relaxed',
    bodySmall: 'text-sm font-normal leading-relaxed',
    button: 'font-semibold text-base leading-normal',
    buttonLarge: 'font-bold text-lg leading-normal',
  },
} as const;
