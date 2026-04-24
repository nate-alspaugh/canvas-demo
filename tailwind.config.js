import {
  surfaceColors,
  textColors,
  accentColors,
  whiteAlphaScale,
  cardTokens,
  inputTokens,
  borderTokens,
  spacingTokens,
  radiusTokens,
  typographyTokens,
  textStyles,
  shadowTokens,
  zIndexTokens,
} from './src/design-system/cds-theme.ts'

function colorsFromTokens(tokens) {
  return Object.fromEntries(
    tokens.map((t) => [t.name, `var(${t.cssVar})`])
  )
}

function whiteAlphaFromTokens(tokens) {
  const scale = {}
  for (const t of tokens) {
    const match = t.name.match(/white-alpha-(.+)/)
    if (match) scale[match[1]] = `var(${t.cssVar})`
  }
  return { "white-alpha": scale }
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ...colorsFromTokens(surfaceColors),
        ...colorsFromTokens(cardTokens.filter(t => t.name.startsWith('card-bg'))),
        ...colorsFromTokens(inputTokens.filter(t => t.name === 'input-bg')),
        "border-default": `var(${borderTokens.find(t => t.name === 'border-default')?.cssVar})`,
        "border-subtle": `var(${borderTokens.find(t => t.name === 'border-subtle')?.cssVar})`,
        ...colorsFromTokens(textColors),
        ...colorsFromTokens(accentColors),
        ...whiteAlphaFromTokens(whiteAlphaScale),
      },
      fontWeight: Object.fromEntries(
        Object.entries(typographyTokens.fontWeights).map(
          ([name, value]) => [name, String(value)]
        )
      ),
      fontFamily: {
        sans: typographyTokens.fontFamilies.sans.split(', '),
        ui: typographyTokens.fontFamilies.ui.split(', '),
        mono: typographyTokens.fontFamilies.mono.split(', '),
        pixel: typographyTokens.fontFamilies.pixel.split(', '),
      },
      fontSize: Object.fromEntries(
        Object.entries(textStyles).map(
          ([key, style]) => [key, [style.fontSize, { lineHeight: style.lineHeight }]]
        )
      ),
      spacing: {
        ...Object.fromEntries(
          spacingTokens.map((t) => {
            const key = t.name.replace('space-', '').replace('-', '.')
            return [key, t.value]
          })
        ),
        sidebar: "72px",
        subnav: "288px",
        "right-panel": "320px",
      },
      borderRadius: Object.fromEntries(
        radiusTokens.map((t) => {
          const key = t.name.replace('radius-', '')
          return [key, t.value]
        })
      ),
      boxShadow: Object.fromEntries(
        shadowTokens.map((t) => {
          const key = t.name.replace('shadow-', '')
          return [key, `var(${t.cssVar})`]
        })
      ),
      zIndex: Object.fromEntries(
        zIndexTokens.map((t) => {
          const key = t.name.replace('z-', '')
          return [key, `var(${t.cssVar})`]
        })
      ),
      backdropBlur: {
        card: "200px",
      },
    },
  },
  plugins: [],
}
