import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const SectionTransition = ({ children, className = '', direction = 'up' }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  // Different animation directions
  const animations = {
    up: {
      y: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100]),
      opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
    },
    down: {
      y: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [-100, 0, 0, 100]),
      opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
    },
    left: {
      x: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100]),
      opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
    },
    right: {
      x: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [-100, 0, 0, 100]),
      opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
    },
    scale: {
      scale: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]),
      opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
    },
    rotate: {
      rotate: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [-10, 0, 0, 10]),
      opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
    }
  }

  const currentAnimation = animations[direction] || animations.up

  return (
    <motion.div
      ref={ref}
      style={currentAnimation}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default SectionTransition