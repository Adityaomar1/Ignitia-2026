import highlights from "../data/highlights";

function Highlights() {
  return (
    <section className="py-16 px-6 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-8">Highlights</h2>
      <div className="flex flex-col md:flex-row gap-6 justify-center">
        {highlights.map((h) => (
          <div key={h.id} className="p-6 bg-white rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold">{h.title}</h3>
            <p className="mt-2">{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Highlights;
