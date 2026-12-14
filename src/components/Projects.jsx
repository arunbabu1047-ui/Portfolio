import SectionTitle from './SectionTitle'

const ProjectVisual = ({ index }) => {
  if (index === 0) return (
    <div className="art-ui art-logistics">
      <div className="art-ui-top"><span /><span /></div>
      <div className="art-route"><i /><b /><b /><b /></div>
      <div className="art-ui-foot"><span /><span /><span /></div>
    </div>
  )
  if (index === 1) return (
    <div className="art-ui art-incident">
      <div className="art-ui-top"><span /><span /></div>
      <div className="art-form"><span /><span /><span /><i>✓</i></div>
      <div className="art-ui-foot"><span /><span /></div>
    </div>
  )
  if (index === 2) return (
    <div className="art-ui art-dashboard">
      <div className="art-ui-top"><span /><span /></div>
      <div className="art-kpis"><span /><span /><span /></div>
      <div className="art-bars"><b /><b /><b /><b /><b /><b /></div>
    </div>
  )
  return (
    <div className="art-ui art-event">
      <div className="art-event-orb" />
      <div className="art-event-lines"><span /><span /><span /></div>
      <div className="art-event-ticket"><i /><i /></div>
    </div>
  )
}

const Projects = ({ projects }) => (
  <section id="work" className="section section-work">
    <div className="container">
      <SectionTitle number="01" eyebrow="Selected work" title="Projects with purpose." description="Interfaces built for real workflows, from daily operations to incident reporting." />
      <div className="project-grid">
        {projects.map((project, index) => (
          <article className={'project-card project-card-' + (index + 1)} key={project.name} data-reveal>
            <div className="project-art" aria-hidden="true">
              <span className="art-index">{String(index + 1).padStart(2, '0')} / 0{projects.length}</span>
              <ProjectVisual index={index} />
              <span className="art-cross">✳</span>
            </div>
            <div className="project-body">
              <p className="project-type">{project.category}</p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <ul className="tag-list" aria-label="Technologies used">
                {project.stack.split(', ').map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default Projects
