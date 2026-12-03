import cinePulse from '../assets/cine-pulse.png'
import pearTree from '../assets/pear-tree-inn.png'

const projects = [
  {
    number: '01',
    name: 'Cine Pulse',
    type: 'Movie Discovery & Streaming',
    description:
      'A movie discovery platform featuring movie information, search functionality, favourites, watchlists and an anime section.',
    image: cinePulse,
    technologies: ['React', 'JavaScript', 'TMDB API'],
    link: 'https://movable-pied.vercel.app/',
  },
  {
    number: '02',
    name: 'Pear Tree Inn',
    type: 'Hotel Website Demonstration',
    description:
      'An independent website demonstration designed to showcase hotel accommodation, lounge facilities and reservation information.',
    image: pearTree,
    technologies: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://clever-khapse-19d239.netlify.app/',
  },
]

const Projects = () => {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-6 py-28"
    >
      <div className="mb-14">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-zinc-500">
          03 / Selected Work
        </p>

        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Things I've <span className="text-zinc-500">built.</span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
          A collection of projects, experiments and ideas
          brought to life through code.
        </p>
      </div>

      <div className="grid gap-10">
        {projects.map((project) => (
          <article
            key={project.number}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition hover:border-white/25"
          >
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={`${project.name} website screenshot`}
                className="h-auto w-full object-cover transition duration-700 group-hover:scale-[1.02]"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs tracking-widest text-zinc-500">
                  PROJECT {project.number}
                </span>

                <span className="text-xs text-zinc-500">
                  {project.type}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold text-white sm:text-3xl">
                {project.name}
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-zinc-400"
              >
                View Live Project <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects