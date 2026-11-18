import { useEffect } from 'react'
import {
  certifications,
  contacts,
  education,
  experience,
  languages,
  profile,
  projects,
  skills,
  techStack,
  tools,
} from './data'
import About from './components/About'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Languages from './components/Languages'
import Projects from './components/Projects'
import Skills from './components/Skills'
import TechStack from './components/TechStack'
import Tools from './components/Tools'

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const section = document.getElementById(window.location.hash.slice(1))
    section?.scrollIntoView({ behavior: 'instant' })

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="background-grid" />
        <div className="absolute left-0 top-0 size-[min(500px,100vw)] -translate-x-1/3 -translate-y-1/3 rounded-full bg-cyan-400/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 size-[min(520px,100vw)] translate-x-1/4 translate-y-1/3 rounded-full bg-amber-300/20 blur-[140px]" />
        <div className="orbit left-1/2 top-32 hidden -translate-x-1/2 opacity-30 sm:block" />
        <div className="orbit right-[-260px] top-1/2 hidden opacity-20 lg:block" />
      </div>

      <Header name={profile.name} />
      <Hero profile={profile} projectCount={projects.length} />
      <About />
      <Skills skills={skills} />
      <Experience experience={experience} />
      <Projects projects={projects} />
      <Education education={education} />
      <Tools tools={tools} />
      <TechStack techStack={techStack} />
      <Certifications certifications={certifications} />
      <Languages languages={languages} />
      <Contact contacts={contacts} />
      <Footer name={profile.name} />
    </div>
  )
}

export default App
