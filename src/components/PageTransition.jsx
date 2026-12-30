'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Box, useMediaQuery } from '@mui/material'
import { pageMotion } from '@/theme/effects'

const transitionDuration = 180

/** Keeps the site chrome steady while routed page content fades out and in. */
export default function PageTransition({ children }) {
  const animate = useMediaQuery(pageMotion)
  const pathname = usePathname()
  const router = useRouter()
  const pathRef = useRef(pathname)
  const incomingRef = useRef(children)
  const leavingRef = useRef(false)
  const navigationTimerRef = useRef()
  const [content, setContent] = useState(children)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    incomingRef.current = children
  }, [children])

  // A resize during the outgoing fade should still complete the navigation.
  useEffect(() => () => window.clearTimeout(navigationTimerRef.current), [])

  // Start the outgoing fade before Next commits an internal link navigation.
  // Capture phase lets this run before the Link component's own click handler.
  useEffect(() => {
    if (!animate) return

    const handleClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const anchor = event.target.closest('a[href]')
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return

      const destination = new URL(anchor.href, window.location.href)
      if (destination.origin !== window.location.origin) return
      if (destination.pathname === window.location.pathname && destination.search === window.location.search) {
        return
      }

      event.preventDefault()
      const href = `${destination.pathname}${destination.search}${destination.hash}`
      window.clearTimeout(navigationTimerRef.current)
      leavingRef.current = true
      setVisible(false)
      navigationTimerRef.current = window.setTimeout(() => {
        router.push(href)
      }, transitionDuration)
    }

    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [animate, router])

  useEffect(() => {
    if (pathname === pathRef.current) return undefined

    if (!animate || leavingRef.current) {
      const frame = requestAnimationFrame(() => {
        pathRef.current = pathname
        leavingRef.current = false
        setContent(incomingRef.current)
        requestAnimationFrame(() => setVisible(true))
      })
      return () => cancelAnimationFrame(frame)
    }

    // Browser back/forward cannot be delayed, so retain a graceful fallback.
    const fadeFrame = requestAnimationFrame(() => setVisible(false))
    const swapTimer = window.setTimeout(() => {
      pathRef.current = pathname
      setContent(incomingRef.current)
      requestAnimationFrame(() => setVisible(true))
    }, transitionDuration)

    return () => {
      cancelAnimationFrame(fadeFrame)
      window.clearTimeout(swapTimer)
    }
  }, [animate, pathname])

  return (
    <Box
      sx={animate ? {
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition: `opacity ${transitionDuration}ms ease`,
        willChange: 'opacity',
      } : undefined}
    >
      {animate ? content : children}
    </Box>
  )
}
