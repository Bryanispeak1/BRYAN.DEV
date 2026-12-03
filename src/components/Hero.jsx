const Hero = () => {
  return (
    <section className="relative mx-auto flex min-h-[85vh] max-w-7xl flex-col justify-center px-6 py-20">

      {/* Background decoration */}
      <div className="pointer-events-none absolute right-10 top-20 h-72 w-72 rounded-full bg-white/[0.03] blur-3xl" />

      {/* Introduction label */}
      <div className="mb-8 flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-zinc-500">
          Frontend Developer
        </p>
      </div>

      {/* Main heading */}
      <h1 className="max-w-5xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
        Turning ideas into
        <span className="block text-zinc-500">
          digital reality.
        </span>
      </h1>

      {/* Description */}
      <p className="mt-8 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
        I build modern, responsive and interactive web experiences
        using React and JavaScript. Focused on clean interfaces,
        meaningful functionality and continuous improvement.
      </p>

      {/* Buttons */}
      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition hover:bg-zinc-300"
        >
          Explore my work ↗
        </a>

        <a
          href="#contact"
          className="rounded-full border border-white/20 px-7 py-3 text-sm text-white transition hover:border-white"
        >
          Get in touch
        </a>
      </div>

      {/* Bottom detail */}
      <div className="mt-24 flex items-center justify-between border-t border-white/10 pt-6 text-xs uppercase tracking-widest text-zinc-600">
        <span>Based in Nigeria</span>
        <span>React · JavaScript · Web Development</span>
      </div>

    </section>
  )
}

export default Hero