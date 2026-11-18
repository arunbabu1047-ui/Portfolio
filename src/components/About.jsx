import SectionTitle from './SectionTitle'

const About = () => (
  <section id="about" className="section">
    <div className="reveal glass">
      <SectionTitle
        eyebrow="About"
        title="Frontend development for business applications"
        description="I work with backend developers, QA engineers, and designers to turn business requirements into interfaces people can use on desktop and mobile."
      />
      <div className="grid grid-cols-1 gap-4 text-sm text-slate-300 md:grid-cols-3 lg:gap-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-white">Reusable Components</p>
          <p className="mt-2">
            Building shared React components for forms, dashboards, and operational tools.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-white">API Integration</p>
          <p className="mt-2">
            Connecting interfaces to backend services so users can retrieve and update records.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-white">Frontend Performance</p>
          <p className="mt-2">
            Debugging UI issues and improving how pages respond across devices.
          </p>
        </div>
      </div>
    </div>
  </section>
)

export default About
