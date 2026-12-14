import { useEffect } from 'react'
import { certifications, contacts, education, experience, languages, profile, projects, skills, techStack, tools } from './data'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'

function App() {
  useEffect(() => {
    const initialSection = document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
    if (initialSection) {
      window.scrollTo(0, initialSection.getBoundingClientRect().top + window.scrollY - 78)
    }

    const elements = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('in-view'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header name={profile.name} />
      <main id="main">
        <Hero profile={profile} projects={projects} contacts={contacts} experience={experience} education={education} skills={skills} />
        <Projects projects={projects} />
        <Experience experience={experience} />
        <Skills skills={skills} techStack={techStack} tools={tools} />
        <About education={education} certifications={certifications} languages={languages} />
        <Contact contacts={contacts} />
      </main>
      <Footer name={profile.name} />
    </>
  )
}

export default App
