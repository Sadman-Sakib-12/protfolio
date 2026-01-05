import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  const achievements = [
    {
      icon: 'fas fa-graduation-cap',
      text: 'HSC 2025, GPA 4.00',
      bgColor: 'bg-purple-900/50',
      textColor: 'text-purple-400'
    },
    {
      icon: 'fas fa-code',
      text: 'MERN Stack Developer',
      bgColor: 'bg-pink-900/50',
      textColor: 'text-pink-400'
    },
    {
      icon: 'fas fa-laptop-code',
      text: 'Fresher Developer',
      bgColor: 'bg-indigo-900/50',
      textColor: 'text-indigo-400'
    },
    {
      icon: 'fas fa-trophy',
      text: '15+ Projects Completed',
      bgColor: 'bg-yellow-900/50',
      textColor: 'text-yellow-400'
    }
  ]

  const hobbies = [
    { icon: 'fas fa-laptop-code', name: 'Learning Tech', color: 'text-blue-400' },
    { icon: 'fas fa-palette', name: 'UI Design', color: 'text-green-400' },
    { icon: 'fas fa-book', name: 'Reading', color: 'text-purple-400' },
    { icon: 'fas fa-gamepad', name: 'Gaming', color: 'text-pink-400' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "backOut"
      }
    }
  }

  return (
    <motion.section 
      className="relative z-10 max-w-7xl mx-auto px-6 py-24" 
      id="about"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <motion.h2 
        className="text-4xl md:text-5xl font-bold text-center mb-20"
        variants={itemVariants}
      >
        About <span className="text-primary">Me</span>
      </motion.h2>
      
      <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
        <motion.div 
          className="relative order-2 lg:order-1 flex justify-center"
          variants={imageVariants}
        >
          <motion.div 
            className="absolute inset-0 bg-purple-600 rounded-full blur-[60px] opacity-20"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          ></motion.div>
          <motion.div 
            className="relative w-[450px] h-[450px] md:w-[550px] md:h-[550px] lg:w-[600px] lg:h-[600px] rounded-2xl overflow-hidden border-2 border-purple-500/30"
            whileHover={{ 
              scale: 1.05,
              borderColor: "rgba(168, 85, 247, 0.6)"
            }}
            transition={{ duration: 0.3 }}
          >
            <img 
              alt="Sakib Al Hasan Portrait" 
              className="w-full h-full object-cover" 
              src="https://i.ibb.co.com/HZrvgbF/image.jpg" 
            />
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="order-1 lg:order-2 space-y-8"
          variants={containerVariants}
        >
          <motion.h3 
            className="text-3xl font-semibold text-purple-400"
            variants={itemVariants}
          >
            My Programming Journey
          </motion.h3>
          
          <motion.div 
            className="space-y-6 text-gray-300 leading-relaxed text-lg"
            variants={itemVariants}
          >
            <p>
              Hello! My name is <span className="text-white font-semibold">Sakib Al Hasan</span>, a dedicated MERN Stack Developer from Bangladesh. I completed my HSC in 2025 with a GPA of 4.00 from Kishoreganj Technical School and College, where I developed a strong foundation in science and mathematics.
            </p>
            <p>
              My journey into programming started with <span className="text-orange-400 font-medium">HTML</span> and <span className="text-blue-400 font-medium">CSS</span>, which quickly grew into a deep interest in <span className="text-yellow-400 font-medium">JavaScript</span> and modern frameworks like <span className="text-cyan-400 font-medium">React</span> and <span className="text-gray-300 font-medium">Next.js</span>. Over time, I expanded my skills into backend development using <span className="text-green-400 font-medium">Node.js</span>, <span className="text-gray-400 font-medium">Express.js</span>, and <span className="text-green-600 font-medium">MongoDB</span>.
            </p>
            <p>
              The type of work I enjoy most involves building <span className="text-pink-400 font-medium">full-stack web applications</span>, especially projects that solve real-life problems. I love working on:
            </p>
            <ul className="list-disc list-inside space-y-3 ml-4 text-gray-300">
              <li><span className="text-blue-400 font-medium">Responsive UI design</span> that works seamlessly across all devices</li>
              <li><span className="text-green-400 font-medium">REST APIs</span> for efficient data communication</li>
              <li><span className="text-purple-400 font-medium">Authentication systems</span> with secure user management</li>
              <li><span className="text-pink-400 font-medium">Dashboard and portfolio websites</span> with modern interfaces</li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-2xl font-semibold text-pink-400 mb-6">Personality & Interests</h4>
            <p className="text-gray-300 mb-6 text-lg leading-relaxed">
              Outside of programming, I enjoy learning new technologies, exploring UI design ideas, and improving my problem-solving skills. I am <span className="text-white font-medium">motivated</span>, <span className="text-white font-medium">detail-oriented</span>, and always <span className="text-white font-medium">eager to learn</span>. My interests include:
            </p>
            <div className="grid grid-cols-2 gap-6">
              {hobbies.map((hobby, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  <i className={`${hobby.icon} ${hobby.color} text-xl`}></i>
                  <span className="text-gray-300 text-base font-medium">{hobby.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Achievements Grid */}
      <motion.div 
        className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        variants={containerVariants}
      >
        {achievements.map((achievement, index) => (
          <motion.div 
            key={index} 
            className="glass-panel p-8 rounded-xl text-center hover:bg-white/10 transition cursor-pointer group"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              y: -5,
              backgroundColor: "rgba(255, 255, 255, 0.1)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div 
              className={`w-20 h-20 rounded-full ${achievement.bgColor} flex items-center justify-center ${achievement.textColor} mx-auto mb-6 group-hover:scale-110 transition-transform`}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <i className={`${achievement.icon} text-3xl`}></i>
            </motion.div>
            <p className="text-base font-medium text-gray-300 group-hover:text-white transition-colors">
              {achievement.text}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Additional Skills Section */}
      <motion.div 
        className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-2xl p-8 mb-20 border border-purple-800/30"
        variants={itemVariants}
      >
        <h3 className="text-2xl font-semibold text-center text-white mb-8">What I Bring to the Table</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-code text-white text-2xl"></i>
            </div>
            <h4 className="text-lg font-semibold text-blue-400 mb-3">Clean Code</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              I write maintainable, well-documented code following industry best practices and modern development standards.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-mobile-alt text-white text-2xl"></i>
            </div>
            <h4 className="text-lg font-semibold text-green-400 mb-3">Responsive Design</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              Every project I build is fully responsive and optimized for all devices, ensuring great user experience everywhere.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-rocket text-white text-2xl"></i>
            </div>
            <h4 className="text-lg font-semibold text-purple-400 mb-3">Fast Learning</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              I'm always eager to learn new technologies and adapt quickly to project requirements and team workflows.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Personal Quote */}
      <motion.div 
        className="text-center"
        variants={itemVariants}
      >
        <blockquote className="text-2xl italic text-gray-300 max-w-4xl mx-auto leading-relaxed">
          "I believe that great software is not just about clean code, but about understanding the human experience and creating solutions that truly matter."
        </blockquote>
        <p className="text-primary font-medium mt-6 text-lg">- Sakib Al Hasan</p>
      </motion.div>
    </motion.section>
  )
}

export default About