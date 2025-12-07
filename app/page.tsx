import Hero from "@/components/Hero";
import MoreProducts from "@/components/MoreProducts";
import Benefits from "@/components/Benefits";
import AthletesOpinion from "@/components/AthletesOpinion";
import Testimonials, { CustomerReviews } from "@/components/Testimonials";
import Diferenciais from "@/components/Diferenciais";
import GrowthTop from "@/components/GrowthTop";
import Faq from "@/components/Faq";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";



export default function Page() {
  return (
    <main>
      <Hero />
      <MoreProducts />
      <Benefits />
      <AthletesOpinion />
      <Testimonials />
      <Diferenciais />
      <GrowthTop />
      <Faq />
      <CustomerReviews />
      <Newsletter />
      <Footer />
    </main>
  );
}
