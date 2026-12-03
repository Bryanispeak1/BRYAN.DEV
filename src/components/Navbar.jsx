const Navbar = () => {
  return (
    <nav className="w-full border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <a href="#" className="text-2xl font-bold tracking-tight text-white">
          BRYAN<span className="text-zinc-500">.DEV</span>
        </a>

        {/* Navigation links */}
        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <a href="#about" className="transition hover:text-white">About</a>
          <a href="#projects" className="transition hover:text-white">Projects</a>
          <a href="#services" className="transition hover:text-white">Services</a>
        </div>

        {/* Contact button */}
        <a
          href="#contact"
          className="rounded-full border border-white/20 px-5 py-2 text-sm text-white transition hover:bg-white hover:text-black"
        >
          Let's Talk ↗
        </a>

      </div>
    </nav>
  )
}

export default Navbar