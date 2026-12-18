import { useEffect, useRef, useState } from 'react'
import { FiArrowDown, FiArrowRight, FiArrowUp, FiArrowUpRight, FiChevronLeft, FiChevronRight, FiLinkedin, FiMenu, FiPhone, FiX } from 'react-icons/fi'
import { certifications, contacts, education, experience, languages, profile, projects, skills, techStack, tools } from './data'
import Skills from './components/Skills'

const resumeUrl = '/Arun-Resume.pdf'

const getIndiaTime = () => new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
}).format(new Date()).toUpperCase()

function IndiaClock() {
  const [time, setTime] = useState(getIndiaTime)

  useEffect(() => {
    const update = () => setTime(getIndiaTime())
    const timer = window.setInterval(update, 1000)
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  return <div className="hero-clock"><span className="clock-light" aria-hidden="true" /><span>India</span><time aria-label={'Current time in India ' + time}>{time}</time></div>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={'site-header' + (scrolled ? ' is-scrolled' : '')}>
      <div className="header-inner shell">
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Arun Babu, back to top">Arun Babu<span>.</span></a>
        <nav id="main-navigation" className={'header-nav' + (menuOpen ? ' is-open' : '')} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#expertise" onClick={closeMenu}>Skills</a>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Resume <FiArrowUpRight aria-hidden="true" /></a>
        </nav>
        <a className="header-contact" href="#contact">Get in touch <span><FiArrowUpRight aria-hidden="true" /></span></a>
        <button className="menu-toggle" type="button" aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <FiX /> : <FiMenu />}</button>
      </div>
    </header>
  )
}

function Hero() {
  const heroRef = useRef(null)

  const movePortrait = (event) => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    heroRef.current?.style.setProperty('--pointer-x', (x * 18).toFixed(1) + 'px')
    heroRef.current?.style.setProperty('--pointer-y', (y * 12).toFixed(1) + 'px')
  }

  const resetPortrait = () => {
    heroRef.current?.style.setProperty('--pointer-x', '0px')
    heroRef.current?.style.setProperty('--pointer-y', '0px')
  }

  return (
    <section className="hero" id="top" ref={heroRef} onPointerMove={movePortrait} onPointerLeave={resetPortrait}>
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-lines" aria-hidden="true" />
      <div className="hero-inner shell">
        <p className="hero-hello">Hello, I&apos;m <strong>Arun Babu.</strong></p>
        <h1 className="hero-name"><span className="sr-only">Arun Babu, React frontend developer</span><span aria-hidden="true">ARUN</span></h1>
        <div className="hero-portrait-wrap" aria-hidden="true"><div className="portrait-halo" /><img src="/arun-portrait.webp" alt="" fetchPriority="high" /></div>
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> React frontend developer</span>
          <h2>I make complex work feel simple on screen.</h2>
          <p>{profile.summary}</p>
          <a className="text-link" href="#work">Explore my work <FiArrowDown aria-hidden="true" /></a>
        </div>
        <aside className="hero-info" aria-label="Current role">
          <span className="mini-label">Currently · Bengaluru</span>
          <strong>Building web apps at<br />Elyon IoT.</strong>
          <div className="hero-info-stats"><span><b>04</b>Featured projects</span><span><b>02</b>Companies</span></div>
          <IndiaClock />
        </aside>
        <a className="hero-scroll" href="#about">Scroll to explore <FiArrowDown aria-hidden="true" /></a>
      </div>
    </section>
  )
}

function SectionHeading({ number, label, title, description }) {
  return (
    <div className="section-heading" data-reveal>
      <p className="section-label"><span>{number}</span>{label}</p>
      <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
    </div>
  )
}

function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="shell">
        <SectionHeading number="01" label="About" title={<>Useful interfaces.<br /><em>Clearer days.</em></>} description="I build responsive React applications for teams handling logistics, incident reports, and everyday operations." />
        <div className="about-layout">
          <div className="about-lead" data-reveal><p>My work sits where product design meets real business needs: reusable components, connected data, and details that help people get through their day.</p><a className="text-link" href="#experience">See my experience <FiArrowDown aria-hidden="true" /></a></div>
          <div className="about-principles">
            <article data-reveal><span>01</span><h3>Make it clear.</h3><p>Turn busy workflows into interfaces people can understand quickly.</p></article>
            <article data-reveal><span>02</span><h3>Make it reusable.</h3><p>Build consistent React components that are easier to extend.</p></article>
            <article data-reveal><span>03</span><h3>Make it work.</h3><p>Connect the UI to APIs, refine performance, and check it across screen sizes.</p></article>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectVisual({ index }) {
  return (
    <div className={'project-visual project-visual-' + index} aria-hidden="true">
      <div className="visual-orb" />
      <div className="visual-window">
        <div className="visual-toolbar"><span /><span /><span /><i>{['Route view', 'Incident report', 'Overview', 'Event guide'][index]}</i></div>
        {index === 0 && <div className="visual-map"><div className="map-route" /><span className="map-pin pin-one" /><span className="map-pin pin-two" /><span className="map-pin pin-three" /><div className="map-card"><small>Shipment status</small><strong>On the move</strong><i /></div></div>}
        {index === 1 && <div className="visual-form"><div className="form-heading"><span>New incident</span><i>● Draft</i></div><div className="form-field wide" /><div className="form-field" /><div className="form-field" /><div className="form-row"><span>Priority</span><b>Medium</b></div><div className="form-button">Submit report</div></div>}
        {index === 2 && <div className="visual-dashboard"><div className="dashboard-metrics"><span><i /><b>Activity</b></span><span><i /><b>Reports</b></span><span><i /><b>Trends</b></span></div><div className="dashboard-chart"><span /><span /><span /><span /><span /><span /><span /><span /></div><div className="dashboard-lines"><i /><i /><i /></div></div>}
        {index === 3 && <div className="visual-event"><small>EXPERIENCE THE FUTURE</small><strong>THE NEXT<br />BIG EVENT.</strong><div><span>Speakers</span><span>Schedule</span><span>Venue</span></div></div>}
      </div>
      <span className="visual-index">0{index + 1} / 04</span>
    </div>
  )
}

function Work() {
  const railRef = useRef(null)
  const dialogRef = useRef(null)
  const [activeProject, setActiveProject] = useState(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (activeProject !== null && !dialog.open) dialog.showModal()
    if (activeProject === null && dialog.open) dialog.close()
  }, [activeProject])

  const scrollRail = (direction) => {
    const rail = railRef.current
    if (!rail) return
    const card = rail.querySelector('.project-card')
    rail.scrollBy({ left: direction * ((card?.getBoundingClientRect().width || 440) + 24), behavior: 'smooth' })
  }

  return (
    <section className="work-section section-pad" id="work">
      <div className="shell">
        <SectionHeading number="02" label="Selected work" title={<>Built for the work<br /><em>behind the scenes.</em></>} description="A selection of applications and sites I have helped build, from operations tools to public event experiences." />
        <div className="rail-controls" data-reveal><span>Browse projects</span><div><button type="button" aria-label="Previous projects" onClick={() => scrollRail(-1)}><FiChevronLeft /></button><button type="button" aria-label="Next projects" onClick={() => scrollRail(1)}><FiChevronRight /></button></div></div>
      </div>
      <div className="project-rail" ref={railRef}>
        {projects.map((project, index) => <button className="project-card" type="button" key={project.name} data-reveal onClick={() => setActiveProject(index)}><ProjectVisual index={index} /><span className="project-card-meta">{project.category}<FiArrowUpRight aria-hidden="true" /></span><h3>{project.name}</h3><p>{project.description}</p></button>)}
      </div>
      <dialog className="project-dialog" ref={dialogRef} onClose={() => setActiveProject(null)} onClick={(event) => { if (event.target === dialogRef.current) setActiveProject(null) }} aria-labelledby="project-dialog-title">
        {activeProject !== null && <div className="project-dialog-body"><button className="dialog-close" type="button" aria-label="Close project details" onClick={() => setActiveProject(null)}><FiX /></button><ProjectVisual index={activeProject} /><span className="mini-label">{projects[activeProject].category}</span><h2 id="project-dialog-title">{projects[activeProject].name}</h2><p>{projects[activeProject].description}</p><ul>{projects[activeProject].stack.split(', ').map((item) => <li key={item}>{item}</li>)}</ul><button className="dialog-next" type="button" onClick={() => setActiveProject((activeProject + 1) % projects.length)}>Next project <FiArrowRight aria-hidden="true" /></button></div>}
      </dialog>
    </section>
  )
}

function Experience() {
  return (
    <section className="experience-section section-pad" id="experience">
      <div className="shell">
        <SectionHeading number="03" label="Experience" title={<>The work<br /><em>so far.</em></>} description="Building React interfaces with teams that ship and maintain real applications." />
        <div className="experience-list">{experience.map((item) => <article className="experience-item" key={item.company} data-reveal><span className="experience-period">{item.period}</span><div><h3>{item.title}</h3><p className="experience-company">{item.company}</p><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></div><FiArrowUpRight aria-hidden="true" /></article>)}</div>
      </div>
    </section>
  )
}

function Background() {
  return (
    <section className="background-section section-pad" id="background">
      <div className="shell">
        <SectionHeading number="05" label="Background" title={<>Curiosity in code.<br /><em>Grounded in practice.</em></>} />
        <div className="background-grid">
          <div data-reveal><span className="mini-label">Education</span>{education.map((item) => <article key={item.degree}><small>{item.period}</small><h3>{item.degree}</h3><p>{item.school}</p></article>)}</div>
          <div data-reveal><span className="mini-label">Certification</span>{certifications.map((item) => <article key={item.name}><h3>{item.name}</h3><p>{item.issuer}</p></article>)}<span className="mini-label language-label">Languages</span><p>{languages.join(' · ')}</p></div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const email = contacts.find((item) => item.label === 'Email')
  const phone = contacts.find((item) => item.label === 'Phone')
  const linkedin = contacts.find((item) => item.label === 'LinkedIn')

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="shell contact-inner">
        <span className="section-label" data-reveal><span>06</span>Contact</span>
        <h2 data-reveal>Let&apos;s build<br /><em>something useful.</em></h2>
        <p data-reveal>Have a frontend role or a project in mind? I&apos;d be glad to hear about it.</p>
        <a className="contact-email" href={email.href} data-reveal>{email.value}<FiArrowUpRight aria-hidden="true" /></a>
        <div className="contact-links" data-reveal><a href={linkedin.href} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a><a href={phone.href}><FiPhone aria-hidden="true" /> {phone.value}</a><a href={resumeUrl} target="_blank" rel="noopener noreferrer"><FiArrowUpRight aria-hidden="true" /> Resume</a></div>
      </div>
    </section>
  )
}

function App() {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -45px 0px' })
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main"><Hero /><About /><Work /><Experience /><Skills skills={skills} techStack={techStack} tools={tools} /><Background /><Contact /></main>
      <footer className="site-footer"><div className="shell"><span>© {new Date().getFullYear()} Arun Babu</span><a href="#top">Back to top <FiArrowUp aria-hidden="true" /></a></div></footer>
    </>
  )
}

export default App
