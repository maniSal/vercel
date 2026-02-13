/**
 * GYMIX Color Palette Configuration - Modern Green Theme
 * All colors centralized for consistent theming
 */

export const colors = {
  // Primary Colors
  primary: '#3DE884',           // SHAMROCK - vibrant green
  primaryDark: '#2DB870',       // Darker green for hover states
  primaryLight: '#5FED9E',      // Lighter green for backgrounds
  
  // Dark Colors
  secondary: '#0E1A17',         // AZTEC BLACK - main dark background
  secondaryLight: '#313C3A',    // OUTER SPACE - secondary dark
  
  // Accent Colors
  accent: '#C0CCC9',            // LUNA LIGHT - light accent
  accentDark: '#A182AF',        // EDWARD - neutral gray
  
  // Background
  background: '#F5FFF0',        // MINT CREAM - clean white
  
  // Text Colors
  text: {
    primary: '#0E1A17',         // AZTEC BLACK - headings
    secondary: '#313C3A',       // OUTER SPACE - body text
    light: '#A182AF',           // EDWARD - subtle text
    onDark: '#F5FFF0',          // MINT CREAM - text on dark
  },
  
  // Border, Hover, Active
  border: '#C0CCC9',            // LUNA LIGHT - borders
  hover: '#2DB870',             // Primary hover state
  active: '#1F8A5A',            // Primary active state
  
  // Legacy compatibility
  white: '#F5FFF0',
  black: '#0E1A17',
  
  // Gradients
  gradients: {
    heroOverlay: 'linear-gradient(135deg, rgba(14, 26, 23, 0.7), rgba(14, 26, 23, 0.5))',
    ctaSection: 'linear-gradient(to right, #313C3A, #0E1A17)',
    cardGradient: 'linear-gradient(to bottom right, #F5FFF0, #C0CCC9)',
  },
} as const;

export type ColorKey = keyof typeof colors;
