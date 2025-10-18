'use client';
import { ChevronDown } from "lucide-react";
import Kandy from "@/assets/images/country/sriLanka/carousel/carousel3.jpeg";
import Image from "next/image";
import TourDetailsCard from "./TourDetailsCard";
import { useState } from "react";


const Itinerary = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className = "flex flex-col gap-3">
          <div className="flex  justify-between cursor-pointer  items-center" onClick={() => setIsOpen(!isOpen)} >
            <div className= "text-xl px-5">
                Day 01  <b>Kandy</b>
            </div>
           
              <div>
              <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
              </div>
          </div>
         <div
            className={`
              transition-all duration-500 overflow-hidden
              ${isOpen ? 'max-h-[125rem] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}
            `}
          >
            <div className="flex flex-col gap-10 px-5 border-l border-gray-200">
              <p className="text-sm text-gray-500">
                Kandy, located in central Sri Lanka, is known for its rich cultural heritage and natural beauty. Home to the sacred Temple of the Tooth and surrounded by lush hills and serene lakes, it offers a unique blend of history, culture, and tranquility. A must-visit destination.
              </p>
              
              <Image src={Kandy} alt="Kandy" className="w-full h-full rounded-xl object-cover"  width={100} height={100} />

              <div className= "px-5">
                Day 01  <b>Activities</b>
              </div>

              <div className="bg-[#f9f9f9] p-10 rounded-xl">
                <ol className="text-sm text-gray-500 flex flex-col gap-2">
                  <li className="list-disc">Welcome at the airport</li>
                  <li className="list-disc">Transfer to Kandy</li>
                  <li className="list-disc">Enjoy a city tour in Kandy</li>
                  <li className="list-disc">Visit Temple of the Tooth Relic</li>
                </ol>
              </div>

              <div className="px-5">
                <b>Kandy Highlights</b>
              </div>

              <div className="grid grid-cols-3 gap-">
                <div className = "flex flex-col gap-2 items-center justify-center">
                  <Image src={Kandy} alt="Kandy" className="w-64 h-[11.25rem] rounded-xl object-cover"  width={100} height={150} />
                  <p className="text-sm text-gray-500"> Temple of the Tooth</p>
                </div>
                <div className = "flex flex-col gap-2 items-center justify-center">
                  <Image src={Kandy} alt="Kandy" className="w-64 h-[11.25rem] rounded-xl object-cover"  width={100} height={150} />
                  <p className="text-sm text-gray-500"> Temple of the Tooth</p>
                </div>
                <div className = "flex flex-col gap-2 items-center justify-center">
                  <Image src={Kandy} alt="Kandy" className="w-64 h-[11.25rem] rounded-xl object-cover"  width={100} height={150} />
                  <p className="text-sm text-gray-500"> Temple of the Tooth</p>
                </div>
                <div className = "flex flex-col gap-2 items-center justify-center">
                  <Image src={Kandy} alt="Kandy" className="w-64 h-[11.25rem] rounded-xl object-cover"  width={100} height={150} />
                  <p className="text-sm text-gray-500"> Temple of the Tooth</p>
                </div>
                <div className = "flex flex-col gap-2 items-center justify-center">
                  <Image src={Kandy} alt="Kandy" className="w-64 h-[11.25rem] rounded-xl object-cover"  width={100} height={150} />
                  <p className="text-sm text-gray-500"> Temple of the Tooth</p>
                </div>
                <div className = "flex flex-col gap-2 items-center justify-center">
                  <Image src={Kandy} alt="Kandy" className="w-64 h-[11.25rem] rounded-xl object-cover"  width={100} height={150} />
                  <p className="text-sm text-gray-500"> Temple of the Tooth</p>
                </div>
              </div>
              <TourDetailsCard />
            </div>
          </div>
        </div>
    )


};

export default Itinerary;