import { Building, Utensils, Clock, Car } from "lucide-react";

const TourDetailsCard = () => {
  return (
    <div className="bg-[#f9f9f9] rounded-xl w-full p-10">
      <div className="grid grid-cols-[auto_auto_1fr] gap-x-10 gap-y-2 items-center w-fit mx-auto">
        {/* Accommodation */}
        <Building className="h-5 w-5 text-slate-700" />
        <span className="text-slate-700 font-medium whitespace-nowrap">Accommodation</span>
        <span className="text-slate-700 whitespace-nowrap">Thilanka Hotel (4 ★ Hotel)</span>

        {/* Meal Plan */}
        <Utensils className="h-5 w-5 text-slate-700" />
        <span className="text-slate-700 font-medium whitespace-nowrap">Meal Plan</span>
        <span className="text-slate-700 whitespace-nowrap">None</span>

        {/* Travel Time */}
        <Clock className="h-5 w-5 text-slate-700" />
        <span className="text-slate-700 font-medium whitespace-nowrap">Travel Time</span>
        <span className="text-slate-700 whitespace-nowrap">Airport to Kandy - 3 hours (approx.)</span>

        {/* Transport Mode */}
        <Car className="h-5 w-5 text-slate-700" />
        <span className="text-slate-700 font-medium whitespace-nowrap">Transport Mode</span>
        <span className="text-slate-700 whitespace-nowrap">Private Car (Air Conditioned)</span>
      </div>
    </div>
  );
};

export default TourDetailsCard;
