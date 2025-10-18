'use client';

import Breadcrumbs from "@/components/Breadcrumbs";
import TourCard from "@/module/tours/TourCard";
import TourSideBar from "@/components/TourSideBar";
import SriLanka3DaysTour from "../../assets/images/country/sriLanka/3-days-a-quick-adventure.jpeg";
import GatewayTourCard from "@/module/tours/GateWayHolidayCard";
import { useRouter } from "next/navigation";

const TourPage = () => {
  const router = useRouter();

  // Example handler for TourCard
  const handleTourCardClick = () => {
    router.push('/tour/sri-lanka/3-days-a-quick-adventure');
  };

  // Example handler for GatewayTourCard
  const handleGatewayCardClick = () => {
    router.push('/tour/maldives/triton-prestige-maafushi');
  };

  return (
    <div className="mt-8 md:mt-12 lg:mt-16 xl:mt-20 px-4 md:px-8 lg:px-12 xl:px-50">
      <Breadcrumbs />
      <h1 className="text-3xl my-10"> <b>Tours</b> & Destinations</h1>
      <div className="flex gap-10">
        <TourSideBar />
        <div>
          <h1 className="text-2xl">
            <b>Tailor</b> Made Tours
          </h1>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(12)].map((_, idx) => (
              <TourCard
                key={idx}
                imageSrc={SriLanka3DaysTour}
                country="Sri Lanka"
                title="3 Days - A Quick Adventure"
                days="3"
                price={290}
                onClick={handleTourCardClick}
               
              />
            ))}
          </div>
          <h1 className="text-2xl my-10">
            <b>Getaway</b> Holidays
          </h1>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(7)].map((_, idx) => (
              <GatewayTourCard
                key={idx}
                imageSrc={SriLanka3DaysTour}
                location="Maldives"
                badgeText="Getaway"
                title="Triton Prestige Maafushi"
                rating={4}
                blurb="Triton Prestige Seaview & Spa is a newly built 4-star beachfront hotel, featuring modern facilities and a serene lagoon perfect for watersports."
                durationLabel="4 Days 3 Nights"
                travelWindow="Travel From Oct 1 – Dec 20, 2025"
                bookBefore="Book before: Nov 30, 2025"
                currency="USD"
                price={735}
                onClick={handleGatewayCardClick}
              />
            ))}
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default TourPage;
