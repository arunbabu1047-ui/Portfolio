import SectionTitle from './SectionTitle'

const Experience = ({ experience }) => (
  <section id="experience" className="section">
    <div className="reveal glass">
      <SectionTitle
        eyebrow="Experience"
        title="Professional experience"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
        {experience.map((item) => (
          <div key={item.company} className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
            <p className="text-sm text-slate-400">{item.period}</p>
            <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-1 text-sm text-cyan-300">{item.company}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-300">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Experience
