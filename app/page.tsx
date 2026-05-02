import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProperty from "@/components/FeaturedProperty";
import Amenities from "@/components/Amenities";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Reviews from "@/components/Reviews";
import BookingCTA from "@/components/BookingCTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-brand">
      <Navbar />
      <Hero />
      <FeaturedProperty />
      <Amenities />
      <Gallery />
      <About />
      <Reviews />
      <BookingCTA />
      <Footer />
    </main>
  );
}
