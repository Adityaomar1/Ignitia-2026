import heroBg from "../assets/images/hero-bg.jpg";

function Hero() {
  return (
    <section
      className="h-screen bg-cover bg-center relative flex items-center justify-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 text-center px-4">
        <h1 className="text-6xl md:text-7xl font-extrabold text-white drop-shadow-lg">
          IGNITIA 2026 🔥
        </h1>

        <p className="mt-6 text-xl md:text-2xl text-gray-200">
          Ignite the Fire Within
        </p>

        <div className="mt-10 flex gap-6 justify-center">
          <button className="px-8 py-3 bg-pink-500 rounded-full text-lg hover:bg-pink-600 transition">
            Register Now
          </button>
          <button className="px-8 py-3 border border-white text-white rounded-full hover:bg-white hover:text-black transition">
            Explore Events
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
