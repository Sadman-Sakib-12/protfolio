import React from 'react'
import { motion } from 'framer-motion'

const Education = () => {
  const educationData = [
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Kishoreganj Technical School and College',
      location: 'Kishoreganj, Bangladesh',
      duration: '2023 - 2025',
      grade: 'GPA: 4.00',
      description: 'Completed Higher Secondary Certificate with focus on Science stream. Achieved excellent academic performance while developing strong foundation in mathematics and computer science.',
      achievements: [
        'Achieved GPA 4.00 in HSC examination',
        'Developed strong foundation in programming concepts',
        'Participated in various technical competitions and workshops'
      ],
      icon: 'fas fa-graduation-cap',
      color: 'from-blue-500 to-purple-500'
    }
  ]

  const certifications = [
    {
      name: 'MERN Stack Development',
      issuer: 'Self-Learning',
      date: '2025',
      icon: 'fas fa-code'
    },
    {
      name: 'React Developer',
      issuer: 'Online Courses',
      date: '2025',
      icon: 'fab fa-react'
    },
    {
      name: 'JavaScript ES6+',
      issuer: 'Programming-hero',
      date: '2025',
      icon: 'fab fa-js'
    },
    {
      name: 'Responsive Web Design',
      issuer: 'Programming-hero',
      date: '2025',
      icon: 'fas fa-mobile-alt'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const certVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.section 
      className="relative z-10 max-w-6xl mx-auto px-6 py-20"
      id="education"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <motion.h2 
        className="text-3xl md:text-4xl font-bold text-center mb-16"
        variants={itemVariants}
      >
        Educational <span className="text-primary">Background</span>
      </motion.h2>

      {/* Education Timeline */}
      <div className="relative mb-20">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-pink-500"></div>

        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            className="relative flex items-start mb-12 last:mb-0"
            variants={itemVariants}
          >
            {/* Timeline Dot */}
            <motion.div 
              className={`relative z-10 w-16 h-16 rounded-full bg-gradient-to-r ${edu.color} flex items-center justify-center text-white shadow-lg`}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <i className={`${edu.icon} text-xl`}></i>
            </motion.div>

            {/* Content Card */}
            <motion.div 
              className="ml-8 flex-1 bg-card-dark/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-purple-500/30 transition-all duration-300"
              whileHover={{ 
                y: -5,
                boxShadow: "0 20px 40px rgba(168, 85, 247, 0.1)"
              }}
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
                  <p className="text-purple-400 font-medium">{edu.institution}</p>
                  <p className="text-gray-400 text-sm">{edu.location}</p>
                </div>
                <div className="mt-4 lg:mt-0 text-right">
                  <span className="inline-block px-3 py-1 bg-purple-900/30 text-purple-300 rounded-full text-sm font-medium">
                    {edu.duration}
                  </span>
                  <p className="text-green-400 font-medium mt-2">{edu.grade}</p>
                </div>
              </div>

              <p className="text-gray-300 mb-4 leading-relaxed">{edu.description}</p>

              <div>
                <h4 className="text-pink-400 font-medium mb-3">Key Achievements:</h4>
                <ul className="space-y-2">
                  {edu.achievements.map((achievement, achIndex) => (
                    <motion.li
                      key={achIndex}
                      className="flex items-start space-x-2 text-gray-300 text-sm"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.3 + achIndex * 0.1 }}
                    >
                      <i className="fas fa-check-circle text-green-400 mt-0.5 flex-shrink-0"></i>
                      <span>{achievement}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Certifications Section */}
      <motion.div variants={containerVariants}>
        <motion.h3 
          className="text-2xl font-bold text-center mb-12"
          variants={itemVariants}
        >
          Certifications & <span className="text-primary">Achievements</span>
        </motion.h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className="bg-card-dark/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-purple-500/30 transition-all duration-300 text-center group"
              variants={certVariants}
              whileHover={{ 
                y: -5,
                scale: 1.02,
                boxShadow: "0 15px 30px rgba(168, 85, 247, 0.1)"
              }}
            >
              <motion.div 
                className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <i className={`${cert.icon} text-2xl`}></i>
              </motion.div>
              
              <h4 className="font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                {cert.name}
              </h4>
              <p className="text-gray-400 text-sm mb-2">{cert.issuer}</p>
              <span className="inline-block px-2 py-1 bg-purple-900/30 text-purple-300 rounded text-xs">
                {cert.date}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  )
}

export default Education