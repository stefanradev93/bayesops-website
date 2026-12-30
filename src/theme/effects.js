// Match the md layout, excluding touch-only devices even in landscape.
export const desktopVisuals = '@media (min-width: 900px) and (any-pointer: fine)'
export const pageMotion = `${desktopVisuals} and (prefers-reduced-motion: no-preference)`
export const desktopOnlySx = { display: 'none', [desktopVisuals]: { display: 'block' } }

export const neonIconFilter = 'drop-shadow(0 0 5px color-mix(in srgb, var(--mui-palette-primary-main) 60%, transparent))'
export const neonBoxShadow = '0 0 0 1px color-mix(in srgb, var(--mui-palette-primary-main) 45%, transparent), 0 0 16px color-mix(in srgb, var(--mui-palette-primary-main) 23%, transparent), 0 0 28px color-mix(in srgb, var(--mui-palette-secondary-main) 13%, transparent)'

export const linkHoverSx = {
  transition: 'color .18s ease',
  '&:hover, &:focus-visible': { color: 'var(--mui-palette-primary-main)' },
}
