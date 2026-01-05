import React from 'react'
import { motion } from 'framer-motion'

const Experience = () => {
  const experiences = [
    {
      position: 'Fresher / Entry-Level Developer',
      company: 'Self-Learning & Projects',
      location: 'Bangladesh',
      duration: '2024 - Present',
      type: 'Personal Development',
      description: 'Actively working on personal and academic projects using MERN Stack. Building practical experience through hands-on development of web applications and continuously learning new technologies.',
      responsibilities: [
        'Developed 3+ full-stack web applications using MERN stack technologies',
        'Implemented responsive designs ensuring compatibility across all devices',
        'Built RESTful APIs with authentication and database integration',
        'Practiced modern development workflows with Git version control'
      ],
      technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
      icon: 'fas fa-seedling',
      color: 'from-green-500 to-teal-500'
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

  return (
    <motion.section 
      className="relative z-10 max-w-6xl mx-auto px-6 py-20"
      id="experience"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <motion.h2 
        className="text-3xl md:text-4xl font-bold text-center mb-16"
        variants={itemVariants}
      >
        Professional <span className="text-primary">Experience</span>
      </motion.h2>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-orange-500"></div>

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="relative flex items-start mb-16 last:mb-0"
            variants={itemVariants}
          >
            {/* Timeline Dot */}
            <motion.div 
              className={`relative z-10 w-16 h-16 rounded-full bg-gradient-to-r ${exp.color} flex items-center justify-center text-white shadow-lg`}
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <i className={`${exp.icon} text-xl`}></i>
            </motion.div>

            {/* Content Card */}
            <motion.div 
              className="ml-8 flex-1 bg-card-dark/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800 hover:border-purple-500/30 transition-all duration-300"
              whileHover={{ 
                y: -5,
                boxShadow: "0 25px 50px rgba(168, 85, 247, 0.1)"
              }}
            >
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">{exp.position}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-2">
                    <p className="text-purple-400 font-medium text-lg">{exp.company}</p>
                    <span className="hidden sm:block text-gray-500">•</span>
                    <p className="text-gray-400">{exp.location}</p>
                  </div>
                </div>
                <div className="mt-4 lg:mt-0 text-right">
                  <span className="inline-block px-4 py-2 bg-purple-900/30 text-purple-300 rounded-full text-sm font-medium mb-2">
                    {exp.duration}
                  </span>
                  <p className="text-green-400 font-medium">{exp.type}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-6 leading-relaxed">{exp.description}</p>

              {/* Responsibilities */}
              <div className="mb-6">
                <h4 className="text-pink-400 font-semibold mb-4 flex items-center">
                  <i className="fas fa-tasks mr-2"></i>
                  Key Responsibilities & Achievements:
                </h4>
                <ul className="space-y-3">
                  {exp.responsibilities.map((responsibility, respIndex) => (
                    <motion.li
                      key={respIndex}
                      className="flex items-start space-x-3 text-gray-300"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.3 + respIndex * 0.1 }}
                    >
                      <i className="fas fa-chevron-right text-purple-400 mt-1 flex-shrink-0"></i>
                      <span>{responsibility}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="text-cyan-400 font-semibold mb-3 flex items-center">
                  <i className="fas fa-tools mr-2"></i>
                  Technologies Used:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      className="px-3 py-1 bg-gradient-to-r from-purple-900/30 to-pink-900/30 text-purple-300 rounded-full text-sm border border-purple-800/30 hover:border-purple-600/50 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.3 + techIndex * 0.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Summary Stats */}
      <motion.div 
        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        variants={containerVariants}
      >
        {[
          { number: 'Fresher', label: 'Entry Level', icon: 'fas fa-seedling' },
          { number: '20+', label: 'Projects Completed', icon: 'fas fa-project-diagram' },
          { number: 'MERN', label: 'Stack Focus', icon: 'fas fa-layer-group' },
          { number: '100%', label: 'Dedication', icon: 'fas fa-heart' }
        ].map((stat, index) => (
          <motion.div
            key={index}
            className="text-center p-6 bg-card-dark/30 rounded-xl border border-gray-800 hover:border-purple-500/30 transition-all duration-300"
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.02 }}
          >
            <motion.i 
              className={`${stat.icon} text-3xl text-purple-400 mb-4`}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            ></motion.i>
            <h3 className="text-3xl font-bold text-white mb-2">{stat.number}</h3>
            <p className="text-gray-400 text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}

export default Experience