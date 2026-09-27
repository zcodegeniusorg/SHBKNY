import tokens from './tokens.json' with { type: 'json' }

export type DesignTokens = typeof tokens
export type ShkColor = keyof DesignTokens['colors']
export type ShkSpace = keyof DesignTokens['spacing']
export type ShkRadius = keyof DesignTokens['radius']
export type ShkFontSize = keyof DesignTokens['typography']['size']
export type ShkFontWeight = keyof DesignTokens['typography']['weight']

export const colors = tokens.colors
export const typography = tokens.typography
export const spacing = tokens.spacing
export const radius = tokens.radius
export const shadow = tokens.shadow
export const breakpoints = tokens.breakpoints
export const zIndex = tokens.zIndex
export const duration = tokens.duration
export const container = tokens.container

/** Resolve a named color (e.g. `primary-hover`) to its CSS variable. */
export function colorValue(name: ShkColor): string {
  return colors[name]!
}

export function toCssVar(name: ShkColor): string {
  return `var(--shk-color-${name})`
}

export default tokens