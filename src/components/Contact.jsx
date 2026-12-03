const Contact = () => {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-6 py-28"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] px-7 py-16 sm:px-14 sm:py-20">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/[0.04] blur-3xl" />

        <div className="relative z-10">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-zinc-500">
            05 / Get in touch
          </p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Have an idea?
            <span className="block text-zinc-500">
              Let's build it.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-8 text-zinc-400 sm:text-base">
            Bryan is open to discussing web development projects,
            collaborations and opportunities to create something
            meaningful.
          </p>

          {/* Contact links */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="mailto:lordbryan351@gmail.com"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-zinc-300"
            >
              Send an Email ↗
            </a>

            <a
              href="https://wa.me/2349166488550"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-7 py-3.5 text-sm text-white transition hover:border-white hover:bg-white/5"
            >
              WhatsApp ↗
            </a>
          </div>

          <div className="mt-16 border-t border-white/10 pt-6">
            <p className="text-xs uppercase tracking-widest text-zinc-600">
              Nigeria · Available for freelance projects
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact