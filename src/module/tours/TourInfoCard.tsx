"use client";

import Image from "next/image";
import { Settings2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function TourInfoCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (!cardRef.current) return;

      const card = cardRef.current;
      const footer = document.querySelector('footer');
      
      if (!footer) return;

      const cardRect = card.getBoundingClientRect();
      const footerRect = footer.getBoundingClientRect();
      
      // Check if the card would overlap with the footer
      const wouldOverlap = cardRect.bottom > footerRect.top;
      
      if (wouldOverlap) {
        setIsSticky(false);
        // Position the card just above the footer
        const maxTop = footerRect.top - cardRect.height - 20; // 20px margin
        card.style.top = `${maxTop}px`;
      } else {
        setIsSticky(true);
        card.style.top = '20px'; // Reset to original sticky position
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`w-[500px] bg-white shadow-md rounded-lg p-6 ${
        isSticky ? 'sticky top-5' : 'absolute'
      }`}
    >
      {/* Header Section - Destination and Type */}
      <div className="mb-6 flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm mb-2">Destination</p>
          <div className="flex items-center gap-3">
            {/* Country placeholder */}
            <div className="w-6 h-6 rounded-full overflow-hidden bg-gray-200">
              <Image
                src="/placeholder-country.png"
                alt="Country"
                width={24}
                height={24}
                className="object-cover"
              />
            </div>
            <p className="font-medium text-gray-800">Sri Lanka</p>
          </div>
        </div>

        <div>
          <p className="text-gray-500 text-sm mb-2">Type of tour</p>
          <div className="flex items-center gap-1.5 text-sm bg-green-50 text-green-700 px-3 py-1.5 rounded-md">
            <Settings2 size={14} />
            <span>Tailor Made</span>
          </div>
        </div>
      </div>

      {/* Duration Section */}
      <div className="mb-6">
        <p className="text-gray-500 text-sm mb-2">Duration</p>
        <p className="text-gray-800 font-medium flex items-center gap-3">
          3 Days 2 Nights{" "}
          <a href="#" className="text-green-700 text-sm underline hover:text-green-800 transition-colors">
            Show Inclusions
          </a>
        </p>
      </div>

      {/* Price Section */}
      <div className="mb-8">
        <p className="text-gray-500 text-sm mb-1">Starting at</p>
        <h2 className="text-2xl font-bold mb-1">
          USD <span className="text-3xl">$290</span>
        </h2>
        <p className="text-gray-500 text-sm">Per Person</p>
      </div>

      {/* Expert Info Section */}
      <div className="mb-6 flex items-start gap-4">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
          <Image
            src="/placeholder-profile.png"
            alt="Profile"
            width={48}
            height={48}
            className="object-cover"
          />
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-800 mb-2">Hello! I'm Rashmi</p>
          <p className="text-gray-600 text-sm leading-relaxed">
            Your dedicated Destination Expert. We are online{" "}
            <span className="font-semibold">24/7</span> & feel free to connect
            with us by clicking the Chat Now button or Get a Quote.{" "}
            <span className="font-semibold text-gray-800">
              Let's plan your dream getaway!
            </span>
          </p>
        </div>
      </div>

      {/* Button Section */}
      <div>
        <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-full font-medium transition-colors duration-200">
          Get a Quote
        </button>
        <p className="text-xs text-gray-400 text-center mt-2">
          *Our reply time is almost instant
        </p>
      </div>
    </div>
  );
}
