import SectionTitle from "./SectionTitle";

const Contact = ({ contacts }) => (
  <section id="contact" className="section">
    <div className="reveal glass shine">
      <SectionTitle
        eyebrow="Contact"
        title="Let's build something together"
        description="Reach out for collaborations, freelance work, or full-time roles."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
        {contacts.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-white/10 bg-white/5 p-4 wrap-anywhere lg:p-5"
          >
            <p className="text-xs uppercase tracking-widest text-slate-400">
              {item.label}
            </p>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="mt-3 block text-sm text-cyan-300 underline-offset-4 transition hover:text-cyan-200 hover:underline"
              >
                {item.value}
              </a>
            ) : (
              <p className="mt-3 text-sm text-white">{item.value}</p>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-3 text-center sm:mt-10 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
        <a
          href="/Arun-Resume.pdf"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
          download
        >
          Download Resume (PDF)
        </a>
        <a
          href="mailto:arunbabu1047@gmail.com?subject=Schedule%20a%20Call"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40"
        >
          Schedule a Call
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
