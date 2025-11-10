"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left side - Text */}
        <motion.div variants={itemVariants}>
          <h2 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">About Me</span>
          </h2>
          <div className="space-y-4 text-gray-300">
            <p className="text-lg leading-relaxed">
              I'm a detail-oriented QA Engineer with a strong background in Electrical & Computer Engineering. With
              hands-on experience in software testing, automation, and API testing, I'm passionate about ensuring
              high-quality web and mobile applications.
            </p>
            <p className="text-lg leading-relaxed">
              My expertise spans across multiple testing frameworks and tools, allowing me to design comprehensive test
              strategies and execute automation efficiently. I thrive in Agile environments and collaborate closely with
              development teams to support smooth releases.
            </p>
            <p className="text-lg leading-relaxed">
              Based in Ethiopia, I'm committed to delivering excellence in every project and continuously growing my
              technical skills in QA and software engineering.
            </p>
          </div>
        </motion.div>

        {/* Right side - Info cards */}
        <motion.div variants={itemVariants} className="space-y-4">
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="p-6 rounded-lg border border-cyan-500/30 bg-cyan-500/5 backdrop-blur"
          >
            <h3 className="text-cyan-400 font-semibold text-lg mb-2">Current Role</h3>
            <p className="text-gray-300">QA Engineer at EagleLion</p>
            <p className="text-gray-400 text-sm">08/2024 - Present</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="p-6 rounded-lg border border-purple-500/30 bg-purple-500/5 backdrop-blur"
          >
            <h3 className="text-purple-400 font-semibold text-lg mb-2">Education</h3>
            <p className="text-gray-300">B.E. Electrical & Computer Engineering</p>
            <p className="text-gray-400 text-sm">Jimma University, 2023</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="p-6 rounded-lg border border-cyan-500/30 bg-cyan-500/5 backdrop-blur"
          >
            <h3 className="text-cyan-400 font-semibold text-lg mb-2">Location</h3>
            <p className="text-gray-300">Addis Ababa, Ethiopia</p>
            <p className="text-gray-400 text-sm">Open to remote opportunities</p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}
