import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Events from "./components/Events";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";




function App() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      <Hero />
      <Events />
      <Footer />
      <Gallery />
    </div>
  );
}

export default App;
