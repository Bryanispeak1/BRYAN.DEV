const About = () => {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-6 py-28"
    >
      {/* Section heading */}
      <div className="mb-12">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-zinc-500">
          01 / About
        </p>

        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Behind the <span className="text-zinc-500">code.</span>
        </h2>
      </div>

      <div className="grid gap-12 md:grid-cols-2">

        {/* Introduction */}
        <div>
          <h3 className="text-2xl font-medium leading-relaxed text-white sm:text-3xl">
            Bryan is a developer who enjoys turning ideas into
            functional digital experiences.
          </h3>
        </div>

        {/* Description */}
        <div className="space-y-5 text-sm leading-8 text-zinc-400 sm:text-base">
          <p>
            With a growing foundation in frontend development,
            he focuses on building modern and responsive web
            applications using React and JavaScript.
          </p>

          <p>
            His work involves exploring APIs, developing
            interactive interfaces and understanding how
            different parts of a web application work together.
          </p>

          <p>
            Constantly learning and experimenting, Bryan
            approaches every project as an opportunity to
            improve his skills and create something meaningful.
          </p>
        </div>

      </div>
    </section>
  )
}

export default About