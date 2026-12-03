const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-10">

        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">

          {/* Branding */}
          <div>
            <a
              href="#"
              className="text-2xl font-bold tracking-tight text-white"
            >
              BRYAN<span className="text-zinc-500">.DEV</span>
            </a>

            <p className="mt-2 text-xs text-zinc-500">
              Building ideas into digital experiences.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-6 text-xs text-zinc-500">
            <a href="#about" className="transition hover:text-white">
              About
            </a>

            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>

            <a href="#services" className="transition hover:text-white">
              Services
            </a>

            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>

        </div>

        {/* Bottom footer */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-zinc-600">
            © {currentYear} BRYAN.DEV. All rights reserved.
          </p>

          <a
            href="#"
            className="text-xs text-zinc-600 transition hover:text-white"
          >
            Back to top ↑
          </a>

        </div>

      </div>
    </footer>
  )
}

export default Footer