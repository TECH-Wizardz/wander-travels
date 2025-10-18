// components/TourSummary.tsx
"use client";

import {
  Check,
  Users,
  Car,
  PlaneTakeoff,
  PlaneLanding,
  Coffee,
  Landmark,
  Route,
  Sparkles,
} from "lucide-react";

const bullet = "flex items-start gap-2 text-slate-700";

const TourSummary = () => {
  return (
    <div className="rounded-2xl mt-10 border border-slate-200 bg-[#eef5ff] p-6 shadow-sm md:p-8">
      {/* Header Section */}
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <h2 className="text-2xl font-semibold text-slate-900">Tour Summary</h2>
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm text-slate-600">
          <Sparkles className="h-4 w-4 text-green-600" />
          <span>Suitable for :</span>
          <span className="font-semibold text-slate-900">Family</span>
          <Users className="h-4 w-4 text-green-600" />
        </div>
      </div>

      {/* Description Section */}
      <div className="mb-10">
        <p className="max-w-4xl leading-relaxed text-slate-600">
          Embark on a fun and relaxing 3-day tour of Sri Lanka, filled with
          excitement. Explore the island&apos;s rich history through ancient
          monuments and world heritage sites. Experience vibrant culture and savor
          delicious local cuisine with unique spices and flavors. This
          family-friendly holiday offers new adventures and unforgettable memories,
          making it the perfect getaway for all.
        </p>
      </div>

      {/* Inclusions Section */}
      <div className="mb-10">
        <h3 className="mb-6 text-lg font-semibold text-slate-900">Inclusion</h3>
        <div className="grid gap-8 lg:grid-cols-3">
          <div>
            <ul className="space-y-4">
              <li className={bullet}>
                <Check className="mt-0.5 h-5 w-5 text-green-600" />
                <span>Private Driver/Guide</span>
              </li>
              <li className={bullet}>
                <Check className="mt-0.5 h-5 w-5 text-green-600" />
                <span>Airport Pick-up</span>
              </li>
            </ul>
          </div>

          <div>
            <ul className="space-y-4">
              <li className={bullet}>
                <Check className="mt-0.5 h-5 w-5 text-green-600" />
                <span>Tour Consultant</span>
              </li>
              <li className={bullet}>
                <Check className="mt-0.5 h-5 w-5 text-green-600" />
                <span>Airport Drop-off</span>
              </li>
            </ul>
          </div>

          <div>
            <ul className="space-y-4">
              <li className={bullet}>
                <Check className="mt-0.5 h-5 w-5 text-green-600" />
                <span className="inline-flex items-center gap-2">
                  Private Luxury Car <Car className="h-4 w-4 opacity-70" />
                </span>
              </li>
              <li className={bullet}>
                <Check className="mt-0.5 h-5 w-5 text-green-600" />
                <span className="inline-flex items-center gap-2">
                  Breakfast Included <Coffee className="h-4 w-4 opacity-70" />
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tour Theme Section */}
      <div className="mb-10">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">Tour Theme</h3>
        <div className="flex flex-wrap gap-3">
          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
            <Sparkles className="h-5 w-5 text-green-500" />
            <span className="font-medium">Culture</span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
            <Landmark className="h-5 w-5 text-green-500" />
            <span className="font-medium">History</span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
            <Route className="h-5 w-5 text-green-500" />
            <span className="font-medium">City Tours</span>
          </div>
        </div>
      </div>

      {/* Cities Section */}
      <div className="mb-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Number of Cities</h3>
          <div className="inline-flex items-center gap-3">
            <span className="rounded-md bg-slate-600 px-3 py-1.5 text-sm font-semibold text-white">
              2
            </span>
            <span className="text-slate-600">Kandy,&nbsp;Colombo</span>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex flex-wrap gap-6 text-sm text-slate-500">
          <div className="inline-flex items-center gap-2">
            <PlaneTakeoff className="h-4 w-4" />
            <span>Pickup included</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <PlaneLanding className="h-4 w-4" />
            <span>Drop-off included</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourSummary;
