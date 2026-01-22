function Hero() {
  return (
    <section className="h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl md:text-7xl font-extrabold drop-shadow-lg">
        IGNITIA 2026 🔥
      </h1>

      <p className="mt-6 text-xl md:text-2xl max-w-2xl">
        Ignite the Fire Within
      </p>

      <div className="mt-10 flex gap-6">
        <button className="px-8 py-3 bg-black/80 rounded-full hover:scale-105 transition">
          Register Now
        </button>

        <button className="px-8 py-3 border border-white rounded-full hover:bg-white hover:text-black transition">
          Explore Events
        </button>
      </div>
    </section>
  );
}

export default Hero;
