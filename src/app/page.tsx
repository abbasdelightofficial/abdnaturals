import PendantNavbar from "@/components/PendantNavbar";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Products from "@/components/Products";
import WhyUs from "@/components/WhyUs";
import Journal from "@/components/Journal";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF7F0] flex flex-col selection:bg-[#d8e8dc] selection:text-[#173a28]">
      <PendantNavbar />
      <main className="flex-1">
        <Hero />
        <Philosophy />
        <Products />
        <WhyUs />
        <Journal />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
