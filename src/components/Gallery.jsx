import g1 from "../assets/images/gallery1.jpg";
import g2 from "../assets/images/gallery2.jpg";
import g3 from "../assets/images/gallery3.jpg";

function Gallery() {
  return (
    <section className="py-20 px-6 bg-black">
      <h2 className="text-4xl font-bold text-center mb-12">
        Moments from IGNITIA ✨
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {[g1, g2, g3].map((img, i) => (
          <img
            key={i}
            src={img}
            alt="Ignitia Gallery"
            className="rounded-xl hover:scale-105 transition"
          />
        ))}
      </div>
    </section>
  );
}

export default Gallery;
