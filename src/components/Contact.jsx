const Contact = ({ contacts }) => (
  <section id="contact" className="section section-contact">
    <div className="container contact-inner">
      <div data-reveal>
        <p className="contact-kicker">05 / Let’s connect</p>
        <h2>Have something <em>in mind?</em></h2>
        <p>For frontend roles, projects, or a conversation about building better web interfaces, I’d be glad to hear from you.</p>
        <a className="contact-email" href={contacts[0].href}>{contacts[0].value} <span aria-hidden="true">↗</span></a>
      </div>
      <div className="contact-links" data-reveal>
        <p>Find me elsewhere</p>
        {contacts.slice(1).map((item) => <a key={item.label} href={item.href} {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}><span>{item.label}</span><span>{item.value}</span><span aria-hidden="true">↗</span></a>)}
        <a href="/Arun-Resume.pdf" download><span>Resume</span><span>Download PDF</span><span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>
)

export default Contact
