import { useEffect, useRef, useState } from 'react'

const getIndiaTime = () => new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
}).format(new Date()).toUpperCase()

const IndiaClock = () => {
  const [time, setTime] = useState(getIndiaTime)

  useEffect(() => {
    const updateTime = () => setTime(getIndiaTime())
    updateTime()
    const timer = window.setInterval(updateTime, 1000)
    document.addEventListener('visibilitychange', updateTime)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', updateTime)
    }
  }, [])

  return <div className="scene-clock"><span className="clock-dot" aria-hidden="true" /><span className="clock-country" aria-hidden="true">India</span><time dateTime={new Date().toISOString()} aria-label={'India time ' + time}>{time}</time></div>
}

const Hero = ({ profile, projects, contacts, experience, education, skills }) => {
  const sceneRef = useRef(null)
  const dialogRef = useRef(null)
  const [activePanel, setActivePanel] = useState(null)
  const [selectedProject, setSelectedProject] = useState(0)

  useEffect(() => {
    const dialog = dialogRef.current
    if (activePanel && !dialog.open) dialog.showModal()
    if (!activePanel && dialog.open) dialog.close()
  }, [activePanel])

  const moveScene = (event) => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    sceneRef.current.style.setProperty('--shift-x', ((x * -18).toFixed(1)) + 'px')
    sceneRef.current.style.setProperty('--shift-y', ((y * -12).toFixed(1)) + 'px')
  }

  const resetScene = () => {
    sceneRef.current.style.setProperty('--shift-x', '0px')
    sceneRef.current.style.setProperty('--shift-y', '0px')
  }

  const email = contacts.find((item) => item.label === 'Email')
  const linkedin = contacts.find((item) => item.label === 'LinkedIn')
  const phone = contacts.find((item) => item.label === 'Phone')

  return (
    <section className="scene" id="top" aria-labelledby="hero-title" ref={sceneRef} onPointerMove={moveScene} onPointerLeave={resetScene}>
      <div className="scene-backdrop" aria-hidden="true" />
      <div className="scene-shade" aria-hidden="true" />
      <div className="scene-grain" aria-hidden="true" />

      <IndiaClock />

      <div className="scene-copy container">
        <p className="scene-eyebrow"><span /> {profile.role} <i>/</i> {profile.location}</p>
        <h1 id="hero-title">Hi, I’m Arun.<br /><em>I build web apps.</em></h1>
        <p>{profile.summary}</p>
        <button type="button" className="scene-cta" onClick={() => setActivePanel('work')}>Step inside my work <span aria-hidden="true">↗</span></button>
      </div>

      <button type="button" className="scene-hotspot hotspot-work" onClick={() => setActivePanel('work')} aria-label="Explore projects on the monitor"><span className="hotspot-ring" /><span className="hotspot-label">01 <b>Work</b></span></button>
      <button type="button" className="scene-hotspot hotspot-about" onClick={() => setActivePanel('about')} aria-label="Open the about notebook"><span className="hotspot-ring" /><span className="hotspot-label">02 <b>About</b></span></button>
      <button type="button" className="scene-hotspot hotspot-contact" onClick={() => setActivePanel('contact')} aria-label="Open the contact envelope"><span className="hotspot-ring" /><span className="hotspot-label">03 <b>Contact</b></span></button>

      <div className="scene-bottom container">
        <div className="scene-dock" aria-label="Explore the portfolio">
          <button type="button" onClick={() => setActivePanel('work')}>Work</button>
          <button type="button" onClick={() => setActivePanel('about')}>About</button>
          <button type="button" onClick={() => setActivePanel('contact')}>Contact</button>
        </div>
        <a className="scene-scroll" href="#work">Scroll to explore <span aria-hidden="true">↓</span></a>
      </div>

      <dialog className={'scene-dialog scene-dialog-' + activePanel} ref={dialogRef} aria-labelledby="scene-panel-title" onClose={() => setActivePanel(null)}>
        <button className="panel-close" type="button" onClick={() => setActivePanel(null)}>← Back to the room</button>
        <p className="panel-scene-brand">Arun Babu</p>
        {activePanel === 'work' && (
          <div className="panel-content panel-content-work">
            <p className="panel-kicker">01 / Selected work</p>
            <h2 id="scene-panel-title">Work for real workflows.</h2>
            <div className="panel-work-layout">
              <div className="panel-work-grid" aria-label="Select a project">
                {projects.map((project, index) => (
                  <button className={selectedProject === index ? 'panel-work-card is-selected' : 'panel-work-card'} type="button" key={project.name} aria-pressed={selectedProject === index} onClick={() => setSelectedProject(index)}>
                    <span>0{index + 1} / 0{projects.length}</span>
                    <i aria-hidden="true">{['↗', '✳', '▥', '◉'][index]}</i>
                    <small>{project.category}</small>
                    <strong>{project.name}</strong>
                  </button>
                ))}
              </div>
              <article className="panel-work-detail" aria-live="polite">
                <div className={'panel-detail-art panel-detail-art-' + (selectedProject + 1)} aria-hidden="true"><span /><span /><span /><span /></div>
                <p className="panel-detail-category">{projects[selectedProject].category}</p>
                <h3>{projects[selectedProject].name}</h3>
                <p>{projects[selectedProject].description}</p>
                <ul>{projects[selectedProject].stack.split(', ').map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            </div>
          </div>
        )}
        {activePanel === 'about' && (
          <div className="panel-content panel-content-about">
            <p className="panel-kicker">02 / About me</p>
            <h2 id="scene-panel-title">A bit more about me.</h2>
            <div className="panel-about-grid">
              <div className="panel-about-story">
                <p>I build responsive React interfaces for business applications, from logistics workflows to reporting forms and dashboards.</p>
                <p>My focus is reusable components, API integration, and small details that make everyday work easier.</p>
                <div>{skills.slice(0, 5).map((skill) => <span key={skill}>{skill}</span>)}</div>
              </div>
              <div className="panel-about-history">
                <h3>Experience</h3>
                {experience.map((item) => <p key={item.company}><strong>{item.title}</strong><span>{item.company}</span><small>{item.period}</small></p>)}
                <h3>Education</h3>
                {education.map((item) => <p key={item.degree}><strong>{item.degree}</strong><span>{item.school}</span><small>{item.period}</small></p>)}
              </div>
            </div>
          </div>
        )}
        {activePanel === 'contact' && (
          <div className="panel-content panel-content-contact">
            <p className="panel-kicker">03 / Get in touch</p>
            <h2 id="scene-panel-title">Let’s connect.</h2>
            <div className="panel-contact-grid">
              <a href={linkedin.href} target="_blank" rel="noopener noreferrer"><span>Connect</span><i className="panel-icon-linkedin" aria-hidden="true">in</i><strong>LinkedIn</strong><b aria-hidden="true">↗</b></a>
              <a href="/Arun-Resume.pdf" target="_blank" rel="noopener noreferrer"><span>Explore my background</span><i aria-hidden="true">▤</i><strong>Resume</strong><b aria-hidden="true">↗</b></a>
              <a href={email.href}><span>Write to me</span><i aria-hidden="true">@</i><strong>{email.value}</strong><b aria-hidden="true">↗</b></a>
              <a href={phone.href}><span>Call</span><i aria-hidden="true">☎</i><strong>{phone.value}</strong><b aria-hidden="true">↗</b></a>
            </div>
          </div>
        )}
        <div className="panel-dock" aria-label="Explore the portfolio">
          {['work', 'about', 'contact'].map((panel) => <button key={panel} type="button" className={activePanel === panel ? 'is-active' : ''} aria-pressed={activePanel === panel} onClick={() => setActivePanel(panel)}>{panel[0].toUpperCase() + panel.slice(1)}</button>)}
        </div>
      </dialog>
    </section>
  )
}

export default Hero
