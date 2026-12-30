export const dynamic = 'force-static'

const viridis = ['#440154', '#3B528B', '#21918C', '#5DC963', '#FDE725']
const peaks = [
  { x: -1.8, y: -1.6, height: 1.35, width: .75 },
  { x: 1.8, y: -1.2, height: 1.1, width: .9 },
  { x: -.5, y: 2.1, height: 1.25, width: .95 },
]

const density = (x, y) => peaks.reduce((sum, peak) =>
  sum + peak.height * Math.exp(-((x - peak.x) ** 2 + (y - peak.y) ** 2) / (2 * peak.width ** 2)), 0)

const project = (x, y) => [800 + (x - y) * 91, 510 + (x + y) * 32 - density(x, y) * 185]

function colorAt(height) {
  const position = Math.min(1, height / 1.35) * (viridis.length - 1)
  const index = Math.min(viridis.length - 2, Math.floor(position))
  const mix = position - index
  return `#${[1, 3, 5].map(offset => {
    const start = parseInt(viridis[index].slice(offset, offset + 2), 16)
    const end = parseInt(viridis[index + 1].slice(offset, offset + 2), 16)
    return Math.round(start + (end - start) * mix).toString(16).padStart(2, '0')
  }).join('')}`
}

// Export one desktop background image instead of embedding the mesh in every page.
const steps = 34
const cells = Array.from({ length: steps * steps }, (_, index) => {
  const x = -4 + (index % steps) * 8 / steps
  const y = -4 + Math.floor(index / steps) * 8 / steps
  const edge = 8 / steps
  return {
    depth: x + y,
    fill: colorAt(density(x + edge / 2, y + edge / 2)),
    points: [[x, y], [x + edge, y], [x + edge, y + edge], [x, y + edge]]
      .map(([px, py]) => project(px, py).map(value => value.toFixed(1)).join(','))
      .join(' '),
  }
}).sort((a, b) => a.depth - b.depth)

export function GET() {
  const polygons = cells.map(({ points, fill }) => `<polygon points="${points}" fill="${fill}"/>`).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 760">
    <g stroke="#FFFFFF" stroke-width=".8" stroke-linejoin="round">${polygons}</g>
  </svg>`
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } })
}
