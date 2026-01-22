function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-pink-500">
          IGNITIA 2026
        </h1>

        <div className="space-x-6 hidden md:block">
          <a href="#events" className="hover:text-pink-400">
            Events
          </a>
          <a href="#" className="hover:text-pink-400">
            Schedule
          </a>
          <a href="#" className="hover:text-pink-400">
            Sponsors
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
