import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import About from "@/components/About";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-bg">
      <div className="h-24 bg-dark-bg">
        <Navbar />
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Location />
        <Footer />
      </div>
    </main>
  );
}
