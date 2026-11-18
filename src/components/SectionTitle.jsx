const SectionTitle = ({ eyebrow, title, description }) => (
  <div className="mb-6 max-w-2xl sm:mb-10">
    <p className="text-xs uppercase tracking-[0.25em] text-slate-400 sm:text-sm">{eyebrow}</p>
    <h2 className="mt-3 text-2xl font-semibold text-balance text-white sm:mt-4 sm:text-4xl">{title}</h2>
    {description ? <p className="mt-3 text-base text-slate-300">{description}</p> : null}
  </div>
)

export default SectionTitle
