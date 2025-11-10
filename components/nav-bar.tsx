"use client"

import { motion } from "framer-motion"

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
]

export default function NavBar({ activeSection, sectionRefs }: any) {
  const handleScroll = (sectionId: string) => {
    const element = sectionRefs.current[sectionId]
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center"
    >
      <motion.div
        className="mt-8 px-8 py-4 backdrop-blur-md border border-cyan-900/30 rounded-full flex gap-8 items-center"
        style={{
          background: "rgba(10, 10, 10, 0.7)",
          boxShadow: "0 0 20px rgba(0, 212, 255, 0.1)",
        }}
      >
        {sections.map((section) => (
          <motion.button
            key={section.id}
            onClick={() => handleScroll(section.id)}
            className="relative text-sm font-medium transition-colors"
            whileHover={{ color: "#00d4ff" }}
            whileTap={{ scale: 0.95 }}
          >
            <span className={`${activeSection === section.id ? "text-cyan-400" : "text-gray-300"}`}>
              {section.label}
            </span>

            {activeSection === section.id && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </motion.div>
    </motion.nav>
  )
}
