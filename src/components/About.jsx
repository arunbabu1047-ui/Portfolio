import SectionTitle from './SectionTitle'

const About = ({ education, certifications, languages }) => (
  <section id="about" className="section section-about">
    <div className="container">
      <SectionTitle number="04" eyebrow="About" title="A bit more about me." />
      <div className="about-grid">
        <div className="about-intro" data-reveal>
          <p>I turn business requirements into interfaces people can use comfortably on desktop and mobile. My work spans reusable React components, API integration, and frontend debugging.</p>
          <p>I enjoy collaborating across design, backend, and QA to make the details of a product feel considered.</p>
          <div className="language-line"><span>Languages</span><strong>{languages.join(' · ')}</strong></div>
        </div>
        <div className="credentials" data-reveal>
          <div className="credential-block">
            <h3>Education</h3>
            {education.map((item) => <div className="credential" key={item.degree}><div><strong>{item.degree}</strong><span>{item.school} · CGPA {item.cgpa}</span></div><span>{item.period}</span></div>)}
          </div>
          <div className="credential-block">
            <h3>Certification</h3>
            {certifications.map((item) => <div className="credential" key={item.name}><div><strong>{item.name}</strong><span>{item.issuer}</span></div></div>)}
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default About
