// ===========================================
// EXPAJO DESIGN SYSTEM
// ===========================================

// Primary Brand Colors
export const brandColors = {
  primary: "#4362FF",
  secondary: "#7530FF",
  accent: "#039855",
} as const;

// Background Colors
export const backgroundColors = {
  bg1: "#F7F7FF",
  bg2: "#FFFFFF",
  bg3: "#F8FAFC",
} as const;

// Semantic Colors
export const colors = {
  primary: brandColors.primary,
  secondary: brandColors.secondary,
  accent: brandColors.accent,
  success: "#039855",
  warning: "#F59E0B",
  error: "#DC2626",
  info: "#3B82F6",
  background: {
    primary: backgroundColors.bg2,
    secondary: backgroundColors.bg1,
    tertiary: backgroundColors.bg3,
  },
  text: {
    primary: "#111827",
    secondary: "#4B5563",
    tertiary: "#6B7280",
    inverse: "#FFFFFF",
  },
} as const;

// Typography System
export const typography = {
  fonts: {
    heading: "Playfair Display, serif",
    body: "Lato, sans-serif",
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  scales: {
    h1: "3rem",      // 48px
    h2: "2.5rem",    // 40px
    h3: "2.25rem",   // 36px
    h4: "2rem",      // 32px
    h5: "1.75rem",   // 28px
    h6: "1.75rem",   // 28px
    body: "1rem",    // 16px
    bodySm: "0.75rem", // 12px
    caption: "0.875rem", // 14px
    captionSm: "0.625rem", // 10px
  },
  lineHeights: {
    tight: 1.1,
    snug: 1.2,
    normal: 1.6,
    relaxed: 1.6,
  },
} as const;

// Spacing System (8px Grid)
export const spacing = {
  xs: "0.25rem",    // 4px
  sm: "0.5rem",     // 8px
  md: "1rem",       // 16px
  lg: "1.5rem",     // 24px
  xl: "2rem",       // 32px
  "2xl": "3rem",    // 48px
  "3xl": "4rem",    // 64px
  "4xl": "6rem",    // 96px
  "5xl": "8rem",    // 128px
} as const;

// Border Radius
export const radius = {
  none: "0px",
  sm: "0.25rem",    // 4px
  default: "0.5rem", // 8px
  md: "0.75rem",    // 12px
  lg: "1rem",       // 16px
  xl: "1.25rem",    // 20px
  "2xl": "1.5rem",  // 24px
  "3xl": "2rem",    // 32px
  pill: "2.5rem",   // 40px
  full: "9999px",
} as const;

// Shadows
export const shadows = {
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  default: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
  luxury: "0 10px 30px rgba(0, 0, 0, 0.08)",
  "luxury-lg": "0 20px 40px rgba(0, 0, 0, 0.12)",
  glow: "0 0 20px rgba(67, 98, 255, 0.3)",
  "glow-secondary": "0 0 20px rgba(117, 48, 255, 0.3)",
} as const;

// Gradients
export const gradients = {
  primary: "linear-gradient(135deg, #4362FF 0%, #7530FF 100%)",
  secondary: "linear-gradient(135deg, #7530FF 0%, #4362FF 100%)",
  accent: "linear-gradient(135deg, #039855 0%, #10B981 100%)",
  hero: "linear-gradient(135deg, #F7F7FF 0%, #E0E7FF 100%)",
  card: "linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)",
} as const;

// Transitions
export const transitions = {
  fast: "150ms ease-in-out",
  normal: "250ms ease-in-out",
  slow: "350ms ease-in-out",
} as const;

// Brand Configuration
export const brand = {
  name: "Expajo",
  colors: brandColors,
  description: "Luxury Travel Platform",
} as const;

// Export all design tokens
export const designTokens = {
  colors,
  typography,
  spacing,
  radius,
  shadows,
  gradients,
  transitions,
  brand,
} as const;