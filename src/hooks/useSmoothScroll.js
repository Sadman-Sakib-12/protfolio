import { useEffect, useCallback } from 'react'

export const useSmoothScroll = () => {
  // Smooth scroll to element by ID
  const scrollToElement = useCallback((elementId, offset = 0) => {
    const element = document.getElementById(elementId)
    if (element) {
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }, [])

  // Smooth scroll to top
  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }, [])

  // Smooth scroll to bottom
  const scrollToBottom = useCallback(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth'
    })
  }, [])

  // Smooth scroll by amount
  const scrollBy = useCallback((amount) => {
    window.scrollBy({
      top: amount,
      behavior: 'smooth'
    })
  }, [])

  // Enhanced keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'Home':
          e.preventDefault()
          scrollToTop()
          break
        case 'End':
          e.preventDefault()
          scrollToBottom()
          break
        case 'PageUp':
          e.preventDefault()
          scrollBy(-window.innerHeight * 0.8)
          break
        case 'PageDown':
          e.preventDefault()
          scrollBy(window.innerHeight * 0.8)
          break
        case 'ArrowUp':
          if (e.ctrlKey) {
            e.preventDefault()
            scrollBy(-100)
          }
          break
        case 'ArrowDown':
          if (e.ctrlKey) {
            e.preventDefault()
            scrollBy(100)
          }
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [scrollToTop, scrollToBottom, scrollBy])

  return {
    scrollToElement,
    scrollToTop,
    scrollToBottom,
    scrollBy
  }
}