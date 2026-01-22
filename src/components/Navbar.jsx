function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/70 backdrop-blur z-50 px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-pink-500">
        IGNITIA 2026
      </h1>
      <div className="hidden md:flex gap-6 text-white">
        <a href="#events" className="hover:text-pink-400">Events</a>
        <a href="#gallery" className="hover:text-pink-400">Gallery</a>
      </div>
    </nav>
  );
}

export default Navbar;
