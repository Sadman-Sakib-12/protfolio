import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MouseWheelEnhancer = () => {
  const [wheelDirection, setWheelDirection] = useState(null)
  const [wheelIntensity, setWheelIntensity] = useState(0)
  const [showIndicator, setShowIndicator] = useState(false)

  useEffect(() => {
    let timeoutId

    const handleWheel = (e) => {
      const delta = e.deltaY
      const intensity = Math.min(Math.abs(delta) / 10, 10)
      
      setWheelDirection(delta > 0 ? 'down' : 'up')
      setWheelIntensity(intensity)
      setShowIndicator(true)

      // Clear the indicator after a short delay
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        setShowIndicator(false)
        setWheelDirection(null)
        setWheelIntensity(0)
      }, 200)
    }

    window.addEventListener('wheel', handleWheel, { passive: true })
    
    return () => {
      window.removeEventListener('wheel', handleWheel)
      clearTimeout(timeoutId)
    }
  }, [])

  return (
    <AnimatePresence>
      {showIndicator && (
        <motion.div
          className="fixed top-1/2 right-8 transform -translate-y-1/2 pointer-events-none z-50"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex flex-col items-center space-y-2">
            {/* Scroll Direction Indicator */}
            <motion.div
              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                wheelDirection === 'up' 
                  ? 'bg-gradient-to-t from-green-500 to-emerald-400' 
                  : 'bg-gradient-to-b from-red-500 to-pink-500'
              }`}
              animate={{
                scale: [1, 1.2, 1],
                rotate: wheelDirection === 'up' ? -180 : 0
              }}
              transition={{ duration: 0.3 }}
            >
              <i className={`fas fa-chevron-${wheelDirection} text-white text-xs`}></i>
            </motion.div>

            {/* Intensity Bars */}
            <div className="flex flex-col space-y-1">
              {[...Array(5)].map((_, index) => (
                <motion.div
                  key={index}
                  className={`w-1 h-2 rounded-full ${
                    index < wheelIntensity / 2 
                      ? wheelDirection === 'up' 
                        ? 'bg-green-400' 
                        : 'bg-red-400'
                      : 'bg-gray-600'
                  }`}
                  animate={{
                    scaleY: index < wheelIntensity / 2 ? 1 : 0.3,
                    opacity: index < wheelIntensity / 2 ? 1 : 0.3
                  }}
                  transition={{ delay: index * 0.05 }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default MouseWheelEnhancer