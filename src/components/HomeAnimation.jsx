'use client'

import dynamic from 'next/dynamic'

// Each field owns its drawing surface. Only the selected field loads and mounts.
const animations = {
  diffusion: dynamic(() => import('./DiffusionField')),
}

export default function HomeAnimation({ variant = 'diffusion' }) {
  const Animation = animations[variant] ?? animations.diffusion
  return <Animation />
}
