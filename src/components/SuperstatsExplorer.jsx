'use client'

import { useId, useState } from 'react'
import dynamic from 'next/dynamic'
import { Box, Button, Typography, useMediaQuery } from '@mui/material'
import { desktopVisuals } from '@/theme/effects'

const SuperstatsPosterior = dynamic(() => import('./SuperstatsPosterior'), {
  loading: () => <Typography role="status" color="text.secondary" sx={{ [desktopVisuals]: { minHeight: '100svh' } }}>Loading trials…</Typography>,
})

export default function SuperstatsExplorer({ caption }) {
  const desktop = useMediaQuery(desktopVisuals)
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <>
      <Button
        variant={open ? 'outlined' : 'contained'}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(value => !value)}
        sx={{ [desktopVisuals]: { display: 'none' }, mb: open ? 4 : 0 }}
      >
        {open ? 'Hide trials' : 'Explore trials'}
      </Button>
      <Box id={id} sx={{ [desktopVisuals]: { '&:empty': { minHeight: '100svh' } } }}>
        {(desktop || open) && <SuperstatsPosterior caption={caption} allowPlayback={desktop} />}
      </Box>
    </>
  )
}
