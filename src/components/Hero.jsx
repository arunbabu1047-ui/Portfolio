const Hero = ({ profile, projectCount }) => (
  <section className="section grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-14">
    <div className="reveal">
      <p className="text-xs uppercase tracking-[0.25em] text-slate-400 sm:text-sm">
        {profile.role}
      </p>
      <h1 className="mt-4 text-[clamp(2rem,1.1rem+4vw,3.75rem)] leading-[1.1] font-semibold text-balance text-white sm:mt-6">
        Building <span className="gradient-text">React applications</span> for
        everyday workflows.
      </h1>
      <p className="mt-5 max-w-xl text-base text-slate-300 sm:mt-6 sm:text-lg">{profile.summary}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
        <a
          href="#projects"
          className="pulse-ring rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-300"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40"
        >
          Contact Me
        </a>
      </div>
      <div className="mt-6 flex flex-wrap gap-2 text-sm text-slate-300 sm:mt-10 sm:gap-4">
        <span className="chip">React.js</span>
        <span className="chip">Material UI</span>
        <span className="chip">REST APIs</span>
      </div>
    </div>

    <div className="reveal glass shine">
      <p className="text-sm text-slate-400">Current Role</p>
      <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
        {profile.currentCompany}
      </h2>
      <p className="mt-2 text-sm text-slate-300">{profile.location}</p>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-widest text-slate-400">
            Domain
          </p>
          <p className="mt-2 text-lg font-semibold text-white">Logistics</p>
          <p className="mt-2 text-sm text-slate-300">
            Responsive interfaces for operational workflows.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-widest text-slate-400">
            Focus
          </p>
          <p className="mt-2 text-lg font-semibold text-white">
            Reusable UI
          </p>
          <p className="mt-2 text-sm text-slate-300">
            React components connected to REST APIs.
          </p>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-gradient-to-r from-cyan-400/15 via-white/5 to-amber-300/10 p-4 sm:mt-8 sm:px-6 sm:py-5">
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400">
            Highlight
          </p>
          <p className="mt-2 text-lg font-semibold text-white">
            {projectCount} featured projects
          </p>
        </div>
        <div aria-hidden="true" className="float-slow size-10 shrink-0 rounded-full border border-white/20 bg-white/10 sm:size-14" />
      </div>
    </div>
  </section>
);

export default Hero;
