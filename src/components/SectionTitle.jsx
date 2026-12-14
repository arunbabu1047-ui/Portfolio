const SectionTitle = ({ number, eyebrow, title, description }) => (
  <div className="section-heading" data-reveal>
    <div className="section-kicker"><span>{number}</span><span>{eyebrow}</span></div>
    <div className="section-heading-copy">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  </div>
)

export default SectionTitle
