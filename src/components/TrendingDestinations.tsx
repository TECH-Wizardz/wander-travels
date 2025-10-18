
'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import SrilankaImg from '../assets/images/country/sriLanka/srilankaTrending.jpeg'
import MaldivesImg from '../assets/images/country/maldives/maldivesTrending.jpeg'
import VietnamImg from '../assets/images/country/vietnam/vietnamTrending.jpeg'
import IndonesiaImg from '../assets/images/country/indonesia/indonesiaTrending.jpeg'
import DubaiImg from '../assets/images/country/dubai/dubaiTrending.jpeg'
import CambodiaImg from '../assets/images/country/cambodia/cambodiaTrending.jpeg'
import SingapureImg from '../assets/images/country/singapore/singaporeTrending.jpeg'

import 'swiper/css';
import 'swiper/css/navigation';





  const destinations = [
    { name: "Sri Lanka", tours: "30+ Tours", experts: "60+ Destination Experts", img: SrilankaImg.src },
    { name: "Maldives", tours: "60+ Tours", experts: "30+ Destination Experts", img: MaldivesImg.src },
    { name: "Vietnam", tours: "20+ Tours", experts: "20+ Destination Experts", img: VietnamImg.src },
    { name: "Indonesia", tours: "15+ Tours", experts: "10+ Destination Experts", img: IndonesiaImg.src },
    { name: "Dubai", tours: "25+ Tours", experts: "15+ Destination Experts", img: DubaiImg.src },
    { name: "Cambodia", tours: "10+ Tours", experts: "5+ Destination Experts", img: CambodiaImg.src },
    { name: "Singapore", tours: "18+ Tours", experts: "8+ Destination Experts", img: SingapureImg.src },
  ];

const TrendingDestinations = () => {
  return (
    <section className="my-8 md:my-12 lg:my-16 xl:my-20 px-4 md:px-8 lg:px-12 xl:px-16">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl">
          <span className="font-bold">Trending</span> Destinations
        </h1>
        <button className="bg-black text-white text-sm font-md px-6 py-3 rounded-full hover:bg-gray-800 transition cursor-pointer ml-10">
          Explore More
        </button>
      </div>

 <Swiper
  modules={[Navigation, Autoplay]}
  navigation
  spaceBetween={20}
  slidesPerView={4}
  loop={true}
  autoplay={{
    delay: 3000, // 3 seconds between slides
    disableOnInteraction: false, // keeps autoplay even after user interacts
  }}
  breakpoints={{
    320: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 4 },
  }}
>
  {destinations.map((d, i) => (
    <SwiperSlide key={i}>
      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          backgroundImage: `url(${d.img})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '25rem',
        }}
      >
        <div className="absolute bottom-0 left-0 p-4 text-white bg-gradient-to-t from-black/60 w-full">
          <h2 className="text-xl font-bold">{d.name}</h2>
          <p>{d.tours}</p>
          <p>{d.experts}</p>
        </div>
      </div>
    </SwiperSlide>
  ))}
</Swiper>
    </section>
  );
};

export default TrendingDestinations;
