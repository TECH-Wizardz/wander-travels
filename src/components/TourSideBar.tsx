// app/components/tour-sidebar.tsx (or wherever you keep components)
"use client";

import * as React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type Option = string;

const destinations: Option[] = [
  "Sri Lanka",
  "Maldives",
  "Thailand",
  "Indonesia",
  "Vietnam",
  "Cambodia",
  "Malasiya",
  "Singapore",
];

const tripTypes: Option[] = [
  "Tailor Made Tours",
  "Fixed Departure",
  "Gatawy",
];

const tourThemes: Option[] = [
  "Honeymoon",
  "Wild Life",
  "Golf",
  "Cycling",
  "Adventure",
  "Photography",
];

function Section({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: Option[];
  selected: Set<Option>;
  onToggle: (opt: Option, checked: boolean) => void;
}) {
  return (
    <div className="pb-4 border-b last:border-b-0">
      <h2 className="font-semibold text-sm mb-3">{title}</h2>

      <div className="space-y-3">
        {options.map((opt) => {
          const id = `${title}-${opt}`.toLowerCase().replace(/\s+/g, "-");
          const isChecked = selected.has(opt);

          return (
            <div key={opt} className="flex items-center gap-3">
              <Checkbox
                id={id}
                checked={isChecked}
                onCheckedChange={(val) => onToggle(opt, Boolean(val))}
              />
              <Label
                htmlFor={id}
                className="text-sm font-light leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {opt}
              </Label>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const TourSideBar: React.FC = () => {
  const [selectedDestinations, setSelectedDestinations] = React.useState<Set<Option>>(new Set());
  const [selectedTripTypes, setSelectedTripTypes] = React.useState<Set<Option>>(new Set());
  const [selectedThemes, setSelectedThemes] = React.useState<Set<Option>>(new Set());

  const toggleIn =
    (set: React.Dispatch<React.SetStateAction<Set<Option>>>) =>
    (opt: Option, checked: boolean) =>
      set((prev) => {
        const next = new Set(prev);
        checked ? next.add(opt) : next.delete(opt);
        return next;
      });

  const clearAll = () => {
    setSelectedDestinations(new Set());
    setSelectedTripTypes(new Set());
    setSelectedThemes(new Set());
  };

  // If you want to expose the current filters upward, lift the state and pass setters via props.

  return (
    <aside className="w-64 max-h-[62.5rem] border border-gray-200 p-4 rounded-lg shadow-sm  bg-white">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-bold text-base">Filters</h1>
        <button
          type="button"
          onClick={clearAll}
          className="text-xs text-gray-600 hover:text-gray-900 underline"
        >
          Clear all
        </button>
      </div>

      <Section
        title="Destination"
        options={destinations}
        selected={selectedDestinations}
        onToggle={toggleIn(setSelectedDestinations)}
      />

      <div className="h-4" />

      <Section
        title="Trip Type"
        options={tripTypes}
        selected={selectedTripTypes}
        onToggle={toggleIn(setSelectedTripTypes)}
      />

      <div className="h-4" />

      <Section
        title="Tour Theme"
        options={tourThemes}
        selected={selectedThemes}
        onToggle={toggleIn(setSelectedThemes)}
      />
    </aside>
  );
};

export default TourSideBar;
