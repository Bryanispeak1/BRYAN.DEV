const services = [
  {
    number: '01',
    title: 'Website Development',
    description:
      'Building modern websites that help businesses establish a professional online presence.',
    tags: ['React', 'JavaScript', 'Web Design'],
  },
  {
    number: '02',
    title: 'Responsive Design',
    description:
      'Creating adaptable interfaces that provide a consistent experience across mobile, tablet and desktop.',
    tags: ['Tailwind CSS', 'CSS', 'UI'],
  },
  {
    number: '03',
    title: 'API Integration',
    description:
      'Connecting web applications to external APIs to deliver dynamic content and useful functionality.',
    tags: ['REST APIs', 'JSON', 'JavaScript'],
  },
  {
    number: '04',
    title: 'Website Redesign',
    description:
      'Improving existing websites with cleaner layouts, better usability and a more modern appearance.',
    tags: ['UI Improvements', 'Frontend'],
  },
]

const Services = () => {
  return (
    <section
      id="services"
      className="mx-auto max-w-7xl px-6 py-28"
    >
      {/* Heading */}
      <div className="mb-14">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-zinc-500">
          04 / Services
        </p>

        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          What I can <span className="text-zinc-500">do.</span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
          Practical web development services focused on
          functionality, usability and thoughtful design.
        </p>
      </div>

      {/* Services grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.number}
            className="group rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.04] sm:p-9"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs tracking-widest text-zinc-500">
                {service.number}
              </span>

              <span className="text-xl text-zinc-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white">
                ↗
              </span>
            </div>

            <h3 className="mt-10 text-xl font-semibold text-white sm:text-2xl">
              {service.title}
            </h3>

            <p className="mt-4 max-w-md text-sm leading-7 text-zinc-400">
              {service.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-500"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services