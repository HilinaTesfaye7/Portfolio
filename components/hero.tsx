"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <div className="relative w-full max-w-4xl mx-auto text-center pt-32">
      {/* Background glow elements */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500/10 blur-3xl rounded-full pointer-events-none" />

      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="relative z-10">
        {/* Profile Image */}
        <motion.div variants={itemVariants} className="mb-12">
          <motion.div
            className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 p-1"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
          >
            <div
              className="w-full h-full rounded-full bg-black flex items-center justify-center text-6xl font-bold neon-glow"
              style={{
                background: "linear-gradient(135deg, #1a3a3a 0%, #2d1b4d 100%)",
              }}
            >
              HT
            </div>
          </motion.div>
        </motion.div>

        {/* Name and Title */}
        <motion.div variants={itemVariants}>
          <h1 className="text-6xl md:text-7xl font-bold mb-4 text-white tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-white to-purple-400 bg-clip-text text-transparent">
              Hilina Tesfaye
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div variants={itemVariants}>
          <p className="text-xl md:text-2xl text-cyan-400 font-semibold mb-6">QA Engineer & Automation Specialist</p>
        </motion.div>

        {/* Description */}
        <motion.div variants={itemVariants}>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            Detail-oriented QA Engineer with hands-on experience in software testing, automation, and API testing.
            Passionate about ensuring high-quality web and mobile applications.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-cyan-500 text-black font-semibold rounded-lg hover:bg-cyan-400 transition-colors neon-glow"
          >
            View My Work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-purple-500 text-purple-400 font-semibold rounded-lg hover:bg-purple-500/10 transition-colors"
          >
            Get in Touch
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="flex justify-center"
        >
          <ArrowDown className="text-cyan-400 w-6 h-6" />
        </motion.div>
      </motion.div>
    </div>
  )
}
