import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All Works')
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'PawMart',
      description: 'A full-stack pet care platform where users can adopt pets and book appointments with verified veterinarians. It features a carousel for featured pets and a seamless UI for browsing animal profiles.',
      image: 'https://i.ibb.co.com/LDzSDwjr/Annotation-2026-01-05-215917.jpg',
      tech: 'React.js, Tailwind CSS, Firebase',
      techColor: 'bg-blue-900/30 text-blue-300 border-blue-800',
      category: 'Web App',
      mainTech: ['React.js', 'Tailwind CSS', 'Firebase Authentication', 'Node.js', 'MongoDB'],
      liveLink: 'https://stirring-faloodeh-1e5b7f.netlify.app',
      githubLink: 'https://github.com/sakib-al-hasan',
      challenges: [
        'Implementing a real-time filtering system for pet categories (cats, dogs, birds)',
        'Ensuring the UI remained responsive on smaller mobile screens',
        'Managing complex state for pet adoption workflows',
        'Integrating Firebase authentication with custom user profiles'
      ],
      improvements: [
        'Integrating a real-time chat feature between pet shelters and potential adopters',
        'Adding a payment gateway for donation support',
        'Implementing push notifications for appointment reminders',
        'Adding a pet health tracking system for adopted pets'
      ]
    },
    {
      id: 2,
      title: 'TutorConnect (Tutor Finder)',
      description: 'A platform designed to simplify the search for private tutors. It allows students to filter tutors by subject, qualification, and price, while managing their tuition schedules through a personal dashboard.',
      image: 'https://i.ibb.co.com/GvnFXm7z/Annotation-2026-01-05-215854.jpg',
      tech: 'React.js, Context API, Express.js',
      techColor: 'bg-green-900/30 text-green-300 border-green-800',
      category: 'Web App',
      mainTech: ['React.js', 'Context API', 'Express.js', 'MongoDB', 'DaisyUI'],
      liveLink: 'https://etuitionbd-b71b0.web.app',
      githubLink: 'https://github.com/sakib-al-hasan',
      challenges: [
        'Managing complex state for the "Verified Tutor" badge system',
        'Ensuring search functionality was optimized to handle hundreds of tutor listings without lag',
        'Creating an intuitive dashboard for both students and tutors',
        'Implementing efficient filtering and sorting algorithms'
      ],
      improvements: [
        'Adding a review and rating system for tutors',
        'Implementing video-calling integration for remote learning sessions',
        'Creating automated scheduling system with calendar integration',
        'Adding progress tracking and performance analytics'
      ]
    },
    {
      id: 3,
      title: 'Green Earth',
      description: 'A niche e-commerce site focused on environmental sustainability. Users can browse various categories like Fruit Trees, Medicinal Plants, and Timber Trees, adding their selections to a dynamic sidebar shopping cart.',
      image: 'https://i.ibb.co.com/Wpkch7pZ/Green-Erath.jpg',
      tech: 'HTML5, CSS3, JavaScript ES6+',
      techColor: 'bg-emerald-900/30 text-emerald-300 border-emerald-800',
      category: 'Web App',
      mainTech: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'LocalStorage', 'Cart Management'],
      liveLink: 'https://sakib-al-hasan.github.io/green-earth',
      githubLink: 'https://github.com/sakib-al-hasan',
      challenges: [
        'Syncing the "Cart" state so that totals update instantly when a user removes an item',
        'Creating a clean, categorized sidebar navigation that doesn\'t clutter the mobile view',
        'Implementing efficient LocalStorage management for cart persistence',
        'Designing an intuitive product categorization system'
      ],
      improvements: [
        'Implementing a "Planting Guide" for each tree purchased',
        'Adding a loyalty program where users earn points for every tree planted to encourage reforestation',
        'Integrating payment gateway for secure transactions',
        'Creating a tree planting impact tracker and environmental dashboard'
      ]
    }
  ]

  const filters = ['All Works', 'Web App', 'UI Design']

  const filteredProjects = activeFilter === 'All Works' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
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

  const projectVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "backOut"
      }
    },
    exit: {
      scale: 0.8,
      opacity: 0,
      transition: {
        duration: 0.3
      }
    }
  }

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.2
      }
    }
  }

  return (
    <motion.section 
      className="relative z-10 max-w-7xl mx-auto px-6 py-20" 
      id="projects"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <motion.h2 
        className="text-3xl md:text-4xl font-bold text-center mb-8"
        variants={itemVariants}
      >
        My <span className="text-white">Projects</span>
      </motion.h2>
      
      <motion.p 
        className="text-gray-400 text-center max-w-2xl mx-auto mb-12"
        variants={itemVariants}
      >
        Here are my recent projects that showcase my skills in full-stack development, 
        responsive design, and modern web technologies. Each project demonstrates different aspects of web development from frontend to backend integration.
      </motion.p>

      <motion.div 
        className="flex justify-center space-x-4 mb-12"
        variants={containerVariants}
      >
        {filters.map((filter) => (
          <motion.button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-2 rounded-full text-sm font-medium shadow-lg transition ${
              activeFilter === filter
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                : 'bg-[#1A1025] border border-gray-700 text-gray-400 hover:text-white'
            }`}
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              y: -2
            }}
            whileTap={{ scale: 0.95 }}
          >
            {filter}
          </motion.button>
        ))}
      </motion.div>
      
      <motion.div 
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        layout
      >
        <AnimatePresence mode="wait">
          {filteredProjects.map((project) => (
            <motion.div 
              key={project.id} 
              className="bg-[#1A1025] rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500/50 transition group"
              variants={projectVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              layout
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 40px rgba(168, 85, 247, 0.1)"
              }}
            >
              <div className="h-48 overflow-hidden relative">
                <motion.img 
                  alt={project.title} 
                  className="w-full h-full object-cover" 
                  src={project.image}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <motion.button 
                    onClick={() => setSelectedProject(project)}
                    className="px-4 py-2 bg-white text-black rounded-lg font-medium hover:scale-110 transition flex items-center space-x-2"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <i className="fas fa-eye"></i>
                    <span>View Details</span>
                  </motion.button>
                </div>
              </div>
              
              <motion.div 
                className="p-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-2">{project.description}</p>
                <div className="flex justify-between items-center">
                  <motion.span 
                    className={`text-xs px-3 py-1 rounded-full border ${project.techColor}`}
                    whileHover={{ scale: 1.05 }}
                  >
                    {project.tech}
                  </motion.span>
                  <motion.button 
                    onClick={() => setSelectedProject(project)}
                    className="text-sm font-bold text-pink-500 hover:text-pink-400 flex items-center gap-1 transition"
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View More <i className="fas fa-arrow-right text-xs"></i>
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-card-dark rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-800"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="relative">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover rounded-t-2xl"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>

              <div className="p-8">
                {/* Project Info */}
                <div className="mb-8">
                  <h3 className="text-3xl font-bold text-white mb-4">{selectedProject.title}</h3>
                  <p className="text-gray-300 leading-relaxed mb-6">{selectedProject.description}</p>
                  
                  {/* Links */}
                  <div className="flex space-x-4 mb-6">
                    <a
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:opacity-90 transition flex items-center space-x-2"
                    >
                      <i className="fas fa-external-link-alt"></i>
                      <span>Live Demo</span>
                    </a>
                    <a
                      href={selectedProject.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 border border-gray-600 text-gray-300 rounded-lg font-medium hover:border-purple-500 hover:text-white transition flex items-center space-x-2"
                    >
                      <i className="fab fa-github"></i>
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>

                {/* Technology Stack */}
                <div className="mb-8">
                  <h4 className="text-xl font-semibold text-purple-400 mb-4 flex items-center">
                    <i className="fas fa-tools mr-2"></i>
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.mainTech.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-purple-900/30 text-purple-300 rounded-full text-sm border border-purple-800/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Challenges */}
                <div className="mb-8">
                  <h4 className="text-xl font-semibold text-pink-400 mb-4 flex items-center">
                    <i className="fas fa-mountain mr-2"></i>
                    Challenges Faced
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-start space-x-3 text-gray-300">
                        <i className="fas fa-chevron-right text-pink-400 mt-1 flex-shrink-0"></i>
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Future Improvements */}
                <div>
                  <h4 className="text-xl font-semibold text-cyan-400 mb-4 flex items-center">
                    <i className="fas fa-lightbulb mr-2"></i>
                    Future Improvements
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.improvements.map((improvement, index) => (
                      <li key={index} className="flex items-start space-x-3 text-gray-300">
                        <i className="fas fa-plus text-cyan-400 mt-1 flex-shrink-0"></i>
                        <span>{improvement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}

export default Projects