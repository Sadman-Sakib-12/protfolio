import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { icon: 'fab fa-html5', name: 'HTML5', level: 5, color: 'text-orange-500' },
        { icon: 'fab fa-css3-alt', name: 'CSS3', level: 5, color: 'text-blue-500' },
        { icon: 'fas fa-wind', name: 'Tailwind CSS', level: 4, color: 'text-cyan-400' },
        { icon: 'fab fa-js', name: 'JavaScript ES6+', level: 4, color: 'text-yellow-400' },
        { icon: 'fab fa-react', name: 'React.js', level: 4, color: 'text-cyan-400' },
        { icon: 'fas fa-rocket', name: 'Next.js', level: 3, color: 'text-gray-300' }
      ]
    },
    {
      title: 'Backend',
      color: 'from-green-500 to-emerald-500',
      skills: [
        { icon: 'fab fa-node-js', name: 'Node.js', level: 4, color: 'text-green-500' },
        { icon: 'fas fa-server', name: 'Express.js', level: 4, color: 'text-gray-400' },
        { icon: 'fas fa-database', name: 'MongoDB', level: 4, color: 'text-green-600' }
      ]
    },
    {
      title: 'Tools & Others',
      color: 'from-purple-500 to-pink-500',
      skills: [
        { icon: 'fab fa-git-alt', name: 'Git & GitHub', level: 4, color: 'text-orange-600' },
        { icon: 'fas fa-code', name: 'VS Code', level: 5, color: 'text-blue-400' },
        { icon: 'fas fa-fire', name: 'Firebase', level: 4, color: 'text-orange-500' },
        { icon: 'fas fa-cloud', name: 'Netlify', level: 4, color: 'text-teal-400' }
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2
      }
    }
  }

  const categoryVariants = {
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

  const skillVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  }

  const renderSkillLevel = (level, index, skillIndex) => {
    return (
      <div className="flex space-x-1">
        {[...Array(5)].map((_, dotIndex) => (
          <motion.div
            key={dotIndex}
            className={`w-2 h-2 rounded-full ${
              dotIndex < level ? 'bg-gradient-to-r from-purple-400 to-pink-400' : 'bg-gray-700'
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              delay: index * 0.2 + skillIndex * 0.1 + dotIndex * 0.05,
              duration: 0.3,
              ease: "backOut"
            }}
            whileHover={{ scale: 1.3 }}
          />
        ))}
      </div>
    )
  }

  return (
    <motion.section 
      className="relative z-10 max-w-7xl mx-auto px-6 py-20"
      id="skills"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <motion.h2 
        className="text-3xl md:text-4xl font-bold text-center mb-16"
        variants={categoryVariants}
      >
        My <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">Skills</span>
      </motion.h2>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={categoryIndex}
            className="bg-card-dark/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-purple-500/30 transition-all duration-300"
            variants={categoryVariants}
            whileHover={{ 
              y: -5,
              boxShadow: "0 20px 40px rgba(168, 85, 247, 0.1)"
            }}
          >
            {/* Category Header */}
            <div className="mb-6">
              <div className={`w-full h-1 bg-gradient-to-r ${category.color} rounded-full mb-4`}></div>
              <h3 className="text-xl font-semibold text-white mb-2">{category.title}</h3>
              <p className="text-gray-400 text-sm">
                {category.skills.length} technologies
              </p>
            </div>

            {/* Skills List */}
            <div className="space-y-4">
              {category.skills.map((skill, skillIndex) => (
                <motion.div
                  key={skillIndex}
                  className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                  variants={skillVariants}
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-center space-x-3">
                    <motion.i 
                      className={`${skill.icon} ${skill.color} text-xl group-hover:scale-110 transition-transform`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    />
                    <span className="font-medium text-gray-300 group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  {renderSkillLevel(skill.level, categoryIndex, skillIndex)}
                </motion.div>
              ))}
            </div>

            {/* Category Stats */}
            <motion.div 
              className="mt-6 pt-4 border-t border-gray-700"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: categoryIndex * 0.3 + 0.5 }}
            >
              <div className="flex justify-between text-sm text-gray-400">
                <span>Proficiency</span>
                <span>
                  {Math.round(
                    (category.skills.reduce((sum, skill) => sum + skill.level, 0) / 
                     (category.skills.length * 5)) * 100
                  )}%
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <motion.div 
                  className={`h-2 bg-gradient-to-r ${category.color} rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ 
                    width: `${Math.round(
                      (category.skills.reduce((sum, skill) => sum + skill.level, 0) / 
                       (category.skills.length * 5)) * 100
                    )}%` 
                  }}
                  transition={{ delay: categoryIndex * 0.3 + 0.8, duration: 1 }}
                />
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Additional Info */}
      <motion.div 
        className="mt-16 text-center"
        variants={categoryVariants}
      >
        <p className="text-gray-400 max-w-2xl mx-auto">
          I'm always learning and exploring new technologies in the MERN stack ecosystem. Currently focusing on advanced React patterns, 
          Node.js best practices, and modern web development techniques to build better applications.
        </p>
      </motion.div>
    </motion.section>
  )
}

export default Skills