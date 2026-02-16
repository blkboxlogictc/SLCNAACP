// NAACP Saint Lucie County - Brand Compliant Theme
// Following NAACP Quick Brand Guide requirements

export const colors = {
  // NAACP Primary Brand Colors (must anchor the design)
  primaryBlue: '#002F6C',    // NAACP Blue
  primaryYellow: '#F5CB08',  // NAACP Yellow
  
  // NAACP Complementary Colors (sparingly as accents)
  caramel: '#F3BA16',
  grey: '#90A2BF',
  azure: '#0081C8',
  sky: '#51BAE8',
  purple: '#845FA1',
  grass: '#98C13D',
  garnet: '#AC2B37',
  tangerine: '#ED8B00',
  
  // Neutral colors
  white: '#FFFFFF',
  black: '#000000',
} as const;

// Treasure Coast-inspired gradients using NAACP brand colors
export const gradients = {
  // Primary hero gradient - vibrant coastal feel
  HERO_GRADIENT: 'linear-gradient(135deg, #002F6C 0%, #0081C8 35%, #51BAE8 60%, #F5CB08 100%)',
  
  // Coastal radial for section backgrounds
  COASTAL_RADIAL: 'radial-gradient(circle at top left, #51BAE8 0%, #0081C8 45%, #002F6C 100%)',
  
  // Community-focused gradient with fresh feel
  COMMUNITY_GRADIENT: 'linear-gradient(120deg, #98C13D 0%, #51BAE8 50%, #FFFFFF 100%)',
  
  // Call-to-action gold gradient
  CTA_GOLD_GRADIENT: 'linear-gradient(90deg, #F5CB08 0%, #F3BA16 60%, #ED8B00 100%)',
  
  // Additional subtle gradients for variety
  SECTION_DIVIDER: 'linear-gradient(90deg, #002F6C 0%, #51BAE8 50%, #002F6C 100%)',
  CARD_ACCENT: 'linear-gradient(45deg, #002F6C 0%, #0081C8 100%)',
} as const;

// Box shadows for elevation and depth
export const shadows = {
  subtle: '0 10px 30px rgba(0, 47, 108, 0.08)',
  medium: '0 15px 40px rgba(0, 47, 108, 0.12)',
  strong: '0 20px 50px rgba(0, 47, 108, 0.16)',
  glow: '0 0 20px rgba(245, 203, 8, 0.3)',
  hoverCard: '0 20px 60px rgba(0, 47, 108, 0.15)',
} as const;

// Border radius scale for consistent rounded corners
export const radii = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '9999px',
} as const;

// Spacing scale for consistent layout
export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
  '3xl': '64px',
  '4xl': '96px',
} as const;

// Typography scale
export const typography = {
  fonts: {
    heading: '"Gothic CG No3", "Arial Black", sans-serif',
    body: '"Verlag", "Inter", sans-serif',
    serif: '"Adobe Garamond Pro", "Georgia", serif',
  },
  
  sizes: {
    h1: {
      desktop: '56px',
      mobile: '36px',
    },
    h2: {
      desktop: '36px',
      mobile: '28px',
    },
    h3: {
      desktop: '24px',
      mobile: '22px',
    },
    body: {
      desktop: '18px',
      mobile: '16px',
    },
    small: {
      desktop: '14px',
      mobile: '14px',
    },
  },
  
  lineHeights: {
    tight: '1.2',
    normal: '1.5',
    relaxed: '1.75',
  },
} as const;

// Card category accent colors
export const cardAccents = {
  programs: colors.azure,      // #0081C8
  youth: colors.grass,         // #98C13D
  justice: colors.garnet,      // #AC2B37
  education: colors.purple,    // #845FA1
  community: colors.sky,       // #51BAE8
  events: colors.tangerine,    // #ED8B00
} as const;

// Button variants
export const buttonVariants = {
  primaryGold: {
    background: gradients.CTA_GOLD_GRADIENT,
    color: colors.primaryBlue,
    hover: {
      transform: 'translateY(-2px)',
      boxShadow: shadows.glow,
    },
  },
  primaryBlue: {
    background: colors.primaryBlue,
    color: colors.white,
    hover: {
      background: colors.azure,
      boxShadow: shadows.medium,
    },
  },
  outlineYellow: {
    background: 'transparent',
    color: colors.primaryYellow,
    border: `2px solid ${colors.primaryYellow}`,
    hover: {
      background: 'rgba(245, 203, 8, 0.1)',
      transform: 'translateY(-1px)',
    },
  },
} as const;

// Transition timing for consistent animations
export const transitions = {
  fast: '0.15s ease-out',
  normal: '0.3s ease-out',
  slow: '0.5s ease-out',
  elastic: '0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
} as const;

export default {
  colors,
  gradients,
  shadows,
  radii,
  spacing,
  typography,
  cardAccents,
  buttonVariants,
  transitions,
};