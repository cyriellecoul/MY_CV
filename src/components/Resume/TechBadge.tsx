import { getTechColor, getTechLightBackground } from '@/data/tech-registry'

interface TechBadgeProps {
  tech: string
  /** Override color. If not provided, resolved from tech-registry. */
  color?: string
  /** Highlight this badge as featured/important */
  featured?: boolean
  size?: 'default' | 'compact'
}

/**
 * Returns relative luminance of a hex color (0 = black, 1 = white).
 * Based on WCAG 2.0 formula: https://www.w3.org/TR/WCAG20/#relativeluminancedef
 */
function getLuminance(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255

  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
}

/**
 * Lighten a hex color by mixing it with white.
 * amount: 0 = no change, 1 = fully white
 */
function lightenColor(hex: string, amount: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)

  const lr = Math.round(r + (255 - r) * amount)
  const lg = Math.round(g + (255 - g) * amount)
  const lb = Math.round(b + (255 - b) * amount)

  return `#${lr.toString(16).padStart(2, '0')}${lg.toString(16).padStart(2, '0')}${lb.toString(16).padStart(2, '0')}`
}

/**
 * Ensures a color has enough luminance to be readable on dark backgrounds.
 * Progressively lightens dark colors until they reach an acceptable level.
 */
function ensureDarkModeReadable(hex: string): string {
  let color = hex
  let luminance = getLuminance(color)

  // Target: luminance > 0.25 ensures good readability on dark backgrounds
  let step = 0
  while (luminance < 0.25 && step < 10) {
    color = lightenColor(color, 0.2)
    luminance = getLuminance(color)
    step++
  }

  return color
}

/** Threshold above which a color is considered "light" and needs darker text. */
const LUMINANCE_THRESHOLD = 0.4

export function TechBadge({ tech, color: colorOverride, featured, size = 'default' }: TechBadgeProps) {
  const color = colorOverride ?? getTechColor(tech)
  const isLight = getLuminance(color) > LUMINANCE_THRESHOLD
  const darkModeColor = ensureDarkModeReadable(color)
  const sizeClassName =
    size === 'compact'
      ? 'max-w-full whitespace-normal px-2 py-1 text-xs leading-tight'
      : 'px-3 py-2 text-base'
  const featuredSizeClassName = size === 'compact' ? 'text-xs' : 'text-lg'

  return (
    <>
      {/* Light mode */}
      <span
        className={`${sizeClassName} rounded font-medium dark:hidden relative inline-block`}
        style={{
          backgroundColor: getTechLightBackground(tech) ?? `${color}20`,
          color: isLight ? '#374151' : color,
        }}
      >
        {tech}
        {featured && <span className={`absolute -top-2 -right-2 ${featuredSizeClassName}`}>📌</span>}
      </span>
      {/* Dark mode */}
      <span
        className={`${sizeClassName} rounded font-medium hidden dark:inline relative`}
        style={{
          backgroundColor: `${darkModeColor}20`,
          color: darkModeColor,
        }}
      >
        {tech}
        {featured && <span className={`absolute -top-2 -right-2 ${featuredSizeClassName}`}>📌</span>}
      </span>
    </>
  )
}
