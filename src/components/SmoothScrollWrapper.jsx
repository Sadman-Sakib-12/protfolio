import React, { useEffect, useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

const SmoothScrollWrapper = ({ children }) => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll()
  
  // Create smooth spring animation for scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // Transform scroll progress to different values for various effects
  const opacity = useTransform(smoothProgress, [0, 0.1, 0.9, 1], [1, 1, 1, 0.8])
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [1, 0.98, 0.95])

  useEffect(() => {
    // Add smooth scrolling behavior to all anchor links
    const handleAnchorClick = (e) => {
      const href = e.currentTarget.getAttribute('href')
      if (href && href.startsWith('#')) {
        e.preventDefault()
        const targetId = href.substring(1)
        const targetElement = document.getElementById(targetId)
        
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
            inline: 'nearest'
          })
        }
      }
    }

    // Add event listeners to all anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]')
    anchorLinks.forEach(link => {
      link.addEventListener('click', handleAnchorClick)
    })

    return () => {
      anchorLinks.forEach(link => {
        link.removeEventListener('click', handleAnchorClick)
      })
    }
  }, [])

  return (
    <motion.div
      ref={containerRef}
      style={{ opacity, scale }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  )
}

export default SmoothScrollWrapper