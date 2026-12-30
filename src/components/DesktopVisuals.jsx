'use client'

import dynamic from 'next/dynamic'
import useMediaQuery from '@mui/material/useMediaQuery'
import { desktopVisuals } from '@/theme/effects'
import HomeAnimation from './HomeAnimation'

// Start with the static page during export and hydration. Only mounting a
// matching visual requests its code and data. Resizing unmounts it again.
function desktopOnly(Visual) {
  return function DesktopVisual(props) {
    const show = useMediaQuery(desktopVisuals)
    return show ? <Visual {...props} /> : null
  }
}

export const DesktopHomeAnimation = desktopOnly(HomeAnimation)
export const ResearchFigure = desktopOnly(dynamic(() => import('./ResearchFigure')))
export const BayesFlowSimulation = desktopOnly(dynamic(() => import('./BayesFlowSimulation')))
export const BayesFlowBackendOrbit = desktopOnly(dynamic(() => import('./BayesFlowBackendOrbit')))
export const BayesFlowDiagnostics = desktopOnly(dynamic(() => import('./BayesFlowDiagnostics')))
export const CogFormerRecovery = desktopOnly(dynamic(() => import('./CogFormerRecovery')))
