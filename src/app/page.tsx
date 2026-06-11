import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
import { About } from "@/components/sections/About";
import { Reviews } from "@/components/sections/Reviews";
import { LocationMap } from "@/components/sections/LocationMap";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products />
        <About />
        <Reviews />
        <LocationMap />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
