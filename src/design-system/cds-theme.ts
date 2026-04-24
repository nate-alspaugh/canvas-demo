/**
 * Conjure Design System (CDS) Theme
 *
 * Single source of truth for ALL design system tokens AND styles.
 * This file defines the canonical design system that generates:
 * - CSS variables (:root)
 * - CSS classes (cds.css)
 * - Design Tokens gallery
 * - TypeScript types for autocomplete
 *
 * To regenerate cds.css after changes:
 *   npm run generate-cds
 */

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export interface TextStyle {
  name: string
  className: string
  fontFamily: string
  fontSize: string
  fontWeight: number
  lineHeight: string
  letterSpacing?: string
  textTransform?: string
  description?: string
}

export interface ColorToken {
  name: string
  value: string
  description?: string
  cssVar?: string
}

export interface BorderToken {
  name: string
  value: string
  description?: string
  cssVar?: string
  gradient?: {
    direction: string
    colors: string
  }
}

export interface SpacingToken {
  name: string
  value: string
  cssVar: string
  description?: string
}

export interface RadiusToken {
  name: string
  value: string
  cssVar: string
  description?: string
}

export interface LayoutToken {
  name: string
  value: string
  cssVar: string
  description?: string
}

export interface ShadowToken {
  name: string
  value: string
  cssVar: string
  description?: string
}

export interface ZIndexToken {
  name: string
  value: string
  cssVar: string
  description?: string
}

export interface FocusRingToken {
  name: string
  value: string
  cssVar: string
  description?: string
}

export interface BorderWidthToken {
  name: string
  value: string
  cssVar: string
  description?: string
}

export interface IconSizeToken {
  name: string
  value: string
  cssVar: string
  description?: string
}

export interface ColorScale {
  name: string
  tokens: ColorToken[]
}

// ============================================================================
// TYPOGRAPHY TOKENS
// ============================================================================

export const typographyTokens = {
  fontFamilies: {
    sans: '"Geist Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    ui: '"Geist Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    mono: '"Geist Mono Variable", ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
    pixel: '"Geist Pixel", system-ui, sans-serif',
  },
  fontWeights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    heavy: 800,
  },
  fontSizes: {
    30: '30px',
    24: '24px',
    20: '20px',
    17: '17px',
    15: '15px',
    14: '14px',
    13: '13px',
    12: '12px',
    11: '11px',
  },
  lineHeights: {
    36: '36px',
    32: '32px',
    28: '28px',
    24: '24px',
    20: '20px',
    16: '16px',
    12: '12px',
  },
}

// ============================================================================
// TEXT STYLES (macOS conventions)
// ============================================================================

export const textStyles: Record<string, TextStyle> = {
  'large-title': {
    name: 'Large Title',
    className: 'cds-large-title',
    fontFamily: 'var(--cds-font-sans)',
    fontSize: '32px',
    fontWeight: 700,
    lineHeight: '2.4rem',
    letterSpacing: '-0.025em',
    description: 'Display heading, 32px, Bold',
  },
  'title-1': {
    name: 'Title 1',
    className: 'cds-title-1',
    fontFamily: 'var(--cds-font-sans)',
    fontSize: '26px',
    fontWeight: 600,
    lineHeight: '32px',
    letterSpacing: '-0.02em',
    description: 'Major section heading, 26px, Semibold',
  },
  'title-2': {
    name: 'Title 2',
    className: 'cds-title-2',
    fontFamily: 'var(--cds-font-sans)',
    fontSize: '22px',
    fontWeight: 600,
    lineHeight: '28px',
    letterSpacing: '-0.015em',
    description: 'Subsection heading, 22px, Semibold',
  },
  'title-3': {
    name: 'Title 3',
    className: 'cds-title-3',
    fontFamily: 'var(--cds-font-sans)',
    fontSize: '19px',
    fontWeight: 500,
    lineHeight: '24px',
    letterSpacing: '-0.01em',
    description: 'Small heading, 19px, Medium',
  },
  'headline': {
    name: 'Headline',
    className: 'cds-headline',
    fontFamily: 'var(--cds-font-sans)',
    fontSize: '17px',
    fontWeight: 600,
    lineHeight: '22px',
    letterSpacing: '-0.005em',
    description: 'Emphasized label, 17px, Semibold',
  },
  'body': {
    name: 'Body',
    className: 'cds-body',
    fontFamily: 'var(--cds-font-sans)',
    fontSize: '16px',
    fontWeight: 400,
    lineHeight: '20px',
    description: 'Body text, 16px, Regular',
  },
  'callout': {
    name: 'Callout',
    className: 'cds-callout',
    fontFamily: 'var(--cds-font-sans)',
    fontSize: '16px',
    fontWeight: 500,
    lineHeight: '20px',
    description: 'Emphasized body text, 16px, Medium',
  },
  'subheadline': {
    name: 'Subheadline',
    className: 'cds-subheadline',
    fontFamily: 'var(--cds-font-sans)',
    fontSize: '15px',
    fontWeight: 500,
    lineHeight: '19px',
    letterSpacing: '0.005em',
    description: 'UI label, 15px, Medium',
  },
  'footnote': {
    name: 'Footnote',
    className: 'cds-footnote',
    fontFamily: 'var(--cds-font-sans)',
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: '19px',
    letterSpacing: '0.005em',
    description: 'Small text, 14px, Regular',
  },
  'caption-1': {
    name: 'Caption 1',
    className: 'cds-caption-1',
    fontFamily: 'var(--cds-font-sans)',
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: '19px',
    letterSpacing: '0.01em',
    description: 'Small label, 14px, Medium',
  },
  'caption-2': {
    name: 'Caption 2',
    className: 'cds-caption-2',
    fontFamily: 'var(--cds-font-sans)',
    fontSize: '13px',
    fontWeight: 400,
    lineHeight: '19px',
    letterSpacing: '0.01em',
    description: 'Smallest text, 13px, Regular',
  },
  'chart-axis': {
    name: 'Chart Axis',
    className: 'cds-chart-axis',
    fontFamily: 'var(--cds-font-sans)',
    fontSize: '13px',
    fontWeight: 500,
    lineHeight: '19px',
    letterSpacing: '0.01em',
    description: 'Chart axis labels, 13px, Medium',
  },
}

// ============================================================================
// SURFACE COLORS (backgrounds)
// ============================================================================

export const surfaceColors: ColorToken[] = [
  {
    name: 'surface-0',
    value: '#0C0D0D',
    cssVar: '--cds-surface-0',
    description: 'Base canvas - page backgrounds, app shell'
  },
  {
    name: 'surface-1',
    value: 'rgba(255, 255, 255, 0.05)',
    cssVar: '--cds-surface-1',
    description: 'Elevated surface - cards, modals, dropdowns'
  },
  {
    name: 'surface-2',
    value: 'rgba(255, 255, 255, 0.025)',
    cssVar: '--cds-surface-2',
    description: 'Subtle elevation - nested cards, hover states'
  },
  {
    name: 'surface-3',
    value: 'rgba(255, 255, 255, 0.075)',
    cssVar: '--cds-surface-3',
    description: 'Third elevation - deeply nested content'
  },
  {
    name: 'surface-recessed',
    value: 'rgba(0, 0, 0, 0.5)',
    cssVar: '--cds-surface-recessed',
    description: 'Inset/sunken areas - code blocks, wells, inset panels'
  },
  {
    name: 'surface-overlay',
    value: 'rgba(0, 0, 0, 0.6)',
    cssVar: '--cds-surface-overlay',
    description: 'Modal backdrop/scrim'
  },
]

// ============================================================================
// TEXT COLORS
// ============================================================================

export const textColors: ColorToken[] = [
  {
    name: 'txt-primary',
    value: 'rgba(255, 255, 255, 0.9)',
    cssVar: '--cds-txt-primary',
    description: 'Primary text - headings, body'
  },
  {
    name: 'txt-secondary',
    value: 'rgba(255, 255, 255, 0.7)',
    cssVar: '--cds-txt-secondary',
    description: 'Secondary text - labels, supporting info'
  },
  {
    name: 'txt-tertiary',
    value: 'rgba(255, 255, 255, 0.55)',
    cssVar: '--cds-txt-tertiary',
    description: 'Tertiary text - placeholders, disabled'
  },
  {
    name: 'txt-quaternary',
    value: 'rgba(255, 255, 255, 0.3)',
    cssVar: '--cds-txt-quaternary',
    description: 'Quaternary text - extremely subtle, de-emphasized content'
  },
]

// ============================================================================
// ACCENT COLORS
// ============================================================================

export const accentColors: ColorToken[] = [
  {
    name: 'accent-blue',
    value: '#2563eb',
    cssVar: '--cds-accent-blue',
    description: 'Primary accent - links, focus states'
  },
  {
    name: 'accent-green',
    value: '#10b981',
    cssVar: '--cds-accent-green',
    description: 'Success states'
  },
  {
    name: 'accent-red',
    value: '#FA5858',
    cssVar: '--cds-accent-red',
    description: 'Error states, destructive actions'
  },
  {
    name: 'accent-yellow',
    value: '#facc15',
    cssVar: '--cds-accent-yellow',
    description: 'Warning states'
  },
  {
    name: 'accent-orange',
    value: '#f97316',
    cssVar: '--cds-accent-orange',
    description: 'Data lookups, tool actions'
  },
  {
    name: 'accent-purple',
    value: '#9333ea',
    cssVar: '--cds-accent-purple',
    description: 'Charts, categories, tags'
  },
  {
    name: 'accent-lime',
    value: '#84cc16',
    cssVar: '--cds-accent-lime',
    description: 'Charts, secondary positive, distinct from success green'
  },
]

/**
 * Bright variants — lighter and more saturated versions of each accent.
 * Use for chart highlights, active states, or anywhere extra pop is needed.
 */
export const accentBrightColors: ColorToken[] = [
  { name: 'accent-blue-bright', value: '#93c5fd', cssVar: '--cds-accent-blue-bright', description: 'Bright blue - chart highlights, active states' },
  { name: 'accent-green-bright', value: '#6ee7b7', cssVar: '--cds-accent-green-bright', description: 'Bright green - chart highlights, active states' },
  { name: 'accent-red-bright', value: '#fca5a5', cssVar: '--cds-accent-red-bright', description: 'Bright red - chart highlights, active states' },
  { name: 'accent-yellow-bright', value: '#fef08a', cssVar: '--cds-accent-yellow-bright', description: 'Bright yellow - chart highlights, active states' },
  { name: 'accent-orange-bright', value: '#fdba74', cssVar: '--cds-accent-orange-bright', description: 'Bright orange - chart highlights, active states' },
  { name: 'accent-purple-bright', value: '#d8b4fe', cssVar: '--cds-accent-purple-bright', description: 'Bright purple - chart highlights, active states' },
  { name: 'accent-lime-bright', value: '#d9f99d', cssVar: '--cds-accent-lime-bright', description: 'Bright lime - chart highlights, active states' },
]

// ============================================================================
// ACCENT COLOR ALPHA SCALES
// ============================================================================

/**
 * Helper to generate alpha scale for an accent color.
 * Opacity levels: 5, 10, 15, 20, 30, 40, 50, 60
 */
function generateAccentAlphaScale(
  colorName: string,
  hexValue: string
): ColorToken[] {
  // Convert hex to RGB
  const r = parseInt(hexValue.slice(1, 3), 16)
  const g = parseInt(hexValue.slice(3, 5), 16)
  const b = parseInt(hexValue.slice(5, 7), 16)

  const opacities = [5, 10, 15, 20, 30, 40, 50, 60]

  return opacities.map((opacity) => ({
    name: `${colorName}-${opacity}`,
    value: `rgba(${r}, ${g}, ${b}, ${opacity / 100})`,
    cssVar: `--cds-${colorName}-${opacity}`,
    description: `${colorName} at ${opacity}% opacity`,
  }))
}

export const accentGreenAlphaScale = generateAccentAlphaScale('accent-green', '#10b981')
export const accentBlueAlphaScale = generateAccentAlphaScale('accent-blue', '#2563eb')
export const accentRedAlphaScale = generateAccentAlphaScale('accent-red', '#FA5858')
export const accentYellowAlphaScale = generateAccentAlphaScale('accent-yellow', '#facc15')
export const accentOrangeAlphaScale = generateAccentAlphaScale('accent-orange', '#f97316')
export const accentPurpleAlphaScale = generateAccentAlphaScale('accent-purple', '#9333ea')
export const accentLimeAlphaScale = generateAccentAlphaScale('accent-lime', '#84cc16')

// ============================================================================
// WHITE ALPHA SCALE
// ============================================================================

export const whiteAlphaScale: ColorToken[] = [
  { name: 'white-alpha-100', value: 'rgba(255, 255, 255, 1)', cssVar: '--cds-white-100' },
  { name: 'white-alpha-90', value: 'rgba(255, 255, 255, 0.9)', cssVar: '--cds-white-90' },
  { name: 'white-alpha-80', value: 'rgba(255, 255, 255, 0.8)', cssVar: '--cds-white-80' },
  { name: 'white-alpha-70', value: 'rgba(255, 255, 255, 0.7)', cssVar: '--cds-white-70' },
  { name: 'white-alpha-60', value: 'rgba(255, 255, 255, 0.6)', cssVar: '--cds-white-60' },
  { name: 'white-alpha-50', value: 'rgba(255, 255, 255, 0.5)', cssVar: '--cds-white-50' },
  { name: 'white-alpha-40', value: 'rgba(255, 255, 255, 0.4)', cssVar: '--cds-white-40' },
  { name: 'white-alpha-30', value: 'rgba(255, 255, 255, 0.3)', cssVar: '--cds-white-30' },
  { name: 'white-alpha-25', value: 'rgba(255, 255, 255, 0.25)', cssVar: '--cds-white-25' },
  { name: 'white-alpha-20', value: 'rgba(255, 255, 255, 0.2)', cssVar: '--cds-white-20' },
  { name: 'white-alpha-15', value: 'rgba(255, 255, 255, 0.15)', cssVar: '--cds-white-15' },
  { name: 'white-alpha-12', value: 'rgba(255, 255, 255, 0.12)', cssVar: '--cds-white-12' },
  { name: 'white-alpha-10', value: 'rgba(255, 255, 255, 0.1)', cssVar: '--cds-white-10' },
  { name: 'white-alpha-5', value: 'rgba(255, 255, 255, 0.05)', cssVar: '--cds-white-5' },
  { name: 'white-alpha-2', value: 'rgba(255, 255, 255, 0.025)', cssVar: '--cds-white-2-5' },
  { name: 'white-alpha-0', value: 'rgba(255, 255, 255, 0)', cssVar: '--cds-white-0' },
]

// ============================================================================
// BLACK ALPHA SCALE
// ============================================================================

export const blackAlphaScale: ColorToken[] = [
  { name: 'black-alpha-100', value: 'rgba(0, 0, 0, 1)', cssVar: '--cds-black-100' },
  { name: 'black-alpha-90', value: 'rgba(0, 0, 0, 0.9)', cssVar: '--cds-black-90' },
  { name: 'black-alpha-80', value: 'rgba(0, 0, 0, 0.8)', cssVar: '--cds-black-80' },
  { name: 'black-alpha-70', value: 'rgba(0, 0, 0, 0.7)', cssVar: '--cds-black-70' },
  { name: 'black-alpha-60', value: 'rgba(0, 0, 0, 0.6)', cssVar: '--cds-black-60' },
  { name: 'black-alpha-50', value: 'rgba(0, 0, 0, 0.5)', cssVar: '--cds-black-50' },
  { name: 'black-alpha-40', value: 'rgba(0, 0, 0, 0.4)', cssVar: '--cds-black-40' },
  { name: 'black-alpha-30', value: 'rgba(0, 0, 0, 0.3)', cssVar: '--cds-black-30' },
  { name: 'black-alpha-20', value: 'rgba(0, 0, 0, 0.2)', cssVar: '--cds-black-20' },
  { name: 'black-alpha-10', value: 'rgba(0, 0, 0, 0.1)', cssVar: '--cds-black-10' },
  { name: 'black-alpha-5', value: 'rgba(0, 0, 0, 0.05)', cssVar: '--cds-black-5' },
  { name: 'black-alpha-2', value: 'rgba(0, 0, 0, 0.025)', cssVar: '--cds-black-2-5' },
  { name: 'black-alpha-0', value: 'rgba(0, 0, 0, 0)', cssVar: '--cds-black-0' },
]

// ============================================================================
// CARD TOKENS
// ============================================================================

export const cardTokens: ColorToken[] = [
  {
    name: 'card-bg-0',
    value: 'var(--cds-surface-1)',
    cssVar: '--cds-card-bg-0',
    description: 'Parent/base card background'
  },
  {
    name: 'card-bg-1',
    value: 'var(--cds-surface-2)',
    cssVar: '--cds-card-bg-1',
    description: 'Nested card background'
  },
  {
    name: 'card-border-start',
    value: 'rgba(255, 255, 255, 0.1)',
    cssVar: '--cds-card-border-start',
    description: 'Card gradient border start color'
  },
  {
    name: 'card-border-end',
    value: 'rgba(0, 0, 0, 0.2)',
    cssVar: '--cds-card-border-end',
    description: 'Card gradient border end color'
  },
]

// ============================================================================
// INPUT TOKENS
// ============================================================================

export const inputTokens: ColorToken[] = [
  {
    name: 'input-bg',
    value: 'var(--cds-white-2-5)',
    cssVar: '--cds-input-bg',
    description: 'Input background - glass effect, lighter than cards'
  },
  {
    name: 'input-border-focus',
    value: 'var(--cds-accent-blue)',
    cssVar: '--cds-input-border-focus',
    description: 'Focus state border - draws attention'
  },
  {
    name: 'input-border-error',
    value: 'var(--cds-accent-red)',
    cssVar: '--cds-input-border-error',
    description: 'Error state border - indicates validation failure'
  },
  {
    name: 'subnav-item-error-bg',
    value: 'rgba(239, 68, 68, 0.15)',
    cssVar: '--cds-subnav-item-error-bg',
    description: 'SubNav list item error state background'
  },
  {
    name: 'subnav-item-highlight-bg',
    value: 'rgba(37, 99, 235, 0.15)',
    cssVar: '--cds-subnav-item-highlight-bg',
    description: 'SubNav list item highlight state background (default blue)'
  },
]

// ============================================================================
// AVATAR TOKENS
// ============================================================================

export const avatarTokens: ColorToken[] = [
  {
    name: 'avatar-bg',
    value: '#191A1A',
    cssVar: '--cds-avatar-bg',
    description: 'Avatar background — opaque surface-1 equivalent to prevent transparent image bleed'
  },
]

// ============================================================================
// GLOW TOKENS
// ============================================================================

export const glowTokens: ColorToken[] = [
  {
    name: 'glow-green-start',
    value: 'rgba(16, 185, 129, 0.15)',
    cssVar: '--cds-glow-green-start',
    description: 'Positive trend glow - charts, indicators'
  },
  {
    name: 'glow-red-start',
    value: 'rgba(239, 68, 68, 0.15)',
    cssVar: '--cds-glow-red-start',
    description: 'Negative trend glow - charts, indicators'
  },
  {
    name: 'glow-blue-start',
    value: 'rgba(37, 99, 235, 0.15)',
    cssVar: '--cds-glow-blue-start',
    description: 'Info/highlight glow - major contracts, featured items'
  },
]

// ============================================================================
// BORDER TOKENS
// ============================================================================

export const borderTokens: BorderToken[] = [
  {
    name: 'border',
    value: '1px solid rgba(255, 255, 255, 0.05)',
    cssVar: '--cds-border',
    description: 'Default border - 1px solid white at 5% opacity'
  },
  {
    name: 'border-gradient',
    value: '1px solid transparent',
    gradient: {
      direction: '135deg',
      colors: 'rgba(255, 255, 255, 0.1), rgba(0, 0, 0, 0.2)'
    },
    cssVar: '--cds-border-gradient',
    description: 'Gradient border - top-left to bottom-right, white 10% to black 20% opacity'
  },
  {
    name: 'border-none',
    value: 'none',
    cssVar: '--cds-border-none',
    description: 'No border - reset/remove borders'
  },
  {
    name: 'border-emphasis',
    value: '1px solid rgba(255, 255, 255, 0.35)',
    cssVar: '--cds-border-emphasis',
    description: 'Emphasized border - active states, hover, selected items'
  },
  {
    name: 'border-strong',
    value: '1px solid rgba(255, 255, 255, 0.60)',
    cssVar: '--cds-border-strong',
    description: 'Strong border - focused inputs, high-contrast containers'
  },
]

// ============================================================================
// SPACING TOKENS
// ============================================================================

export const spacingTokens: SpacingToken[] = [
  { name: 'space-0-5', value: '2px', cssVar: '--cds-space-0-5', description: 'Minimal - icon padding, tight inline gaps' },
  { name: 'space-1', value: '4px', cssVar: '--cds-space-1', description: 'Compact - dense lists, small element gaps' },
  { name: 'space-2', value: '8px', cssVar: '--cds-space-2', description: 'Small - related element spacing, tight padding' },
  { name: 'space-3', value: '12px', cssVar: '--cds-space-3', description: 'Medium-small - form field gaps' },
  { name: 'space-4', value: '16px', cssVar: '--cds-space-4', description: 'Standard - card padding, section gaps' },
  { name: 'space-5', value: '20px', cssVar: '--cds-space-5', description: 'Medium-large - generous padding' },
  { name: 'space-6', value: '24px', cssVar: '--cds-space-6', description: 'Generous - major section breaks' },
  { name: 'space-7', value: '28px', cssVar: '--cds-space-7', description: 'Large - significant separation' },
  { name: 'space-8', value: '32px', cssVar: '--cds-space-8', description: 'Extra large - page-level separation' },
  { name: 'space-9', value: '36px', cssVar: '--cds-space-9', description: 'Very large - hero sections' },
  { name: 'space-10', value: '40px', cssVar: '--cds-space-10', description: 'Maximum - major landmarks' },
]

// ============================================================================
// RADIUS TOKENS
// ============================================================================

export const radiusTokens: RadiusToken[] = [
  { name: 'radius-xs', value: '2px', cssVar: '--cds-radius-xs', description: 'Subtle - small badges, tags' },
  { name: 'radius-sm', value: '4px', cssVar: '--cds-radius-sm', description: 'Small - chips, small buttons' },
  { name: 'radius-md', value: '8px', cssVar: '--cds-radius-md', description: 'Standard - cards, buttons, inputs' },
  { name: 'radius-lg', value: '12px', cssVar: '--cds-radius-lg', description: 'Large - modals, large cards' },
  { name: 'radius-xl', value: '16px', cssVar: '--cds-radius-xl', description: 'Extra large - hero cards, feature sections' },
  { name: 'radius-full', value: '9999px', cssVar: '--cds-radius-full', description: 'Pill - avatars, circular buttons, pills' },
]

// ============================================================================
// LAYOUT TOKENS
// ============================================================================

export const layoutTokens: LayoutToken[] = [
  { name: 'sidebar-width', value: '72px', cssVar: '--cds-sidebar-width', description: 'Main sidebar width' },
  { name: 'subnav-width', value: '220px', cssVar: '--cds-subnav-width', description: 'Secondary navigation panel width' },
  { name: 'right-panel-width', value: '480px', cssVar: '--cds-right-panel-width', description: 'Right detail panel width (resizable from 320-80vw)' },
  { name: 'layout-gap', value: '12px', cssVar: '--cds-layout-gap', description: 'Gap between layout sections' },
  { name: 'bottom-nav-height', value: '56px', cssVar: '--cds-bottom-nav-height', description: 'Mobile bottom navigation height' },
]

// ============================================================================
// SHADOW TOKENS
// ============================================================================

export const shadowTokens: ShadowToken[] = [
  { name: 'shadow-xs', value: '0 1px 2px rgba(0, 0, 0, 0.3)', cssVar: '--cds-shadow-xs', description: 'Subtle lift - chips, badges' },
  { name: 'shadow-sm', value: '0 2px 8px rgba(0, 0, 0, 0.25)', cssVar: '--cds-shadow-sm', description: 'Cards, buttons' },
  { name: 'shadow-md', value: '0 4px 20px rgba(0, 0, 0, 0.3), 0 2px 8px rgba(0, 0, 0, 0.2)', cssVar: '--cds-shadow-md', description: 'Popups, dropdowns' },
  { name: 'shadow-lg', value: '0 8px 32px rgba(0, 0, 0, 0.4)', cssVar: '--cds-shadow-lg', description: 'Panels, modals' },
  { name: 'shadow-xl', value: '0 16px 48px rgba(0, 0, 0, 0.5), 0 4px 16px rgba(0, 0, 0, 0.3)', cssVar: '--cds-shadow-xl', description: 'Full-screen overlays' },
  { name: 'shadow-inset', value: 'inset -1px -1px 0 0 rgba(255, 255, 255, 0.1)', cssVar: '--cds-shadow-inset', description: 'Inner glass highlight' },
]

// ============================================================================
// Z-INDEX TOKENS
// ============================================================================

export const zIndexTokens: ZIndexToken[] = [
  { name: 'z-base', value: '1', cssVar: '--cds-z-base', description: 'Default stacking context' },
  { name: 'z-raised', value: '10', cssVar: '--cds-z-raised', description: 'Slightly elevated content' },
  { name: 'z-sticky', value: '20', cssVar: '--cds-z-sticky', description: 'Sticky headers, toolbars' },
  { name: 'z-subnav', value: '35', cssVar: '--cds-z-subnav', description: 'Sub-navigation panel' },
  { name: 'z-panel', value: '45', cssVar: '--cds-z-panel', description: 'Right panel / inspector' },
  { name: 'z-sidebar', value: '50', cssVar: '--cds-z-sidebar', description: 'Main sidebar' },
  { name: 'z-modal', value: '100', cssVar: '--cds-z-modal', description: 'Modal backdrop + content' },
  { name: 'z-modal-content', value: '101', cssVar: '--cds-z-modal-content', description: 'Modal content above backdrop' },
  { name: 'z-toast', value: '200', cssVar: '--cds-z-toast', description: 'Toast notifications' },
  { name: 'z-tooltip', value: '300', cssVar: '--cds-z-tooltip', description: 'Tooltips, always on top' },
]

// ============================================================================
// FOCUS RING TOKENS
// ============================================================================

export const focusRingTokens: FocusRingToken[] = [
  { name: 'focus-ring-color', value: 'var(--cds-accent-blue)', cssVar: '--cds-focus-ring-color', description: 'Focus ring color' },
  { name: 'focus-ring-width', value: '2px', cssVar: '--cds-focus-ring-width', description: 'Focus ring thickness' },
  { name: 'focus-ring-offset', value: '2px', cssVar: '--cds-focus-ring-offset', description: 'Gap between element and ring' },
  { name: 'focus-ring-offset-color', value: 'var(--cds-surface-0)', cssVar: '--cds-focus-ring-offset-color', description: 'Offset background (dark gap)' },
]

// ============================================================================
// STATUS COLOR TOKENS (semantic aliases for accent colors)
//
// Status colors map 1:1 to accent colors. They exist so that components can
// reference semantic intent (success, error) instead of visual color (green, red).
// Both namespaces resolve to the same underlying value.
//
//   accent-green  ←→  status-success     (same color)
//   accent-red    ←→  status-error       (same color)
//   accent-yellow ←→  status-warning     (same color)
//   accent-blue   ←→  status-info        (same color)
//   accent-orange      (no status alias — used for data/tool actions only)
//
// Each accent color has a full alpha scale (5–60%) generated automatically
// by generateAccentAlphaScale(). The "-subtle" status tokens are shorthand
// for the 10% alpha step of the corresponding accent color.
// ============================================================================

export const statusColorTokens: ColorToken[] = [
  { name: 'status-success', value: 'var(--cds-accent-green)', cssVar: '--cds-status-success', description: 'Positive states' },
  { name: 'status-error', value: 'var(--cds-accent-red)', cssVar: '--cds-status-error', description: 'Negative/error states' },
  { name: 'status-warning', value: 'var(--cds-accent-yellow)', cssVar: '--cds-status-warning', description: 'Caution states' },
  { name: 'status-info', value: 'var(--cds-accent-blue)', cssVar: '--cds-status-info', description: 'Informational states' },
  { name: 'status-success-subtle', value: 'var(--cds-accent-green-10)', cssVar: '--cds-status-success-subtle', description: 'Success background' },
  { name: 'status-error-subtle', value: 'var(--cds-accent-red-10)', cssVar: '--cds-status-error-subtle', description: 'Error background' },
  { name: 'status-warning-subtle', value: 'var(--cds-accent-yellow-10)', cssVar: '--cds-status-warning-subtle', description: 'Warning background' },
  { name: 'status-info-subtle', value: 'var(--cds-accent-blue-10)', cssVar: '--cds-status-info-subtle', description: 'Info background' },
]

/**
 * Accent-to-status mapping for the tokens gallery.
 * Groups each accent color with its status alias and alpha scale.
 */
export const accentColorGroups = accentColors.map((accent) => {
  const statusMap: Record<string, { solid: string; subtle: string }> = {
    'accent-green': { solid: 'status-success', subtle: 'status-success-subtle' },
    'accent-red': { solid: 'status-error', subtle: 'status-error-subtle' },
    'accent-yellow': { solid: 'status-warning', subtle: 'status-warning-subtle' },
    'accent-blue': { solid: 'status-info', subtle: 'status-info-subtle' },
  }
  const alphaScales: Record<string, ColorToken[]> = {
    'accent-green': accentGreenAlphaScale,
    'accent-red': accentRedAlphaScale,
    'accent-yellow': accentYellowAlphaScale,
    'accent-blue': accentBlueAlphaScale,
    'accent-orange': accentOrangeAlphaScale,
    'accent-purple': accentPurpleAlphaScale,
    'accent-lime': accentLimeAlphaScale,
  }
  const bright = accentBrightColors.find(
    (b) => b.name === `${accent.name}-bright`
  ) ?? null
  return {
    accent,
    bright,
    statusAlias: statusMap[accent.name] ?? null,
    alphaScale: alphaScales[accent.name] ?? [],
  }
})

// ============================================================================
// BORDER WIDTH TOKENS
// ============================================================================

export const borderWidthTokens: BorderWidthToken[] = [
  { name: 'border-width-thin', value: '1px', cssVar: '--cds-border-width-thin', description: 'Standard borders' },
  { name: 'border-width-medium', value: '1.5px', cssVar: '--cds-border-width-medium', description: 'Emphasized borders, drop targets' },
  { name: 'border-width-thick', value: '2px', cssVar: '--cds-border-width-thick', description: 'Heavy borders, focus rings' },
]

// ============================================================================
// ICON SIZE TOKENS
// ============================================================================

export const iconSizeTokens: IconSizeToken[] = [
  { name: 'icon-xs', value: '12px', cssVar: '--cds-icon-xs', description: 'Inline with caption text' },
  { name: 'icon-sm', value: '16px', cssVar: '--cds-icon-sm', description: 'Inline with body text, chips' },
  { name: 'icon-md', value: '20px', cssVar: '--cds-icon-md', description: 'Standard interactive icons' },
  { name: 'icon-lg', value: '24px', cssVar: '--cds-icon-lg', description: 'Sidebar icons, headers' },
  { name: 'icon-xl', value: '32px', cssVar: '--cds-icon-xl', description: 'Feature/hero icons' },
]

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type CDSTextClass =
  | 'cds-large-title'
  | 'cds-title-1'
  | 'cds-title-2'
  | 'cds-title-3'
  | 'cds-headline'
  | 'cds-body'
  | 'cds-callout'
  | 'cds-subheadline'
  | 'cds-footnote'
  | 'cds-caption-1'
  | 'cds-caption-2'

// Export all color scales grouped
export const colorScales = {
  surface: surfaceColors,
  text: textColors,
  accent: accentColors,
  status: statusColorTokens,
  whiteAlpha: whiteAlphaScale,
  blackAlpha: blackAlphaScale,
}

// ============================================================================
// RAW STYLES
// All layout and component CSS rules (previously in v1.css)
// ============================================================================

export const rawStyles = `
/* ============================================================================
   GLOBAL RESET
   ============================================================================ */

.cds-root {
  box-sizing: border-box;
  color-scheme: dark;
  background-color: var(--cds-surface-0);
  font-family: var(--cds-font-sans);
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  color: var(--cds-txt-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  line-height: 1.5;
  scrollbar-gutter: stable;
}


.cds-root *,
.cds-root *::before,
.cds-root *::after {
  box-sizing: border-box;
}

/* Hide scrollbars globally */
.cds-root * {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.cds-root *::-webkit-scrollbar {
  display: none;
}

/* ============================================================================
   APP LAYOUT
   ============================================================================ */

.v1-app-layout {
  position: relative;
  display: flex;
  width: 100%;
  min-height: 100vh;
  z-index: var(--cds-z-base);
  background-color: var(--cds-surface-0);
}

/* ============================================================================
   SIDEBAR (72px fixed)
   ============================================================================ */

.v1-sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: var(--cds-sidebar-width);
  height: 100vh;
  background-color: rgba(12, 13, 13, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: var(--cds-space-6) 0;
  flex-shrink: 0;
  z-index: var(--cds-z-sidebar);
}

.v1-sidebar-top {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: var(--cds-space-2);
}

/* ============================================================================
   SUB NAV (220px, positioned adjacent to sidebar)
   ============================================================================ */

.v1-sub-nav {
  --cds-subnav-radius: var(--cds-radius-lg);
  position: fixed;
  top: var(--cds-layout-gap);
  left: var(--cds-sidebar-width);
  bottom: var(--cds-layout-gap);
  width: var(--cds-subnav-width);
  background-color: var(--cds-surface-2);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--cds-subnav-radius);
  z-index: var(--cds-z-subnav);
  display: flex;
  flex-direction: column;
  box-shadow: var(--cds-shadow-lg), var(--cds-shadow-inset);
  overflow: visible;
}

/* Subnav gradient border (via ::before pseudo-element) */
.v1-sub-nav::before {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1px;
  border-radius: var(--cds-subnav-radius);
  background: var(--cds-border-glass);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
}

.v1-sub-nav-content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: visible;
  display: flex;
  flex-direction: column;
}

/* ============================================================================
   MAIN CONTENT
   ============================================================================ */

.v1-main-content {
  position: relative;
  flex: 1;
  /* Default: with subnav - sidebar + subnav (flush, no gap) */
  margin-left: calc(var(--cds-sidebar-width) + var(--cds-subnav-width));
  /* Calculate actual width accounting for all fixed panels */
  width: calc(100vw - var(--cds-sidebar-width) - var(--cds-subnav-width));
  height: 100vh;
  overflow-y: auto;
  overflow-x: visible;

  display: flex;
  flex-direction: column;
  padding: 24pt 12pt;
  transition: margin 300ms ease, width 300ms ease;

  /* ⚠️  DO NOT add background-color or contain: paint here.
     The HeaderGlow (PageHeader.tsx) portals into [data-decoration-layer]
     which sits behind this element in z-order. An opaque background or
     paint containment will hide the glow entirely. The page background
     is provided by .v1-app-layout instead. */
}

.v1-main-content-inner {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

/* Disable transitions during drag-resize for instant feedback */
.layout-resizing .v1-main-content {
  transition: none !important;
  will-change: margin, width;
}

/* Without subnav: sidebar + gap */
.v1-main-content.no-subnav {
  margin-left: calc(var(--cds-sidebar-width) + var(--cds-layout-gap));
  width: calc(100vw - var(--cds-sidebar-width) - var(--cds-layout-gap));
}

/* Flush mode: no padding, content extends under subnav to sidebar edge.
   overflow: hidden because the canvas manages its own panning/scrolling. */
.v1-main-content.v1-main-content-flush {
  padding: 0;
  margin-left: var(--cds-sidebar-width);
  width: calc(100vw - var(--cds-sidebar-width));
  overflow: hidden;
}

/* With right panel: reduce width to account for panel + gap */
.v1-main-content.with-right-panel {
  margin-right: calc(var(--cds-right-panel-width) + var(--cds-layout-gap));
  width: calc(100vw - var(--cds-sidebar-width) - var(--cds-subnav-width) - var(--cds-right-panel-width) - var(--cds-layout-gap));
}


.v1-right-panel {
  position: fixed;
  top: var(--cds-layout-gap);
  right: var(--cds-layout-gap);
  bottom: var(--cds-layout-gap);
  width: var(--cds-right-panel-width);
  background-color: var(--cds-surface-2);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--cds-radius-lg);
  z-index: var(--cds-z-panel);
  display: flex;
  flex-direction: column;
  box-shadow: var(--cds-shadow-lg), var(--cds-shadow-inset);
}

/* Right panel gradient border (via ::before pseudo-element) */
.v1-right-panel::before {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1px;
  border-radius: var(--cds-radius-lg);
  background: var(--cds-border-glass);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
}

.v1-right-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--cds-space-4);
  flex-shrink: 0;
}

.v1-right-panel-content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

/* Preview mode: absolute positioning within container for component library */
.v1-right-panel.v1-right-panel-preview {
  position: absolute;
  inset: 0;
  width: auto;
  height: auto;
}

/* ============================================================================
   V1 MODAL (centered overlay)
   ============================================================================ */

.v1-modal {
  width: 100%;
  max-width: 900px;
  max-height: 100vh;
  background-color: rgba(29, 29, 29, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--cds-radius-lg);
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: var(--cds-shadow-lg), var(--cds-shadow-inset);
  overflow: hidden;
}

.v1-modal-content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

/* ============================================================================
   CDS CARD
   ============================================================================ */

.cds-card {
  border-radius: var(--cds-radius-lg);
  padding: var(--cds-space-6);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* Opt-in backdrop blur for glass-morphism effect */
.cds-card--blur {
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

/* Level 0: surface-0 (base canvas) */
.cds-card--level-0 {
  background-color: var(--cds-surface-0);
}

/* Level 1: surface-1 (elevated surface) - default */
.cds-card--level-1 {
  background-color: var(--cds-surface-1);
}

/* Level 2: surface-2 (most elevated) */
.cds-card--level-2 {
  background-color: var(--cds-surface-2);
}

/* Padding variants */
.cds-card--padding-half {
  padding: var(--cds-space-3);
}
.cds-card--padding-none {
  padding: 0;
}

/* Gradient border (default) - applied via ::before pseudo-element */
.cds-card::before {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1px;
  border-radius: var(--cds-radius-lg);
  background: linear-gradient(
    180deg,
    var(--cds-card-border-start) 0%,
    var(--cds-card-border-end) 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
}

/* Solid border variant */
.cds-card--border-solid::before {
  background: var(--cds-white-5);
}

/* No border variant — keeps background, removes border */
.cds-card--border-none::before {
  display: none;
}

/* Invisible variant — strips background and border for semantic grouping */
.cds-card--invisible {
  background-color: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
.cds-card--invisible::before {
  display: none;
}

/* ============================================================================
   POPUP SURFACE
   Shared glass surface for all floating overlays: dropdowns, popovers,
   tooltips, date pickers, autocomplete panels. Bundles bg, border,
   backdrop-blur, and elevation shadow into a single utility class.
   ============================================================================ */

.cds-popup-surface {
  background-color: var(--cds-surface-1);
  border: var(--cds-border);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  box-shadow: var(--cds-shadow-md);
}

/* ============================================================================
   NAVIGATION TABS (Pill Style)
   ============================================================================ */

.v1-pill-row {
  display: flex;
  flex-wrap: nowrap;
  gap: var(--cds-space-2);
  overflow-x: auto;
  padding: var(--cds-space-1);
  margin: calc(var(--cds-space-1) * -1);
}

.v1-pill-tab {
  position: relative;
  text-decoration: none;
  color: var(--cds-txt-secondary);
  padding: var(--cds-space-2) var(--cds-space-4);
  border-radius: var(--cds-radius-full);
  transition: color 0.2s ease;
  cursor: pointer;
  border: 1px solid transparent;
  white-space: nowrap;
  flex-shrink: 0;
  background: transparent;
  overflow: hidden;
}

.v1-pill-tab:not(.active):not([data-selected]):not([data-active]):hover {
  color: var(--cds-txt-primary);
}

.v1-pill-tab.active,
.v1-pill-tab[data-selected],
.v1-pill-tab[data-active] {
  color: var(--cds-txt-primary);
  background-color: var(--cds-white-12);
  cursor: default;
}

/* ============================================================================
   BUTTONS
   ============================================================================ */

.v1-btn-primary {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--cds-radius-md);
  background: linear-gradient(180deg, var(--cds-white-80) 0%, var(--cds-white-70) 100%);
  color: var(--cds-surface-0);
  font-weight: var(--cds-font-weight-book);
  line-height: 1;
  cursor: pointer;
  border: none;
  transition: transform 0.1s ease;
  overflow: hidden;
}

.v1-btn-primary::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.2), rgba(0, 0, 0, 0.2));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
}

.v1-btn-primary:active {
  transform: scale(0.98);
}

.v1-btn-secondary {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--cds-radius-md);
  background: linear-gradient(180deg, var(--cds-white-0) 0%, var(--cds-white-10) 100%);
  color: var(--cds-txt-secondary);
  font-weight: var(--cds-font-weight-book);
  line-height: 1;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
  overflow: hidden;
}

.v1-btn-secondary::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.2), rgba(0, 0, 0, 0.2));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
}

.v1-btn-secondary:hover {
  color: var(--cds-txt-primary);
}

.v1-btn-secondary:active {
  transform: scale(0.98);
}

.v1-btn--sm {
  padding: var(--cds-space-1) var(--cds-space-2);
  border-radius: var(--cds-radius-sm);
}

.v1-btn--md {
  padding: var(--cds-space-2) var(--cds-space-4);
  border-radius: var(--cds-radius-md);
}

.v1-btn--lg {
  padding: var(--cds-space-3) var(--cds-space-6);
  border-radius: var(--cds-radius-md);
}

/* ============================================================================
   BADGE / CHIP
   ============================================================================ */

.v1-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--cds-space-1) var(--cds-space-2);
  border-radius: var(--cds-radius-sm);
  font-size: 12px;
  font-weight: var(--cds-font-weight-bold);
  font-family: var(--cds-font-mono);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  line-height: 1;
  white-space: nowrap;
}

.v1-badge--success {
  background: rgba(48, 164, 108, 0.2);
  color: #30a46c;
}

.v1-badge--error {
  background: rgba(229, 72, 77, 0.2);
  color: #e5484d;
}

.v1-badge--info {
  background: rgba(37, 99, 235, 0.2);
  color: var(--cds-accent-blue);
}

.v1-badge--warning {
  background: rgba(245, 217, 10, 0.2);
  color: var(--cds-accent-yellow);
}

.v1-badge--neutral {
  background: var(--cds-surface-1);
  color: var(--cds-txt-secondary);
}

/* Chip — interactive pill tag (counterpart to Badge) */

.v1-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border-radius: 9999px;
  border: 1px solid transparent;
  background: transparent;
  font-weight: var(--cds-font-weight-bold);
  font-family: var(--cds-font-mono);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background 150ms ease, border-color 150ms ease, color 150ms ease;
}

/* Size: sm — matches toolbar sm (36px, cds-caption-1 typography) */
.v1-chip--sm {
  height: 36px;
  padding: 0 var(--cds-space-3);
  font-size: var(--cds-font-size-13);
}

/* Size: md — matches toolbar md (40px, cds-subheadline typography) */
.v1-chip--md {
  height: 40px;
  padding: 0 var(--cds-space-4);
  font-size: 14px;
}

/* Size: inline — fits inside Input containers */
.v1-chip--inline {
  height: 24px;
  padding: 0 var(--cds-space-2);
  font-size: 11px;
}

.v1-chip__label {
  pointer-events: none;
}

.v1-chip__dismiss {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  padding: 2px;
  transition: background 150ms ease;
  cursor: pointer;
}

.v1-chip__dismiss:hover {
  background: rgba(255, 255, 255, 0.1);
}

/* Variant: success */
.v1-chip--success {
  border-color: rgba(48, 164, 108, 0.2);
  color: #30a46c;
}
.v1-chip--success:hover {
  background: rgba(48, 164, 108, 0.1);
}
.v1-chip--success.v1-chip--toggled {
  background: #30a46c;
  border-color: #30a46c;
  color: #fff;
}

/* Variant: error */
.v1-chip--error {
  border-color: rgba(229, 72, 77, 0.2);
  color: #e5484d;
}
.v1-chip--error:hover {
  background: rgba(229, 72, 77, 0.1);
}
.v1-chip--error.v1-chip--toggled {
  background: #e5484d;
  border-color: #e5484d;
  color: #fff;
}

/* Variant: info */
.v1-chip--info {
  border-color: rgba(37, 99, 235, 0.2);
  color: var(--cds-accent-blue);
}
.v1-chip--info:hover {
  background: rgba(37, 99, 235, 0.1);
}
.v1-chip--info.v1-chip--toggled {
  background: var(--cds-accent-blue);
  border-color: var(--cds-accent-blue);
  color: #fff;
}

/* Variant: warning */
.v1-chip--warning {
  border-color: rgba(245, 217, 10, 0.2);
  color: var(--cds-accent-yellow);
}
.v1-chip--warning:hover {
  background: rgba(245, 217, 10, 0.1);
}
.v1-chip--warning.v1-chip--toggled {
  background: var(--cds-accent-yellow);
  border-color: var(--cds-accent-yellow);
  color: #000;
}

/* Variant: neutral */
.v1-chip--neutral {
  border-color: rgba(255, 255, 255, 0.05);
  color: var(--cds-txt-secondary);
}
.v1-chip--neutral:hover {
  background: rgba(255, 255, 255, 0.05);
}
.v1-chip--neutral.v1-chip--toggled {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.15);
  color: #fff;
}

/* Variant: key — chart legend chip with colored dot prefix */
.v1-chip--key {
  border-color: rgba(255, 255, 255, 0.15);
  color: var(--cds-txt-secondary);
}
.v1-chip--key:hover {
  background: rgba(255, 255, 255, 0.05);
}
.v1-chip--key.v1-chip--toggled {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.1);
  color: var(--cds-txt-primary);
}

.v1-chip__key-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  flex-shrink: 0;
}

/* ============================================================================
   MARKET TIME
   ============================================================================ */

.v1-market-time {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border-radius: 9999px;
  border: 1px solid transparent;
  background: transparent;
  font-family: var(--cds-font-sans);
  font-size: 10px;
  font-weight: 500;
  line-height: 1.4em;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
  color: var(--cds-txt-tertiary);
  transition: background 150ms ease, border-color 150ms ease, color 150ms ease;
}
.v1-market-time--sm,
.v1-market-time--md {
  font-size: 12px;
}
.v1-market-time--static {
  cursor: default;
  border-color: transparent;
}
.v1-market-time--interactive {
  cursor: pointer;
  border-color: rgba(255, 255, 255, 0.05);
}
.v1-market-time--interactive:hover {
  border-color: var(--cds-txt-tertiary);
  color: var(--cds-txt-primary);
}
.v1-market-time--sm {
  height: 36px;
  padding: 0 var(--cds-space-3);
}
.v1-market-time--md {
  height: 40px;
  padding: 0 var(--cds-space-4);
}
.v1-market-time--inline {
  height: 24px;
  padding: 0 var(--cds-space-2);
}

/* ============================================================================
   TYPOGRAPHY (macOS Text Styles - v1 classes)
   ============================================================================ */

/* Large Title - 26/32, Regular (Bold emphasized) */
.v1-large-title {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-26);
  font-weight: var(--cds-font-weight-regular);
  line-height: var(--cds-line-height-32);
  color: var(--cds-txt-primary);
}
.v1-large-title-emphasized {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-26);
  font-weight: var(--cds-font-weight-bold);
  line-height: var(--cds-line-height-32);
  color: var(--cds-txt-primary);
}

/* Title 1 - 22/26, Regular (Bold emphasized) */
.v1-title-1 {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-22);
  font-weight: var(--cds-font-weight-regular);
  line-height: var(--cds-line-height-26);
  color: var(--cds-txt-primary);
}
.v1-title-1-emphasized {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-22);
  font-weight: var(--cds-font-weight-bold);
  line-height: var(--cds-line-height-26);
  color: var(--cds-txt-primary);
}

/* Title 2 - 17/22, Regular (Bold emphasized) - SANS */
.v1-title-2 {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-17);
  font-weight: var(--cds-font-weight-regular);
  line-height: var(--cds-line-height-22);
  color: var(--cds-txt-primary);
}
.v1-title-2-emphasized {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-17);
  font-weight: var(--cds-font-weight-bold);
  line-height: var(--cds-line-height-22);
  color: var(--cds-txt-primary);
}

/* Title 3 - 15/20, Regular (Semibold emphasized) */
.v1-title-3 {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-15);
  font-weight: var(--cds-font-weight-regular);
  line-height: var(--cds-line-height-20);
  color: var(--cds-txt-primary);
}
.v1-title-3-emphasized {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-15);
  font-weight: var(--cds-font-weight-semibold);
  line-height: var(--cds-line-height-20);
  color: var(--cds-txt-primary);
}

/* Headline - 13/16, Bold (Heavy emphasized) */
.v1-headline {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-13);
  font-weight: var(--cds-font-weight-bold);
  line-height: var(--cds-line-height-16);
  color: var(--cds-txt-primary);
}
.v1-headline-emphasized {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-13);
  font-weight: var(--cds-font-weight-heavy);
  line-height: var(--cds-line-height-16);
  color: var(--cds-txt-primary);
}

/* Body - 13/16, Regular (Semibold emphasized) - SANS */
.v1-body {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-13);
  font-weight: var(--cds-font-weight-regular);
  line-height: var(--cds-line-height-16);
  color: var(--cds-txt-primary);
}
.v1-body-emphasized {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-13);
  font-weight: var(--cds-font-weight-semibold);
  line-height: var(--cds-line-height-16);
  color: var(--cds-txt-primary);
}

/* Callout - 12/15, Regular (Semibold emphasized) */
.v1-callout {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-12);
  font-weight: var(--cds-font-weight-regular);
  line-height: var(--cds-line-height-15);
  color: var(--cds-txt-primary);
}
.v1-callout-emphasized {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-12);
  font-weight: var(--cds-font-weight-semibold);
  line-height: var(--cds-line-height-15);
  color: var(--cds-txt-primary);
}

/* Subheadline - 11/14, Regular (Semibold emphasized) */
.v1-subheadline {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-11);
  font-weight: var(--cds-font-weight-regular);
  line-height: var(--cds-line-height-14);
  color: var(--cds-txt-primary);
}
.v1-subheadline-emphasized {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-11);
  font-weight: var(--cds-font-weight-semibold);
  line-height: var(--cds-line-height-14);
  color: var(--cds-txt-primary);
}

/* Footnote - 10/13, Regular (Semibold emphasized) - SANS */
.v1-footnote {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-10);
  font-weight: var(--cds-font-weight-regular);
  line-height: var(--cds-line-height-13);
  color: var(--cds-txt-primary);
}
.v1-footnote-emphasized {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-10);
  font-weight: var(--cds-font-weight-semibold);
  line-height: var(--cds-line-height-13);
  color: var(--cds-txt-primary);
}

/* Caption 1 - 10/13, Regular (Medium emphasized) */
.v1-caption-1 {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-10);
  font-weight: var(--cds-font-weight-regular);
  line-height: var(--cds-line-height-13);
  color: var(--cds-txt-primary);
}
.v1-caption-1-emphasized {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-10);
  font-weight: var(--cds-font-weight-medium);
  line-height: var(--cds-line-height-13);
  color: var(--cds-txt-primary);
}

/* Caption 2 - 10/13, Medium (Semibold emphasized) - SANS */
.v1-caption-2 {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-10);
  font-weight: var(--cds-font-weight-medium);
  line-height: var(--cds-line-height-13);
  color: var(--cds-txt-primary);
}
.v1-caption-2-emphasized {
  font-family: var(--cds-font-sans);
  font-size: var(--cds-font-size-10);
  font-weight: var(--cds-font-weight-semibold);
  line-height: var(--cds-line-height-13);
  color: var(--cds-txt-primary);
}

/* Mono text for numbers/data (uses same font now) */
.v1-mono {
  font-family: var(--cds-font-mono);
}

.v1-mono-bold {
  font-family: var(--cds-font-mono);
  font-weight: var(--cds-font-weight-bold);
}

/* ============================================================================
   AVATAR
   ============================================================================ */

.v1-avatar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
}

/* Size variants */
.v1-avatar--xs {
  width: 24px;
  height: 24px;
  font-size: 10px;
}

.v1-avatar--sm {
  width: 32px;
  height: 32px;
  font-size: 12px;
}

.v1-avatar--md {
  width: 40px;
  height: 40px;
  font-size: 14px;
}

.v1-avatar--lg {
  width: 48px;
  height: 48px;
  font-size: 16px;
}

.v1-avatar--xl {
  width: 64px;
  height: 64px;
  font-size: 20px;
}

/* Style variants */
.v1-avatar--circle {
  border-radius: var(--cds-radius-full);
}

.v1-avatar--rounded {
  border-radius: var(--cds-radius-md);
}

/* Border variant */
.v1-avatar--bordered {
  border: 2px solid var(--cds-white-5);
}

/* Background utility class for avatar */
.cds-bg-avatar-bg {
  background-color: var(--cds-avatar-bg);
}

/* ============================================================================
   NAV TAB (Sidebar navigation)
   ============================================================================ */

.v1-nav-tab {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  color: var(--cds-txt-secondary);
}

.v1-nav-tab:not(.active):hover {
  color: var(--cds-txt-primary);
  background-color: var(--cds-white-10);
}

.v1-nav-tab.active {
  color: white;
  background-color: var(--cds-white-12);
  cursor: default;
}

.v1-nav-tab--chat-bubble {
  border-radius: 0;
  clip-path: path('M24 4C35.046 4 44 12.954 44 24C44 35.046 35.046 44 24 44C21.2 44 18.5 43.4 16.1 42.2L4 46L7.8 33.9C6.6 31.5 6 28.8 6 26C6 14.2 14.2 4 24 4Z');
  width: 48px;
  height: 48px;
}

.v1-nav-tab--chat-bubble:not(.active):hover {
  background-color: var(--cds-white-10);
}

.v1-nav-tab--chat-bubble.active {
  background-color: var(--cds-white-12);
}

/* ============================================================================
   CANTRIPS - Visual Effects
   ============================================================================

   Cantrips are reusable visual effects that can be applied to any element.
   They provide consistent interaction feedback across the design system.

   Usage: Import cantrip() from @/lib/cantrip and apply the returned class.
   Some cantrips require a companion hook for JavaScript behavior.

   Example:
     import { cantrip } from "@/lib/cantrip"
     import { useInteractiveShimmer } from "@/hooks/useInteractiveShimmer"

     function MyComponent() {
       const ref = useInteractiveShimmer<HTMLDivElement>()
       return <div ref={ref} className={cantrip("interactive-shimmer")}>...</div>
     }
*/

/**
 * Interactive Shimmer
 *
 * A spotlight glow effect that follows the cursor, with a conic gradient border.
 * Creates a premium, interactive feel for hover states.
 *
 * Requirements:
 * - Element needs position: relative (applied by the class)
 * - Use useInteractiveShimmer() hook to set --x, --y, --angle CSS vars
 *
 * Semantic usage:
 * - Interactive elements: buttons, cards, tabs, nav items
 * - Indicates interactivity and draws attention on hover
 */
.cantrip-interactive-shimmer {
  position: relative;
  overflow: hidden;
}

/* Spotlight glow - radial gradient at cursor position */
/* Glow opacity set via --glow-opacity from useInteractiveShimmer hook */
/* Noise texture overlay is created by the hook as a separate element at z-index: 3 */
.cantrip-interactive-shimmer::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      var(--orb-width, 90%) var(--orb-height, 54%) ellipse at var(--x, 50%) var(--y, 50%),
      rgb(255 255 255 / var(--glow-opacity, 0.1)),
      transparent
    );
  background-size: 100% 100%;
  opacity: 0;
  transition: opacity 400ms ease;
  pointer-events: none;
  border-radius: inherit;
  z-index: 0;
}

.cantrip-interactive-shimmer:hover::before {
  opacity: 1;
  transition: opacity 200ms ease;
}

/* Spotlight border - conic gradient that follows cursor angle */
/* z-index: 2 ensures border renders above card content (z-index: 1) */
.cantrip-interactive-shimmer::after {
  content: '';
  position: absolute;
  inset: 0;
  background: conic-gradient(
    from var(--angle, 0deg) at 50% 50%,
    transparent 0deg,
    var(--cds-white-10) 60deg,
    var(--cds-white-15) 120deg,
    var(--cds-white-10) 180deg,
    transparent 240deg
  );
  opacity: 0;
  transition: opacity 400ms ease;
  pointer-events: none;
  border-radius: inherit;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  padding: 1px;
  z-index: 2;
}

.cantrip-interactive-shimmer:hover::after {
  opacity: 1;
  transition: opacity 200ms ease;
}

/* Ensure children are above the shimmer pseudo-elements */
.cantrip-interactive-shimmer > * {
  position: relative;
  z-index: 1;
}

/* Reserved for future noise texture scaling on high-DPI screens */

/**
 * Glow
 *
 * A saturated halo with brightness boost behind the element, contrast-reduced
 * to prevent white content from blowing out.
 * The element itself gets brightness(1.4); a sibling backdrop (injected by
 * useGlow hook) provides blur(8px) + brightness(1.3) + saturate(2.5) + contrast(0.6).
 *
 * Requirements:
 * - Use useGlow() hook to inject the blurred backdrop behind the element
 * - Element should have a visible background for the halo to be visible
 *
 * Semantic usage:
 * - Highlighted or featured elements that need to stand out
 * - Status indicators, active states, important CTAs
 */
.cantrip-glow {
  position: relative;
  z-index: 1;
  filter: brightness(1.4);
}

/**
 * Drift
 *
 * Cursor-tracking positional shift with tanh falloff and dynamic shadow.
 * The useDrift hook handles all JS behavior (translate + box-shadow);
 * the CSS class provides the return-to-rest transition.
 *
 * Semantic usage:
 * - Cards and panels that should feel physically responsive
 * - Draggable elements to hint at interactivity
 */
.cantrip-drift {
  transition: transform 0.15s ease-out, box-shadow 0.2s ease-out;
}

/**
 * Color Fill
 *
 * Animated gradient mesh background with fully desaturated, soft-light blended
 * content floating above. The useColorFill hook injects a WebGL canvas (or CSS
 * fallback) behind the card content.
 *
 * Requirements:
 * - Use useColorFill() hook to inject the gradient canvas
 * - Works best on .card elements with visible content
 *
 * Semantic usage:
 * - Featured or highlighted cards that need dramatic visual emphasis
 * - Status-aware cards (green = positive, red = negative, blue = neutral)
 */
.cantrip-color-fill {
  position: relative;
  overflow: hidden;
}

/* Content floats above the gradient with color-dodge blend.
   Text forced to 70% white; images are cloned above the blend layer by the hook.
   The [aria-hidden] exclusion preserves the injected gradient canvas in full color.
   Transitions are driven by [data-color-fill-active] set by the hook. */
.cantrip-color-fill > *:not([aria-hidden]) {
  position: relative;
  z-index: 1;
  transition: filter 500ms ease, color 500ms ease;
}

.cantrip-color-fill[data-color-fill-active] > *:not([aria-hidden]) {
  color: rgba(255, 255, 255, 0.7);
  filter: grayscale(1) brightness(1.4) contrast(0.95);
  mix-blend-mode: color-dodge;
}

/* ============================================================================
   SCROLL SPACER
   ============================================================================ */

.v1-scroll-spacer {
  height: 40px;
  width: 100%;
  flex-shrink: 0;
}

/* ============================================================================
   PROSE (for markdown content)
   ============================================================================ */

.v1-prose {
  color: var(--cds-txt-secondary);
  line-height: 1.75;
}

.v1-prose > *:first-child {
  margin-top: 0;
}

.v1-prose h1 {
  font-size: 1.75rem;
  font-weight: var(--cds-font-weight-medium);
  margin-bottom: 1.25rem;
  margin-top: 2.5rem;
  color: var(--cds-txt-primary);
  letter-spacing: -0.025em;
  line-height: 1.3;
}

.v1-prose h2 {
  font-size: 1.375rem;
  font-weight: var(--cds-font-weight-medium);
  margin-bottom: 1rem;
  margin-top: 2rem;
  color: var(--cds-txt-primary);
  letter-spacing: -0.02em;
  line-height: 1.4;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--cds-white-10);
}

.v1-prose h3 {
  font-size: 1.125rem;
  font-weight: var(--cds-font-weight-medium);
  margin-bottom: 0.75rem;
  margin-top: 1.5rem;
  color: var(--cds-txt-primary);
  line-height: 1.4;
}

.v1-prose h4 {
  font-size: 1rem;
  font-weight: var(--cds-font-weight-medium);
  margin-bottom: 0.5rem;
  margin-top: 1.25rem;
  color: var(--cds-txt-secondary);
  line-height: 1.4;
}

.v1-prose p {
  margin-bottom: 1rem;
  font-family: var(--cds-font-sans);
  font-size: 14px;
  font-weight: 400;
  line-height: 1.5;
  color: var(--cds-txt-secondary);
}

.v1-prose ul,
.v1-prose ol {
  margin-left: 1.25rem;
  margin-bottom: 1.25rem;
  padding-left: 0.5rem;
}

.v1-prose ul {
  list-style-type: disc;
}

.v1-prose ol {
  list-style-type: decimal;
}

.v1-prose li {
  margin-bottom: 0.5rem;
  font-family: var(--cds-font-sans);
  font-size: 14px;
  font-weight: 400;
  line-height: 1.5;
  color: var(--cds-txt-secondary);
  padding-left: 0.25rem;
}

.v1-prose li::marker {
  color: var(--cds-txt-tertiary);
}

.v1-prose li > ul,
.v1-prose li > ol {
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
}

.v1-prose table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin-top: 1rem;
  margin-bottom: 1.5rem;
  font-size: 0.875rem;
  border-radius: var(--cds-radius-lg);
  overflow: hidden;
  border: 1px solid var(--cds-white-10);
}

.v1-prose thead {
  background-color: var(--cds-surface-1);
}

.v1-prose th {
  padding: 0.875rem 1rem;
  text-align: left;
  font-weight: var(--cds-font-weight-medium);
  color: var(--cds-txt-primary);
  border-bottom: 2px solid var(--cds-white-10);
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.v1-prose td {
  padding: 0.75rem 1rem;
  text-align: left;
  color: var(--cds-txt-secondary);
  border-bottom: 1px solid var(--cds-white-5);
}

.v1-prose tbody tr:last-child td {
  border-bottom: none;
}

.v1-prose tbody tr:hover {
  background-color: var(--cds-surface-1);
}

.v1-prose tbody tr:nth-of-type(even) {
  background-color: var(--cds-surface-2);
}

.v1-prose tbody tr:nth-of-type(even):hover {
  background-color: var(--cds-surface-1);
}

.v1-prose code {
  background-color: var(--cds-surface-1);
  padding: 0.2rem 0.4rem;
  border-radius: var(--cds-radius-sm);
  font-size: 0.85em;
  font-family: var(--cds-font-mono);
  color: var(--cds-accent-blue);
  font-weight: var(--cds-font-weight-book);
}

.v1-prose pre {
  background-color: var(--cds-surface-0);
  padding: 1.25rem;
  border-radius: var(--cds-radius-lg);
  overflow: auto;
  margin-top: 1rem;
  margin-bottom: 1.5rem;
  border: 1px solid var(--cds-white-10);
}

.v1-prose pre code {
  background-color: transparent;
  padding: 0;
  color: var(--cds-txt-primary);
  font-size: 0.875rem;
  font-weight: var(--cds-font-weight-book);
}

.v1-prose blockquote {
  border-left: 4px solid var(--cds-accent-blue);
  background-color: rgba(37, 99, 235, 0.1);
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  padding-top: 1rem;
  padding-bottom: 1rem;
  margin-top: 1.25rem;
  margin-bottom: 1.25rem;
  border-radius: 0 var(--cds-radius-md) var(--cds-radius-md) 0;
}

.v1-prose blockquote p {
  color: var(--cds-txt-primary);
  font-style: italic;
  margin: 0;
}

.v1-prose hr {
  border: none;
  height: 1px;
  background: linear-gradient(to right, transparent, var(--cds-white-10), transparent);
  margin-top: 2rem;
  margin-bottom: 2rem;
}

.v1-prose strong {
  font-weight: var(--cds-font-weight-medium);
  color: var(--cds-txt-primary);
}

.v1-prose em {
  font-style: italic;
  color: var(--cds-txt-secondary);
}

.v1-prose a {
  color: var(--cds-accent-blue);
  text-decoration: none;
  font-weight: var(--cds-font-weight-book);
  transition: color 0.15s ease;
}

.v1-prose a:hover {
  color: var(--cds-txt-primary);
  text-decoration: underline;
}

.v1-prose img {
  max-width: 100%;
  height: auto;
  border-radius: var(--cds-radius-md);
  margin-top: 1rem;
  margin-bottom: 1rem;
}

/* ============================================================================
   COMMAND PALETTE SHEEN EFFECT
   ============================================================================ */

.cp-item-sheen {
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  background: linear-gradient(
    120deg,
    transparent 0%,
    transparent 40%,
    rgba(255, 255, 255, 0.04) 50%,
    transparent 60%,
    transparent 100%
  );
  background-size: 200% 100%;
  background-position: 100% 0;
  opacity: 0;
  transition: opacity 0.15s ease;
}

.cp-item-active .cp-item-sheen {
  opacity: 1;
  background-position: -100% 0;
  transition:
    background-position 0.5s ease,
    opacity 0.15s ease;
}

/* ============================================================================
   COMMAND PALETTE WEBGL SHADOW CANVAS
   ============================================================================ */

.cp-shadow-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 1;
}

/* Modal wrapper - provides z-index layering above canvas */
.cp-modal-wrapper {
  position: relative;
  width: 600px;
  max-width: 90%;
  overflow: visible;
  min-height: 100%;
  z-index: 2;
}

/* Modal with backdrop blur - matches pro-prototype styling */
.cp-modal {
  position: relative;
  width: 100%;
  border-radius: 16px;
  z-index: 20;
  transform: translateZ(0);
  background: rgba(12, 13, 13, 0.65);
  -webkit-backdrop-filter: blur(40px) saturate(180%);
  backdrop-filter: blur(40px) saturate(180%);
}

/* ============================================================================
   DESIGN SYSTEM LAYOUT PREVIEWS
   ============================================================================ */

.layout-preview-container {
  width: 100%;
  height: 500px;
  position: relative;
  overflow: hidden;
  background-color: var(--cds-surface-0);
  border-radius: var(--cds-radius-lg);
  border: 1px solid var(--cds-white-10);
}

.layout-preview-inner {
  /* Natural dimensions of the layout - scaling handled by ScaledPreview component */
  width: 1440px;
  height: 900px;
  position: relative;
  background-color: var(--cds-surface-0);
}

/* Override fixed positioning for preview context */
.layout-preview-inner .v1-sidebar {
  position: absolute;
}

.layout-preview-inner .v1-sub-nav {
  position: absolute;
}

.layout-preview-inner .v1-right-panel {
  position: absolute;
}

/* Override fixed positioning for component table previews */
.component-preview-contain {
  position: relative;
}

.component-preview-contain .v1-sidebar {
  position: absolute;
}

.component-preview-contain .v1-sub-nav {
  position: absolute;
}

.component-preview-contain .v1-right-panel {
  position: absolute;
}

/* Main content area styling for previews */
.layout-preview-main {
  position: absolute;
  top: var(--cds-layout-gap);
  bottom: var(--cds-layout-gap);
  right: var(--cds-layout-gap);
  background-color: var(--cds-surface-0);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--cds-radius-lg);
  border: 1px dashed var(--cds-white-10);
}

/* With both subnav and panel */
.layout-preview-main.with-subnav.with-panel {
  left: calc(var(--cds-sidebar-width) + var(--cds-layout-gap) + var(--cds-subnav-width) + var(--cds-layout-gap));
  right: calc(var(--cds-layout-gap) + var(--cds-right-panel-width) + var(--cds-layout-gap));
}

/* With subnav only (no panel) */
.layout-preview-main.with-subnav:not(.with-panel) {
  left: calc(var(--cds-sidebar-width) + var(--cds-layout-gap) + var(--cds-subnav-width) + var(--cds-layout-gap));
}

/* With panel only (no subnav) */
.layout-preview-main.no-subnav.with-panel {
  left: calc(var(--cds-sidebar-width) + var(--cds-layout-gap));
  right: calc(var(--cds-layout-gap) + var(--cds-right-panel-width) + var(--cds-layout-gap));
}

/* No subnav, no panel - consistent with main layout */
.layout-preview-main.no-subnav:not(.with-panel) {
  left: calc(var(--cds-sidebar-width) + var(--cds-layout-gap));
}

.layout-preview-main-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

/* ============================================================================
   MODAL (Full-page overlay)
   ============================================================================ */

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--cds-z-modal);
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.modal-content {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: var(--cds-z-modal-content);
  background-color: var(--cds-surface-1);
  border-radius: var(--cds-radius-xl);
  border: 1px solid var(--cds-white-10);
  box-shadow:
    0 25px 50px -12px rgba(0, 0, 0, 0.5),
    0 0 0 1px rgba(255, 255, 255, 0.05) inset;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* Preview mode styling for component library */
.modal-content.modal-preview {
  position: relative;
  transform: none;
  top: auto;
  left: auto;
}

.modal-close {
  position: absolute;
  top: var(--cds-space-4);
  right: var(--cds-space-4);
  z-index: var(--cds-z-raised);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--cds-radius-md);
  background: transparent;
  border: none;
  color: var(--cds-txt-tertiary);
  cursor: pointer;
  transition: all 0.15s ease;
}

.modal-close:hover {
  background-color: var(--cds-white-10);
  color: var(--cds-txt-primary);
}

.modal-close:active {
  transform: scale(0.95);
}

.modal-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: var(--cds-space-6);
}

/* ============================================================================
   CHART COMPONENTS
   ============================================================================ */

/* Vertical Bar Chart */
.v1-bar-chart {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.v1-bar-chart-container {
  flex: 1;
  display: flex;
  align-items: stretch;
  gap: var(--cds-space-2);
  padding: var(--cds-space-2) 0;
}

.v1-bar-chart-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--cds-space-2);
  min-width: 0;
}

.v1-bar-chart-bar-wrapper {
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  position: relative;
}

.v1-bar-chart-bar {
  width: 100%;
  max-width: 48px;
  min-height: 4px;
  border-radius: var(--cds-radius-sm) var(--cds-radius-sm) 0 0;
}

.v1-bar-chart-value {
  font-size: 10px;
  font-family: var(--cds-font-mono);
  color: var(--cds-txt-secondary);
  margin-bottom: var(--cds-space-1);
}

.v1-bar-chart-label {
  font-size: 12px;
  color: var(--cds-txt-tertiary);
  text-align: center;
}

/* Line Chart */
.v1-line-chart {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.v1-line-chart-svg {
  flex: 1;
  width: 100%;
  min-height: 50px;
}

.v1-line-chart-labels {
  display: flex;
  justify-content: space-between;
  padding: var(--cds-space-2) var(--cds-space-3) 0;
}

.v1-line-chart-label {
  font-size: 12px;
  color: var(--cds-txt-tertiary);
}

/* Intraday Chart */
.cds-intraday-chart {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.cds-intraday-chart-svg {
  flex: 1;
  width: 100%;
  min-height: 50px;
}

/* Area Chart */
.v1-area-chart {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.v1-area-chart-svg {
  flex: 1;
  width: 100%;
  min-height: 150px;
}

.v1-area-chart-labels {
  display: flex;
  justify-content: space-between;
  padding: var(--cds-space-2) var(--cds-space-3) 0;
}

.v1-area-chart-label {
  font-size: 12px;
  color: var(--cds-txt-tertiary);
}

/* ============================================================================
   TICKER ANIMATION
   ============================================================================ */

@keyframes ticker-scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.ticker-animate {
  will-change: transform;
}

/* Pause animation on hover for any ticker row */
.ticker-animate:hover {
  animation-play-state: paused;
}

/* ============================================================================
   CDS ANIMATIONS
   ============================================================================ */

/**
 * Materialize Animation
 *
 * Entrance animation that makes objects appear to materialize into existence.
 * Combines scale, opacity, and blur for a smooth, organic appearance.
 *
 * Properties:
 * - Scale: 0 → 1 (grows from origin point)
 * - Opacity: 0 → 1 (fades in)
 * - Blur: 10px → 0 (comes into focus)
 *
 * Usage:
 * - Apply to elements that enter the DOM (modals, tooltips, dropdowns)
 * - Use with motion.dev for programmatic control
 * - GPU-accelerated properties only (transform, opacity, filter)
 */

@keyframes cds-materialize-in {
  from {
    opacity: 0;
    transform: scale(0);
    filter: blur(10px);
  }
  to {
    opacity: 1;
    transform: scale(1);
    filter: blur(0);
  }
}

@keyframes cds-materialize-out {
  from {
    opacity: 1;
    transform: scale(1);
    filter: blur(0);
  }
  to {
    opacity: 0;
    transform: scale(0);
    filter: blur(10px);
  }
}

.cds-materialize-in {
  animation: cds-materialize-in 300ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.cds-materialize-out {
  animation: cds-materialize-out 200ms cubic-bezier(0.7, 0, 0.84, 0) forwards;
}

/* Performance optimization */
.cds-materialize-in,
.cds-materialize-out {
  will-change: transform, opacity, filter;
}

/* Respect reduced motion preferences */
@media (prefers-reduced-motion: reduce) {
  .cds-materialize-in,
  .cds-materialize-out {
    animation-duration: 0.01ms !important;
    filter: none !important;
  }

  @keyframes cds-materialize-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes cds-materialize-out {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }
}

/* Origin-specific materialize animations
   Apply transform-origin to scale from specific anchor points */

.cds-materialize-top-left {
  animation: cds-materialize-in 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  transform-origin: top left;
}

.cds-materialize-top-center {
  animation: cds-materialize-in 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  transform-origin: top center;
}

.cds-materialize-top-right {
  animation: cds-materialize-in 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  transform-origin: top right;
}

.cds-materialize-center-left {
  animation: cds-materialize-in 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  transform-origin: center left;
}

.cds-materialize-center {
  animation: cds-materialize-in 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  transform-origin: center center;
}

.cds-materialize-center-right {
  animation: cds-materialize-in 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  transform-origin: center right;
}

.cds-materialize-bottom-left {
  animation: cds-materialize-in 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  transform-origin: bottom left;
}

.cds-materialize-bottom-center {
  animation: cds-materialize-in 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  transform-origin: bottom center;
}

.cds-materialize-bottom-right {
  animation: cds-materialize-in 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  transform-origin: bottom right;
}

/* Performance optimization for all origin variants */
.cds-materialize-top-left,
.cds-materialize-top-center,
.cds-materialize-top-right,
.cds-materialize-center-left,
.cds-materialize-center,
.cds-materialize-center-right,
.cds-materialize-bottom-left,
.cds-materialize-bottom-center,
.cds-materialize-bottom-right {
  will-change: transform, opacity, filter;
}

/**
 * Marquee Scroll Animation
 *
 * Horizontal scrolling animation for text that overflows its container.
 * Text stays on one line and scrolls continuously on hover, smoothly returning when unhovered.
 *
 * Properties:
 * - Transform: translateX(0) → translateX(-distance) (scrolls left)
 * - Duration: Calculated based on character count (250ms per character) + 2s for ramp-up
 * - Timing: Two-phase (ease-in 2s, then constant speed until end)
 * - Unhover: Smooth 800ms transition back to start position
 *
 * Usage:
 * - Apply .cds-marquee-scroll to text element
 * - Animation controlled via Web Animations API (not CSS)
 * - Requires data-text attribute with same content for visual continuity
 *
 * Use Cases:
 * - Sidebar navigation items with long titles
 * - Table cells with truncated text
 * - Tags or labels in constrained spaces
 * - Any single-line text that must remain readable
 */

.cds-marquee-scroll {
  position: relative;
  display: inline-block;
  white-space: nowrap;
  will-change: transform;
}

/* Only show duplicate text when overflowing */
.cds-marquee-scroll--overflow::after {
  content: attr(data-text);
  padding-left: 5em;
}

/* ============================================================================
   MOBILE BOTTOM NAVIGATION
   ============================================================================ */

/**
 * Bottom Navigation Bar for Mobile (<768px)
 *
 * Replaces the left sidebar on mobile viewports.
 * Fixed to bottom of screen with iOS safe area support.
 * No logo, main nav items centered, overflow items in dropdown.
 */

.v1-bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: var(--cds-bottom-nav-height);
  padding-bottom: env(safe-area-inset-bottom, 0);
  background-color: rgba(12, 13, 13, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-top: 1px solid var(--cds-white-5);
  display: flex;
  align-items: center;
  justify-content: space-around;
  z-index: var(--cds-z-sidebar);
}

.v1-bottom-nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--cds-space-2);
  color: var(--cds-txt-tertiary);
  background: transparent;
  border: none;
  cursor: pointer;
  min-width: 64px;
}

.v1-bottom-nav-item:hover,
.v1-bottom-nav-item:focus {
  color: var(--cds-txt-secondary);
}

.v1-bottom-nav-item.active {
  color: var(--cds-txt-primary);
}

.v1-bottom-nav-item svg {
  width: 24px;
  height: 24px;
}

.v1-bottom-nav-label {
  font-size: 10px;
  margin-top: 2px;
  font-family: var(--cds-font-sans);
}

/* Mobile layout adjustments */
@media (max-width: 767px) {
  /* Hide desktop sidebar on mobile */
  .v1-sidebar {
    display: none;
  }

  /* Adjust main content for mobile */
  .v1-main-content {
    margin-left: 0;
    width: 100%;
    padding-bottom: calc(var(--cds-bottom-nav-height) + env(safe-area-inset-bottom, 0));
  }

  .v1-main-content.no-subnav {
    margin-left: 0;
    width: 100%;
  }

  .v1-main-content.with-right-panel {
    margin-right: 0;
    width: 100%;
  }

  .v1-main-content.no-subnav.with-right-panel {
    width: 100%;
  }
}

/* ============================================================================
   MOBILE SUBNAV
   ============================================================================ */

/**
 * Mobile SubNav Behavior (<768px)
 *
 * On mobile, the SubNav transforms into:
 * - Collapsed: Small button fixed in top-left corner (below safe area)
 * - Expanded: Fullscreen overlay with close (X) button
 *
 * Controlled via .v1-sub-nav-mobile class added by React component.
 */

.v1-sub-nav-mobile {
  /* Override ALL desktop positioning */
  position: fixed !important;
  top: calc(var(--cds-layout-gap) + env(safe-area-inset-top, 0)) !important;
  left: var(--cds-layout-gap) !important;
  bottom: auto !important;
  right: auto !important;
  /* z-index 35 keeps it below modal (z-50) and backdrop (z-40) */
  z-index: var(--cds-z-subnav) !important;
  /* More visible background for mobile */
  background-color: var(--cds-surface-1) !important;
}

/* Collapsed state - small button with visible background */
.v1-sub-nav-mobile.collapsed {
  width: 44px !important;
  height: 44px !important;
  border-radius: 22px !important;
  /* Glass effect for collapsed button */
  background-color: rgba(30, 30, 30, 0.9) !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1) !important;
}

/* Expanded state - overlay with padding from edges */
.v1-sub-nav-mobile.expanded {
  top: calc(var(--cds-layout-gap) + env(safe-area-inset-top, 0)) !important;
  left: var(--cds-layout-gap) !important;
  right: var(--cds-layout-gap) !important;
  bottom: calc(var(--cds-layout-gap) + var(--cds-bottom-nav-height) + env(safe-area-inset-bottom, 0)) !important;
  width: auto !important;
  height: auto !important;
  border-radius: var(--cds-radius-lg) !important;
  /* Higher than collapsed but still below modal backdrop (z-40) */
  z-index: 38 !important;
}

/* Remove gradient border on mobile expanded */
.v1-sub-nav-mobile.expanded::before {
  display: none;
}

/* ============================================================================
   HERO STAT TAKEAWAY — Container Query
   ============================================================================ */

/**
 * Switches from stacked (column) to side-by-side (row) layout based on the
 * component's own container width, not the viewport. This lets the template
 * respond correctly when rendered at variable widths in cards, panels, or
 * the design system preview.
 *
 * Two breakpoints control layout progression:
 *   - Below 500px: stacked column, compact padding, smaller headline
 *   - 500px+: side-by-side row, full padding, full headline
 *
 * flex and flex-direction are owned here (not Tailwind utilities) so the
 * @container rule can override without specificity conflicts.
 */
.hero-stat-takeaway {
  display: flex;
  flex-direction: column;
  padding: 1.25rem;
  gap: 1.25rem;
}

.hero-stat-takeaway .cds-title-1 {
  font-size: 1.25rem;
  line-height: 1.3;
}

@container (min-width: 500px) {
  .hero-stat-takeaway {
    flex-direction: row;
    padding: 2rem;
    gap: 2rem;
  }
  .hero-stat-takeaway .cds-title-1 {
    font-size: revert;
    line-height: revert;
  }
  .hero-stat-takeaway__left {
    flex: 1;
    min-width: 140px;
  }
  .hero-stat-takeaway__right {
    flex-shrink: 0;
  }
}
`
