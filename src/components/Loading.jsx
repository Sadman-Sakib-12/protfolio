import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Loading = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0)
  const [currentText, setCurrentText] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isTyping, setIsTyping] = useState(true)

  const loadingTexts = [
    "Welcome to Sakib Al Hasan's Portfolio",
    "MERN Stack Developer",
    "Building Amazing Web Experiences",
    "Let's Create Something Great Together"
  ]

  // Typewriter effect
  useEffect(() => {
    const currentFullText = loadingTexts[currentText]
    let currentIndex = 0
    
    const typeInterval = setInterval(() => {
      if (currentIndex <= currentFullText.length) {
        setDisplayText(currentFullText.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(typeInterval)
        setIsTyping(false)
        
        // Wait before moving to next text
        setTimeout(() => {
          setIsTyping(true)
          setCurrentText(prev => (prev + 1) % loadingTexts.length)
        }, 1500)
      }
    }, 80)

    return () => clearInterval(typeInterval)
  }, [currentText])

  // Progress bar
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          setTimeout(() => onLoadingComplete(), 500)
          return 100
        }
        return prev + 1.5
      })
    }, 60)

    return () => clearInterval(progressInterval)
  }, [onLoadingComplete])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.5 }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.5 }
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-gradient-to-br from-[#0B0216] via-[#1A1025] to-[#0B0216] flex items-center justify-center z-50"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        {/* Background Animation */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2],
              x: [0, 50, 0],
              y: [0, -30, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-pink-600/20 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
              x: [0, -50, 0],
              y: [0, 30, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
          <motion.div 
            className="absolute top-1/2 left-1/2 w-32 h-32 bg-cyan-600/10 rounded-full blur-2xl"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.3, 0.1],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>

        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          {/* Logo/Name with enhanced animation */}
          <motion.div
            className="mb-8"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "backOut" }}
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 mb-4 text-glow"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundSize: '200% 200%'
              }}
            >
              Sakib Al Hasan
            </motion.h1>
            <motion.div 
              className="w-32 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto rounded-full"
              animate={{
                scaleX: [0, 1, 0.8, 1],
                opacity: [0.5, 1, 0.7, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Typewriter Text Animation */}
          <div className="h-20 mb-12 flex items-center justify-center">
            <div className="text-xl md:text-2xl text-gray-300 font-secondary font-medium min-h-[2.5rem] flex items-center">
              <motion.span
                className="inline-block"
                animate={{
                  color: ['#D1D5DB', '#A855F7', '#EC4899', '#06B6D4', '#D1D5DB']
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {displayText}
              </motion.span>
              <motion.span
                className="inline-block w-0.5 h-6 bg-gradient-to-b from-purple-400 to-pink-500 ml-1"
                animate={{
                  opacity: isTyping ? [1, 0, 1] : [1, 0, 1],
                  scaleY: [1, 1.2, 1]
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </div>

          {/* Enhanced Progress Bar */}
          <div className="mb-8">
            <div className="w-full bg-gray-800/50 rounded-full h-3 mb-4 overflow-hidden border border-gray-700/30">
              <motion.div 
                className="h-3 rounded-full relative overflow-hidden"
                style={{
                  background: 'linear-gradient(90deg, #8B5CF6, #EC4899, #06B6D4, #8B5CF6)',
                  backgroundSize: '200% 100%'
                }}
                initial={{ width: 0 }}
                animate={{ 
                  width: `${progress}%`,
                  backgroundPosition: ['0% 0%', '200% 0%']
                }}
                transition={{ 
                  width: { duration: 0.1 },
                  backgroundPosition: { duration: 2, repeat: Infinity, ease: "linear" }
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  animate={{
                    x: ['-100%', '100%']
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            </div>
            <motion.p 
              className="text-gray-400 text-sm font-primary font-medium text-caption"
              animate={{ 
                opacity: [0.5, 1, 0.5],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Loading Portfolio... {Math.round(progress)}%
            </motion.p>
          </div>

          {/* Enhanced Loading Dots */}
          <div className="flex justify-center space-x-3">
            {[0, 1, 2, 3, 4].map((index) => (
              <motion.div
                key={index}
                className="w-2 h-2 rounded-full"
                style={{
                  background: 'linear-gradient(45deg, #8B5CF6, #EC4899)'
                }}
                animate={{
                  scale: [1, 1.8, 1],
                  opacity: [0.3, 1, 0.3],
                  y: [0, -10, 0]
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: index * 0.15,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>

          {/* Floating particles */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, index) => (
              <motion.div
                key={index}
                className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`
                }}
                animate={{
                  y: [0, -100, 0],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0]
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default Loading