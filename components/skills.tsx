"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

const skillsData = [
  {
    category: "Testing & QA",
    skills: [
      { name: "Manual Testing", level: 90 },
      { name: "Test Automation", level: 85 },
      { name: "API Testing", level: 80 },
      { name: "Regression Testing", level: 85 },
    ],
  },
  {
    category: "Tools & Frameworks",
    skills: [
      { name: "Playwright", level: 85 },
      { name: "Cypress", level: 75 },
      { name: "Selenium", level: 70 },
      { name: "Postman", level: 80 },
    ],
  },
  {
    category: "Programming & CI/CD",
    skills: [
      { name: "JavaScript", level: 80 },
      { name: "Java", level: 70 },
      { name: "GitHub", level: 85 },
      { name: "CI/CD (Basic)", level: 65 },
    ],
  },
  {
    category: "Collaboration & Tools",
    skills: [
      { name: "Jira", level: 85 },
      { name: "Agile/Scrum", level: 80 },
      { name: "Problem Solving", level: 90 },
      { name: "Communication", level: 85 },
    ],
  },
]

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
      className="w-full max-w-5xl mx-auto"
    >
      <motion.div variants={itemVariants} className="text-center mb-16">
        <h2 className="text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Skills & Expertise
          </span>
        </h2>
        <p className="text-gray-300">Comprehensive skill set in QA, automation, and software testing</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {skillsData.map((category, idx) => (
          <motion.div key={idx} variants={itemVariants}>
            <div className="p-6 rounded-lg border border-gray-700/50 bg-gradient-to-br from-gray-900 to-black">
              <h3 className="text-xl font-bold mb-6 text-cyan-400">{category.category}</h3>

              <div className="space-y-4">
                {category.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-cyan-400 text-sm">{skill.level}%</span>
                    </div>
                    <motion.div
                      className="h-2 rounded-full bg-gray-800 overflow-hidden"
                      initial={{ width: 0 }}
                      animate={inView ? { width: "100%" } : { width: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    >
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-500"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                      />
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
