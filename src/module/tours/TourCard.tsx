"use client";

import Image, { StaticImageData } from "next/image";
import { MapPin } from "lucide-react";

interface TourCardProps {
    imageSrc: string | StaticImageData;
  country: string;
  title: string;
  days: string;
  price: number;
  onClick?: () => void;
}

const TourCard: React.FC<TourCardProps> = ({
  imageSrc,
  country,
  title,
  days,
  price,
  onClick,
}) => {
return (
    <div onClick={onClick} className="cursor-pointer flex flex-col rounded-lg overflow-hidden shadow-md hover:shadow-lg bg-white max-w-xs transform transition-transform duration-300 hover:scale-105">
        {/* Tour Image */}
        <div className="relative w-full h-48">
            <Image
                src={imageSrc}
                alt={title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 18.75rem"
            />
        </div>

        {/* Content */}
        <div className="p-4">
            {/* Top Row */}
            <div className="flex justify-between items-center text-sm text-gray-600">
                <div className="flex items-center gap-1">
                    <MapPin size={14} className="text-blue-600" />
                    <span>{country}</span>
                </div>
                <span className="px-2 py-0.5 bg-blue-100 text-blue-600 rounded-md text-xs font-medium">
                    Tailor Made
                </span>
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold mt-2">{days} - {title}</h3>

            {/* Price */}
            <p className="text-gray-500 text-sm mt-2">
                Starting From
            </p>
            <p className="text-lg font-bold text-gray-800">USD ${price}</p>
        </div>
    </div>
);
};

export default TourCard;
