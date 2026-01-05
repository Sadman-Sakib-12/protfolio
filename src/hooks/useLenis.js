import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

export const useLenis = () => {
  const lenisRef = useRef(null)

  useEffect(() => {
    // Initialize Lenis with optimized settings for better mouse scrolling
    const lenis = new Lenis({
      duration: 1.2, // Balanced duration
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth easing
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1, // Default for responsive feel
      smoothTouch: false, // Disable to prevent conflicts
      touchMultiplier: 2,
      infinite: false,
      normalizeWheel: true,
      wheelMultiplier: 1, // Default for better control
    })

    lenisRef.current = lenis

    // Simple RAF loop
    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Basic scroll event handling
    lenis.on('scroll', ({ direction }) => {
      document.body.classList.toggle('scrolling-up', direction === -1)
      document.body.classList.toggle('scrolling-down', direction === 1)
    })

    // Handle resize events
    const handleResize = () => {
      lenis.resize()
    }
    window.addEventListener('resize', handleResize)

    // Simple anchor scrolling
    const handleAnchorClick = (e) => {
      const href = e.currentTarget.getAttribute('href')
      if (href && href.startsWith('#')) {
        e.preventDefault()
        const targetId = href.substring(1)
        const target = document.getElementById(targetId)
        
        if (target) {
          lenis.scrollTo(target, {
            offset: -80,
            duration: 1.5
          })
        }
      }
    }

    // Add click listeners to anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]')
    anchorLinks.forEach(link => {
      link.addEventListener('click', handleAnchorClick)
    })

    // Cleanup function
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      window.removeEventListener('resize', handleResize)
      anchorLinks.forEach(link => {
        link.removeEventListener('click', handleAnchorClick)
      })
      
      // Remove scroll classes
      document.body.classList.remove('scrolling-up', 'scrolling-down')
    }
  }, [])

  // Return lenis instance for external control
  return lenisRef.current
}