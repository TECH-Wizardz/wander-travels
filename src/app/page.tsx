import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import OurSuccess from "@/components/OurSuccess";
import TrendingDestinations from "@/components/TrendingDestinations";
import WhyChooseUs from "@/components/WhyChooseUs";
import VacationOptions from "@/components/VacationOptions";
import GetAQuote from "@/components/GetAQoute";
import Footer from "@/components/Footer";

export default function Home() {
  return (
<div>
   <Navbar />
   <Hero />
   <HowItWorks />
   <TrendingDestinations/>
   <WhyChooseUs/>
   <OurSuccess/>
   <VacationOptions/>
   <GetAQuote />
   <Footer />
</div>
  );
}
