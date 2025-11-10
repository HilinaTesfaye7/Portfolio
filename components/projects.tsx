"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { ExternalLink } from "lucide-react"
import { link } from "fs"

const projectsData = [
  {
    title: "Dashen Superapp",
    description:
      "Performed functional and regression testing on web and mobile features. Automated key regression test cases using Playwright, reducing manual testing time significantly.",
    tags: ["Playwright", "Regression Testing", "Mobile QA"],
    color: "from-cyan-500 to-blue-500",
    link: "https://example.com/dashen-superapp"
  },
  {
    title: "CashGo",
    description:
      "Contributed to QA testing of features, validating functionality and reporting bugs. Ensured smooth user experience across transactions.",
    tags: ["API Testing", "Bug Tracking", "Jira"],
    color: "from-purple-500 to-pink-500",
    link: "https://example.com/dashen-superapp"
  },
  {
    title: "Event Booking App",
    description:
      "Verified end-to-end booking flows including payments and notifications, ensuring smooth user experience across all workflows.",
    tags: ["E2E Testing", "Payment Testing", "Cypress"],
    color: "from-cyan-400 to-purple-400",
    link: "https://example.com/dashen-superapp"
  },
  {
    title: "GuzoGo",
    description:
      "Tested travel/transport booking features, validating search, booking, and payment workflows to ensure smooth user experience.",
    tags: ["Booking System", "API Testing", "Performance"],
    color: "from-green-500 to-emerald-500",
    link: "https://example.com/dashen-superapp"
  },
  {
    title: "Gift Ethiopia",
    description:
      "Contributed to QA testing of features, validating functionality and reporting bugs for a gift marketplace application.",
    tags: ["Functional Testing", "Bug Reporting", "Selenium"],
    color: "from-orange-500 to-red-500",
    link: "https://example.com/dashen-superapp"
  },
  {
    title: "Ecommerce App",
    description:
      "Performed functional and performance testing on shopping and checkout workflows to ensure reliability and speed.",
    tags: ["Performance Testing", "Checkout", "Load Testing"],
    color: "from-pink-500 to-rose-500",
    link: "https://example.com/dashen-superapp"
  },
]

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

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
      className="w-full max-w-6xl mx-auto"
    >
      <motion.h2 variants={itemVariants} className="text-5xl font-bold mb-4 text-center">
        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Projects</span>
      </motion.h2>
      <motion.p variants={itemVariants} className="text-center text-gray-300 mb-16">
        Featured works showcasing my QA and testing expertise
      </motion.p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectsData.map((project, index) => (
          <motion.div key={index} variants={itemVariants} whileHover={{ y: -10 }} className="group relative">
            <div
              className={`absolute inset-0 rounded-lg bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-20 blur transition-opacity duration-300`}
            />
            <div className="relative p-6 rounded-lg border border-gray-700/50 bg-gradient-to-br from-gray-900 to-black backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300">
              {/* Neon border effect on hover */}
              <motion.div
                className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none"
                style={{
                  boxShadow: `inset 0 0 20px rgba(0, 212, 255, 0.2)`,
                }}
              />

              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>

                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-semibold text-sm"
                >
                  Learn More
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
