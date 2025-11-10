"use client"

import { useEffect, useState, useRef } from "react"
import NavBar from "@/components/nav-bar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Projects from "@/components/projects"
import Skills from "@/components/skills"
import Contact from "@/components/contact"

export default function Home() {
  const [activeSection, setActiveSection] = useState("home")
  const [isScrolling, setIsScrolling] = useState(false)
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true)

      const sections = ["home", "about", "projects", "skills", "contact"]
      let current = "home"

      for (const section of sections) {
        const element = sectionRefs.current[section]
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= window.innerHeight / 2) {
            current = section
          }
        }
      }

      setActiveSection(current)
      setIsScrolling(false)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="overflow-x-hidden bg-black">
      <NavBar activeSection={activeSection} sectionRefs={sectionRefs} />

      {/* Hero Section */}
      <section
        ref={(el) => {
          if (el) sectionRefs.current["home"] = el
        }}
        className="min-h-screen flex items-center justify-center relative"
        id="home"
      >
        <Hero />
      </section>

      {/* About Section */}
      <section
        ref={(el) => {
          if (el) sectionRefs.current["about"] = el
        }}
        className="min-h-screen flex items-center justify-center py-20 px-4"
        id="about"
      >
        <About />
      </section>

      {/* Projects Section */}
      <section
        ref={(el) => {
          if (el) sectionRefs.current["projects"] = el
        }}
        className="min-h-screen flex items-center justify-center py-20 px-4"
        id="projects"
      >
        <Projects />
      </section>

      {/* Skills Section */}
      <section
        ref={(el) => {
          if (el) sectionRefs.current["skills"] = el
        }}
        className="min-h-screen flex items-center justify-center py-20 px-4"
        id="skills"
      >
        <Skills />
      </section>

      {/* Contact Section */}
      <section
        ref={(el) => {
          if (el) sectionRefs.current["contact"] = el
        }}
        className="min-h-screen flex items-center justify-center py-20 px-4"
        id="contact"
      >
        <Contact />
      </section>
    </main>
  )
}
