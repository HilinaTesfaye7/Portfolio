"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Mail, Linkedin, Github, Phone } from "lucide-react"

const socialLinks = [
  {
    icon: Mail,
    label: "Email",
    href: "mailto:fetitesfa@gmail.com",
    color: "from-cyan-400 to-cyan-600",
  },
  {
    icon: Phone,
    label: "Phone",
    href: "tel:+251983744700",
    color: "from-purple-400 to-purple-600",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/hilina-tesfaye-49002321a",
    color: "from-blue-400 to-blue-600",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/HilinaTesfaye7",
    color: "from-gray-300 to-gray-500",
  },
]

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="w-full max-w-4xl mx-auto text-center"
    >
      <motion.h2 variants={itemVariants} className="text-5xl font-bold mb-6">
        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Get In Touch</span>
      </motion.h2>

      <motion.p variants={itemVariants} className="text-gray-300 text-lg mb-12 max-w-2xl mx-auto">
        I'm always open to discussing new projects, opportunities, or just having a chat about QA engineering and
        technology.
      </motion.p>

      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
        {socialLinks.map((social, index) => {
          const Icon = social.icon
          return (
            <motion.a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="relative group"
            >
              <div
                className={`absolute inset-0 rounded-lg bg-gradient-to-r ${social.color} opacity-0 group-hover:opacity-100 blur transition-opacity duration-300`}
              />
              <div className="relative px-6 py-4 rounded-lg bg-black border border-gray-700 hover:border-gray-500 group-hover:glow-pulse transition-all duration-300 flex items-center gap-3">
                <Icon
                  className={`w-6 h-6 text-gray-300 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:${social.color} group-hover:bg-clip-text transition-all`}
                />
                <span className="font-semibold text-gray-300 group-hover:text-white transition-colors">
                  {social.label}
                </span>
              </div>
            </motion.a>
          )
        })}
      </motion.div>

      {/* Contact Form or Additional Info */}
      <motion.div
        variants={itemVariants}
        className="p-8 rounded-lg border border-gray-700/50 bg-gradient-to-br from-gray-900 to-black backdrop-blur"
      >
        <h3 className="text-2xl font-bold mb-4 text-cyan-400">Available for Collaboration</h3>
        <p className="text-gray-300 mb-4">
          Whether you need a QA specialist for your project, want to discuss testing strategies, or have a full-time
          opportunity, I'd love to hear from you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href="mailto:fetitesfa@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-cyan-400 text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all neon-glow"
          >
            Send Email
          </motion.a>
          <motion.a
            href="tel:+251983744700"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-purple-500 text-purple-400 font-semibold rounded-lg hover:bg-purple-500/10 transition-all"
          >
            Call Me
          </motion.a>
        </div>
      </motion.div>

      <motion.p variants={itemVariants} className="mt-12 text-gray-500 text-sm">
        © 2025 Hilina Tesfaye. Designed & developed with passion for excellence.
      </motion.p>
    </motion.div>
  )
}
