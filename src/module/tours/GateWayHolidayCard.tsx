"use client";

import Image, { StaticImageData } from "next/image";
import { Star, CalendarRange, Clock, MapPin } from "lucide-react";
import { useState } from "react";

type Props = {
  imageSrc: string | StaticImageData;
  location: string;
  badgeText?: string;
  title: string;
  rating?: number;
  blurb: string;
  durationLabel: string;
  travelWindow: string;
  bookBefore: string;
  currency?: string;
  price: number;
  onClick?: () => void;
};

export default function GatewayTourCard({
  imageSrc,
  location,
  badgeText = "Getaway",
  title,
  rating = 4,
  blurb,
  durationLabel,
  travelWindow,
  bookBefore,
  currency = "USD",
  price,
    onClick,
}: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div onClick={onClick} className="cursor-pointer flex flex-col rounded-lg overflow-hidden shadow-md hover:shadow-lg bg-white max-w-xs transform transition-transform duration-300 hover:scale-105">
      {/* Image */}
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
            <span>{location}</span>
          </div>
          <span className="px-2 py-0.5 bg-blue-100 text-blue-600 rounded-md text-xs font-medium">
            {badgeText}
          </span>
        </div>

        {/* Title + Rating */}
        <div className="flex items-center justify-between mt-2">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          <div className="flex items-center text-sm text-yellow-500">
            <Star size={14} className="fill-current" />
            <span className="ml-1 text-gray-700">{rating}</span>
          </div>
        </div>

        {/* Blurb */}
        <p className={`text-sm text-gray-600 mt-2 ${expanded ? "" : "line-clamp-2"}`}>
          {blurb}
        </p>
        <button
          type="button"
          onClick={() => setExpanded((s) => !s)}
          className="text-xs text-blue-600 hover:underline mt-1"
        >
          {expanded ? "Show Less" : "Show More"}
        </button>

        {/* Duration */}
        <div className="flex items-center gap-1 text-sm text-gray-700 mt-3">
          <CalendarRange size={14} />
          <span>{durationLabel}</span>
        </div>

        {/* Travel Window */}
        <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
          <CalendarRange size={14} />
          <span>{travelWindow}</span>
        </div>

        {/* Book Before */}
        <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
          <Clock size={14} />
          <span>{bookBefore}</span>
        </div>

        {/* Price */}
        <div className="mt-3">
          <p className="text-gray-500 text-sm">Starting From</p>
          <p className="text-lg font-bold text-gray-800">
            {currency} ${price}
          </p>
        </div>
      </div>
    </div>
  );
}
