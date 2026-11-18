import SectionTitle from './SectionTitle'

const Education = ({ education }) => (
  <section id="education" className="section">
    <div className="reveal glass">
      <SectionTitle
        eyebrow="Education"
        title="Computer applications degrees"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
        {education.map((item) => (
          <div key={item.degree} className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
            <p className="text-sm text-slate-400">{item.period}</p>
            <h3 className="mt-3 text-lg font-semibold text-white">{item.degree}</h3>
            <p className="mt-1 text-sm text-cyan-300">{item.school}</p>
            <p className="mt-3 text-sm text-slate-300">CGPA {item.cgpa}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Education
