import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import OurSuccess from "@/components/OurSuccess";
import TrendingDestinations from "@/components/TrendingDestinations";
import WhyChooseUs from "@/components/WhyChooseUs";
import VacationOptions from "@/components/VacationOptions";
import GetAQuote from "@/components/GetAQoute";


export default function Home() {
  return (
<div>
 
   <Hero />
   <HowItWorks />
   <TrendingDestinations/>
   <WhyChooseUs/>
   <OurSuccess/>
   <VacationOptions/>
   <GetAQuote />

</div>
  );
}
