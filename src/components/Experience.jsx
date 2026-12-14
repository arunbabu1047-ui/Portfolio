import SectionTitle from './SectionTitle'

const Experience = ({ experience }) => (
  <section id="experience" className="section section-experience">
    <div className="container">
      <SectionTitle number="02" eyebrow="Experience" title="Where I’ve worked." description="Building responsive products with designers, backend developers, and QA teams." />
      <div className="timeline">
        {experience.map((item, index) => (
          <article className="timeline-item" key={item.company} data-reveal>
            <div className="timeline-marker" aria-hidden="true">0{index + 1}</div>
            <div className="timeline-content">
              <div className="timeline-head"><div><h3>{item.title}</h3><p>{item.company}</p></div><span>{item.period}</span></div>
              <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default Experience
