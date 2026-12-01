import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Products from "@/components/Products";
import WhyUs from "@/components/WhyUs";
import Journal from "@/components/Journal";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex-1 bg-[#FAF7F0] flex flex-col">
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
