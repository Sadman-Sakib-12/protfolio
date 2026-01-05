import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

const Hero = () => {
  const profileRef = useRef(null)
  const [displayedName, setDisplayedName] = useState('')
  const [displayedTitle, setDisplayedTitle] = useState('')
  const [displayedSubtitle, setDisplayedSubtitle] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const [currentStep, setCurrentStep] = useState(0)

  const fullName = "Sakib Al Hasan"
  const fullTitle = "MERN Stack Developer"
  const fullSubtitle = "Frontend-Focused Web Developer"

  // Typewriter effect
  useEffect(() => {
    const typeText = (text, setter, delay = 100) => {
      return new Promise((resolve) => {
        let index = 0
        const interval = setInterval(() => {
          setter(text.slice(0, index + 1))
          index++
          if (index >= text.length) {
            clearInterval(interval)
            resolve()
          }
        }, delay)
      })
    }

    const startTyping = async () => {
      // Wait a bit before starting
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Type name
      setCurrentStep(1)
      await typeText(fullName, setDisplayedName, 120)
      await new Promise(resolve => setTimeout(resolve, 300))
      
      // Type title
      setCurrentStep(2)
      await typeText(fullTitle, setDisplayedTitle, 100)
      await new Promise(resolve => setTimeout(resolve, 300))
      
      // Type subtitle
      setCurrentStep(3)
      await typeText(fullSubtitle, setDisplayedSubtitle, 80)
      
      // Hide cursor after completion
      setTimeout(() => setShowCursor(false), 1000)
    }

    startTyping()
  }, [])

  // Cursor blinking effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 500)

    return () => clearInterval(cursorInterval)
  }, [])

  useEffect(() => {
    // Profile image enhanced hover effect
    if (profileRef.current) {
      gsap.set(profileRef.current, { scale: 1 })
      
      // Continuous subtle animation
      gsap.to(profileRef.current, {
        scale: 1.02,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      })
    }
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const profileVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1,
        ease: "backOut",
        delay: 0.5
      }
    }
  }

  const handleResumeDownload = () => {
    // For now, just show an alert. Replace with actual resume download logic
    alert('Resume download will be implemented when your resume is ready!')
    // Uncomment below when resume is ready:
    // const link = document.createElement('a')
    // link.href = '/path-to-your-resume.pdf'
    // link.download = 'Sakian_Sakib_Resume.pdf'
    // link.click()
  }

  const socialLinks = [
    { icon: 'fab fa-github', href: 'https://github.com/Sadman-Sakib-12', label: 'GitHub' },
    { icon: 'fab fa-linkedin-in', href: 'https://linkedin.com/in/your-username', label: 'LinkedIn' },
    { icon: 'fab fa-facebook-f', href: 'https://www.facebook.com/SadmanSakib.a', label: 'Facebook' }
  ]

  return (
    <motion.section 
      className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center min-h-screen pt-24" 
      id="home"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="space-y-8 text-center md:text-left">
        <motion.div variants={itemVariants}>
          <p className="text-primary font-medium mb-2">👋 Hi, I'm</p>
          
          {/* Animated Name */}
          <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-4 min-h-[4rem] md:min-h-[6rem] text-glow">
            <span className="text-white">
              {displayedName}
              {currentStep === 1 && showCursor && (
                <motion.span
                  className="inline-block w-1 h-12 md:h-16 bg-gradient-to-b from-purple-400 to-pink-500 ml-1"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              )}
            </span>
          </h1>
          
          {/* Animated Title */}
          <h2 className="text-2xl md:text-3xl font-secondary font-semibold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500 mb-6 min-h-[3rem]">
            <motion.span
              className="text-gradient"
              animate={{
                backgroundPosition: currentStep >= 2 ? ['0% 50%', '100% 50%', '0% 50%'] : '0% 50%'
              }}
              transition={{
                duration: 3,
                repeat: currentStep >= 2 ? Infinity : 0,
                ease: "linear"
              }}
              style={{
                backgroundSize: '200% 200%'
              }}
            >
              {displayedTitle}
              {currentStep === 2 && showCursor && (
                <motion.span
                  className="inline-block w-0.5 h-8 bg-gradient-to-b from-purple-400 to-pink-500 ml-1"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              )}
            </motion.span>
          </h2>
          
          {/* Animated Subtitle */}
          <p className="text-lg font-primary font-medium text-purple-300 min-h-[1.5rem] tracking-wide">
            <motion.span
              animate={{
                color: currentStep >= 3 ? ['#D8B4FE', '#A855F7', '#EC4899', '#D8B4FE'] : '#D8B4FE'
              }}
              transition={{
                duration: 2,
                repeat: currentStep >= 3 ? Infinity : 0,
                ease: "easeInOut"
              }}
            >
              {displayedSubtitle}
              {currentStep === 3 && showCursor && (
                <motion.span
                  className="inline-block w-0.5 h-5 bg-gradient-to-b from-purple-400 to-pink-500 ml-1"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              )}
            </motion.span>
          </p>
        </motion.div>
        
        <motion.p 
          className="text-gray-400 max-w-md mx-auto md:mx-0 text-lg leading-relaxed font-primary text-body-large"
          variants={itemVariants}
          animate={{
            opacity: currentStep >= 3 ? 1 : 0,
            y: currentStep >= 3 ? 0 : 20
          }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          I am a passionate MERN Stack Developer who loves building clean, responsive, and user-friendly web applications. I focus on writing maintainable code and creating smooth user experiences.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-6 pt-6"
          variants={itemVariants}
          animate={{
            opacity: currentStep >= 3 ? 1 : 0,
            y: currentStep >= 3 ? 0 : 30
          }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          {/* Resume Download Button */}
          <motion.button 
            onClick={handleResumeDownload}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-secondary font-medium hover:opacity-90 transition glow-purple shadow-lg shadow-purple-900/50 flex items-center space-x-2"
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 0 25px rgba(168, 85, 247, 0.7)",
              background: "linear-gradient(45deg, #8B5CF6, #EC4899, #06B6D4)"
            }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                "0 0 20px rgba(168, 85, 247, 0.3)",
                "0 0 30px rgba(236, 72, 153, 0.4)",
                "0 0 20px rgba(168, 85, 247, 0.3)"
              ]
            }}
            transition={{
              boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            <i className="fas fa-download"></i>
            <span>Download Resume</span>
          </motion.button>
          
          <motion.button 
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border-2 border-purple-500 text-purple-400 rounded-full font-secondary font-medium hover:bg-purple-500 hover:text-white transition-all duration-300"
            whileHover={{ 
              scale: 1.05,
              borderColor: "#EC4899",
              color: "#ffffff",
              backgroundColor: "rgba(236, 72, 153, 0.1)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            Hire Me
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div 
          className="flex items-center justify-center md:justify-start space-x-4 pt-8"
          variants={itemVariants}
          animate={{
            opacity: currentStep >= 3 ? 1 : 0,
            y: currentStep >= 3 ? 0 : 30
          }}
          transition={{ delay: 3, duration: 0.8 }}
        >
          <span className="text-gray-400 text-sm mr-2 font-primary text-caption">🔗 Follow me:</span>
          {socialLinks.map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-purple-500 hover:bg-purple-500/10 transition-all duration-300"
              whileHover={{ 
                scale: 1.1, 
                borderColor: "#A855F7",
                color: "#ffffff",
                backgroundColor: "rgba(168, 85, 247, 0.2)",
                rotate: 360
              }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 3.2 + index * 0.1, duration: 0.5, type: "spring" }}
              title={social.label}
            >
              <i className={social.icon}></i>
            </motion.a>
          ))}
        </motion.div>
      </div>
      
      <div className="relative flex justify-center">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-[60px] opacity-30"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        ></motion.div>
        
        <motion.div 
          ref={profileRef}
          className="relative w-80 h-80 md:w-96 md:h-96 rounded-full p-1 bg-gradient-to-br from-purple-500 to-pink-500"
          variants={profileVariants}
          whileHover={{ 
            scale: 1.05,
            rotate: 5,
            transition: { duration: 0.3 }
          }}
        >
          {/* Professional photo */}
          <img 
            src="https://i.ibb.co.com/kgNdsNH8/image.jpg"
            alt="Sakib Al Hasan - MERN Stack Developer"
            className="w-full h-full rounded-full border-4 border-[#0B0216] object-cover"
          />
        </motion.div>
      </div>
    </motion.section>
  )
}

export default Hero