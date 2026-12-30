import { getSuperstatsDemo } from '@/lib/content'

export const dynamic = 'force-static'

// The research figure needs just five trajectories from the full Superstats demo.
const panels = [[0, 'v'], [1, 'a'], [1, 'v'], [3, 'a'], [3, 'v']]
const round = (values) => values.map((value) => Math.round(value * 1000) / 1000)

export function GET() {
  const { examples } = getSuperstatsDemo()
  return Response.json(panels.map(([sequence, key]) => {
    const { truth, median, lower, upper } = examples[sequence].parameters[key]
    return { truth: round(truth), median: round(median), lower: round(lower), upper: round(upper) }
  }))
}
