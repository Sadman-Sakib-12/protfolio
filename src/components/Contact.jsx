import React, { useState } from 'react'
import { motion } from 'framer-motion'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I will get back to you soon.')
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    {
      icon: 'fas fa-envelope',
      label: 'Email',
      value: 'sadmansakib8530@gmail.com',
      link: 'mailto:sadmansakib8530@gmail.com',
      color: 'text-red-400'
    },
    {
      icon: 'fas fa-phone',
      label: 'Phone',
      value: '01937636760',
      link: 'tel:01937636760',
      color: 'text-green-400'
    },
    {
      icon: 'fab fa-whatsapp',
      label: 'WhatsApp',
      value: '01937636760',
      link: 'https://wa.me/8801937636760',
      color: 'text-green-500'
    },
    {
      icon: 'fas fa-map-marker-alt',
      label: 'Location',
      value: 'Kishoreganj, Bangladesh',
      link: '#',
      color: 'text-blue-400'
    }
  ]

  const socialLinks = [
    { 
      icon: 'fab fa-github', 
      href: 'https://github.com/sakib-al-hasan', 
      hoverColor: 'hover:text-purple-400',
      label: 'GitHub'
    },
    { 
      icon: 'fab fa-linkedin', 
      href: 'https://linkedin.com/in/your-username', 
      hoverColor: 'hover:text-blue-400',
      label: 'LinkedIn'
    },
    { 
      icon: 'fab fa-facebook', 
      href: 'https://www.facebook.com/SakibAlHasan.a', 
      hoverColor: 'hover:text-blue-500',
      label: 'Facebook'
    }
  ]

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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const formVariants = {
    hidden: { scale: 0.9, opacity: 0 },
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
      className="relative z-10 max-w-6xl mx-auto px-6 py-20 pb-32" 
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <motion.h2 
        className="text-3xl md:text-4xl font-bold text-center mb-8"
        variants={itemVariants}
      >
        Get In <span className="text-white">Touch</span>
      </motion.h2>

      <motion.p 
        className="text-gray-400 text-center max-w-2xl mx-auto mb-16"
        variants={itemVariants}
      >
        I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology. 
        Feel free to reach out through any of the channels below!
      </motion.p>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <motion.div 
          className="space-y-8"
          variants={containerVariants}
        >
          <motion.h3 
            className="text-2xl font-semibold text-purple-400 mb-6"
            variants={itemVariants}
          >
            Contact Information
          </motion.h3>

          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                target={info.link.startsWith('http') ? '_blank' : '_self'}
                rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                className="flex items-center space-x-4 p-4 bg-card-dark/50 rounded-xl border border-gray-800 hover:border-purple-500/30 transition-all duration-300 group"
                variants={itemVariants}
                whileHover={{ 
                  x: 10,
                  backgroundColor: "rgba(255, 255, 255, 0.05)"
                }}
              >
                <motion.div 
                  className={`w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center ${info.color} group-hover:scale-110 transition-transform`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <i className={`${info.icon} text-white`}></i>
                </motion.div>
                <div>
                  <p className="text-gray-400 text-sm">{info.label}</p>
                  <p className="text-white font-medium group-hover:text-purple-300 transition-colors">
                    {info.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Social Links */}
          <motion.div 
            className="pt-8"
            variants={itemVariants}
          >
            <h4 className="text-xl font-semibold text-pink-400 mb-6">Follow Me</h4>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 ${link.hoverColor} hover:border-purple-500 hover:bg-purple-500/10 transition-all duration-300`}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.1,
                    y: -5
                  }}
                  whileTap={{ scale: 0.9 }}
                  title={link.label}
                >
                  <i className={`${link.icon} text-lg`}></i>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Availability Status */}
          <motion.div 
            className="p-6 bg-gradient-to-r from-green-900/20 to-emerald-900/20 rounded-xl border border-green-800/30"
            variants={itemVariants}
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 font-medium">Available for Work</span>
            </div>
            <p className="text-gray-300 text-sm">
              I'm currently available for freelance projects and entry-level opportunities. 
              Let's discuss how we can work together!
            </p>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          className="bg-[#1A1025] p-8 rounded-2xl border border-gray-800 shadow-2xl relative overflow-hidden"
          variants={formVariants}
          whileHover={{ 
            boxShadow: "0 25px 50px rgba(168, 85, 247, 0.1)"
          }}
        >
          <motion.div 
            className="absolute top-0 right-0 w-32 h-32 bg-purple-600 rounded-full blur-[60px] opacity-20 -translate-y-1/2 translate-x-1/2"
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

          <motion.h3 
            className="text-2xl font-semibold text-white mb-6 relative z-10"
            variants={itemVariants}
          >
            Send Me a Message
          </motion.h3>
          
          <motion.form 
            onSubmit={handleSubmit} 
            className="space-y-6 relative z-10"
            variants={containerVariants}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div 
                className="space-y-2"
                variants={itemVariants}
              >
                <label htmlFor="name" className="text-sm font-medium text-gray-400">
                  Full Name *
                </label>
                <motion.input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="w-full bg-[#0B0216] border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
                  required
                  whileFocus={{ 
                    scale: 1.02,
                    borderColor: "#A855F7"
                  }}
                />
              </motion.div>
              
              <motion.div 
                className="space-y-2"
                variants={itemVariants}
              >
                <label htmlFor="email" className="text-sm font-medium text-gray-400">
                  Email Address *
                </label>
                <motion.input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  className="w-full bg-[#0B0216] border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
                  required
                  whileFocus={{ 
                    scale: 1.02,
                    borderColor: "#A855F7"
                  }}
                />
              </motion.div>
            </div>

            <motion.div 
              className="space-y-2"
              variants={itemVariants}
            >
              <label htmlFor="subject" className="text-sm font-medium text-gray-400">
                Subject *
              </label>
              <motion.input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Project Discussion"
                className="w-full bg-[#0B0216] border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
                required
                whileFocus={{ 
                  scale: 1.02,
                  borderColor: "#A855F7"
                }}
              />
            </motion.div>
            
            <motion.div 
              className="space-y-2"
              variants={itemVariants}
            >
              <label htmlFor="message" className="text-sm font-medium text-gray-400">
                Message *
              </label>
              <motion.textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell me about your project or just say hello..."
                rows="6"
                className="w-full bg-[#0B0216] border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition resize-none"
                required
                whileFocus={{ 
                  scale: 1.02,
                  borderColor: "#A855F7"
                }}
              ></motion.textarea>
            </motion.div>
            
            <motion.div 
              className="flex justify-end pt-2"
              variants={itemVariants}
            >
              <motion.button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white font-medium hover:opacity-90 transition glow-purple text-sm flex items-center space-x-2"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 25px rgba(168, 85, 247, 0.7)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-paper-plane"></i>
                <span>Send Message</span>
              </motion.button>
            </motion.div>
          </motion.form>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default Contact