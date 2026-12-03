const skills = [
  {
    name: 'HTML5',
    category: 'Markup',
    description: 'Building structured web content.',
    level: 'Comfortable',
  },
  {
    name: 'CSS3',
    category: 'Styling',
    description: 'Creating responsive interfaces.',
    level: 'Comfortable',
  },
  {
    name: 'JavaScript',
    category: 'Programming',
    description: 'Building interactive web experiences.',
    level: 'Learning & building',
  },
  {
    name: 'React',
    category: 'Frontend',
    description: 'Developing component-based applications.',
    level: 'Learning & building',
  },
  {
    name: 'Git',
    category: 'Version Control',
    description: 'Tracking changes in projects.',
    level: 'Comfortable',
  },
  {
    name: 'GitHub',
    category: 'Collaboration',
    description: 'Managing and publishing repositories.',
    level: 'Comfortable',
  },
]

const Skills = () => {
  return (
    <section
      id="skills"
      className="mx-auto max-w-7xl px-6 py-28"
    >
      {/* Section heading */}
      <div className="mb-14">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-zinc-500">
          02 / Tech Stack
        </p>

        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Tools of the <span className="text-zinc-500">trade.</span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
          Technologies and tools Bryan uses while exploring,
          learning and building for the web.
        </p>
      </div>

      {/* Skills grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, index) => (
          <div
            key={skill.name}
            className="group rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.05]"
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="text-xs text-zinc-500">
                0{index + 1}
              </span>

              <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-wider text-zinc-500">
                {skill.category}
              </span>
            </div>

            <h3 className="text-xl font-semibold text-white">
              {skill.name}
            </h3>

            <p className="mt-2 text-sm leading-6 text-zinc-400">
              {skill.description}
            </p>

            <div className="mt-6 border-t border-white/10 pt-4">
              <span className="text-xs text-zinc-500">
                {skill.level}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills