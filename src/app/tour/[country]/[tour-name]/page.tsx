'use client';
import Breadcrumbs from "@/components/Breadcrumbs";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import TourSummery from '@/module/tours/TourSummery';
import TourInfoCard from '@/module/tours/TourInfoCard';
import Itinerary from '@/module/tours/Itinerary';
import CoverageDetails from '@/module/tours/CoverageDetails';
// Import carousel images
import carousel1 from '@/assets/images/country/sriLanka/carousel/carousel1.webp';
import carousel2 from '@/assets/images/country/sriLanka/carousel/carousel2.jpeg';
import carousel3 from '@/assets/images/country/sriLanka/carousel/carousel3.jpeg';
import carousel4 from '@/assets/images/country/sriLanka/carousel/carousel4.jpeg';
import carousel5 from '@/assets/images/country/sriLanka/carousel/carousel5.jpeg';
import carousel6 from '@/assets/images/country/sriLanka/carousel/carousel6.jpeg';
import carousel7 from '@/assets/images/country/sriLanka/carousel/carousel7.jpeg';
import carousel8 from '@/assets/images/country/sriLanka/carousel/carousel8.jpeg';
import carousel9 from '@/assets/images/country/sriLanka/carousel/carousel9.jpeg';
import carousel10 from '@/assets/images/country/sriLanka/carousel/carousel10.jpeg';

const TourPageView = () => {
  return <div>
   <div className="mt-8 md:mt-12 lg:mt-16 xl:mt-20 px-4 md:px-8 lg:px-12 xl:px-16">
    <Breadcrumbs />
   
    <div className="relative flex gap-10">
      <div className="max-w-[56.25rem] relative flex flex-col gap-10 align-center justify-center">
      <h1 className="text-3xl "> <b> Sri Lanka </b> 3 Days - A Quick Adventure</h1>  
      <Swiper
        modules={[Pagination, Navigation]}
        slidesPerView={1}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={true}
        width={900}
        height={450}
        onSlideChange={() => console.log('slide change')}
        onSwiper={(swiper) => console.log(swiper)}
        style={{
          '--swiper-pagination-color': '#3b82f6',
          '--swiper-pagination-bullet-size': '0.75rem',
          '--swiper-pagination-bullet-inactive-color': '#94a3b8',
          '--swiper-pagination-bullet-inactive-opacity': '0.5',
          
        } as React.CSSProperties}
        className="w-[56.25rem] h-[28.125rem]"
      >
      <SwiperSlide>
        <div className="w-[56.25rem] h-[28.125rem] overflow-hidden rounded-lg">
          <Image 
            src={carousel1} 
            alt="Sri Lanka Carousel 1" 
    width={700} 
    height={500}
         
            className="w-full h-full object-cover"
          />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="w-[56.25rem] h-[28.125rem] overflow-hidden rounded-lg">
          <Image 
            src={carousel2} 
            alt="Sri Lanka Carousel 2" 
    width={700} 
    height={500}
            className="w-full h-full object-cover"
          />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="w-[56.25rem] h-[28.125rem] overflow-hidden rounded-lg">
          <Image 
            src={carousel3} 
            alt="Sri Lanka Carousel 3" 
    width={700} 
    height={500}
           
            className="w-full h-full object-cover"
          />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="w-[56.25rem] h-[28.125rem] overflow-hidden rounded-lg">
          <Image 
            src={carousel4} 
            alt="Sri Lanka Carousel 4" 
            width={700} 
            height={500}
            className="w-full h-full object-cover"
          />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="w-[56.25rem] h-[28.125rem] overflow-hidden rounded-lg">
          <Image 
            src={carousel5} 
            alt="Sri Lanka Carousel 5" 
            width={700} 
            height={500}
            className="w-full h-full object-cover"
          />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="w-[56.25rem] h-[28.125rem] overflow-hidden rounded-lg">
          <Image 
            src={carousel6} 
            alt="Sri Lanka Carousel 6" 
            width={700} 
            height={500}
            className="w-full h-full object-cover"
          />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="w-[56.25rem] h-[28.125rem] overflow-hidden rounded-lg">
          <Image 
            src={carousel7} 
            alt="Sri Lanka Carousel 7" 
              width={700} 
            height={500}
        
            className="w-full h-full object-cover"
          />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="w-[56.25rem] h-[28.125rem] overflow-hidden rounded-lg">
          <Image 
            src={carousel8} 
            alt="Sri Lanka Carousel 8" 
            width={700} 
            height={500}
            className="w-full h-full object-cover"
          />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="w-[56.25rem] h-[28.125rem] overflow-hidden rounded-lg">
          <Image 
            src={carousel9} 
            alt="Sri Lanka Carousel 9" 
              width={700} 
              height={500}
            className="w-full h-full object-cover"
          />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="w-[56.25rem] h-[28.125rem] overflow-hidden rounded-lg">
          <Image 
            src={carousel10} 
            alt="Sri Lanka Carousel 10" 
            width={700} 
            height={500}
            className="w-full h-full object-cover"
          />
        </div>
      </SwiperSlide>  
      </Swiper>
      <TourSummery />
      <div>
      <Itinerary />
      <Itinerary />
      </div>
   
      <CoverageDetails />
      </div>
      <div className="flex-shrink-0">
        <TourInfoCard />
      </div>
    </div>


   </div>



  </div>;
}

export default TourPageView;