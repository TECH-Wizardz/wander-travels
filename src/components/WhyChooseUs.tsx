// WhyChooseUs.tsx
import { Plane, Headphones, BadgeDollarSign, CalendarDays } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="mx-auto w-full my-8 md:my-12 lg:my-16 xl:my-20 px-4 md:px-8 lg:px-12 xl:px-16">
      <div className="mx-auto max-w-6xl rounded-2xl bg-blue-50 px-6 py-12 shadow-sm md:px-12">
        {/* Heading + Subheading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Why Choose Wander Travels?
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-700 md:text-base">
            One of the best ways to travel is by relying on local expertise. Only a Rome local knows
            the best gelato spots, or a Bangkok local the best street food markets. At Wander Travels,
            we’re here to help you experience your dream destination by connecting you with our local
            destination experts.
          </p>
        </div>

        {/* Feature grid (matches the image layout: 2 × 2) */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* 100% Tailor-Made */}
          <div className="flex items-start gap-4">
            <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-md border border-slate-200 bg-white">
              <Plane className="h-5 w-5 text-slate-700" />
            </span>
            <div className="space-y-2">
              <h3 className="text-base font-medium text-slate-900">
                <span className="font-semibold">100% Tailor-Made</span> Travel Plan
              </h3>
              <p className="text-sm leading-6 text-slate-700">
                Our dedicated destination experts will create customised private or group tours to
                match your needs, and offer unlimited changes to your travel plans.
              </p>
            </div>
          </div>

          {/* One Stop Shop */}
          <div className="flex items-start gap-4">
            <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-md border border-slate-200 bg-white">
              <BadgeDollarSign className="h-5 w-5 text-slate-700" />
            </span>
            <div className="space-y-2">
              <h3 className="text-base font-medium text-slate-900">
                <span className="font-semibold">One Stop Shop</span> for All Your Holiday Needs
              </h3>
              <p className="text-sm leading-6 text-slate-700">
                Our consultants are happy to help you with your tours, accommodation, activities,
                flight tickets, and visas, no matter where your trip takes you.
              </p>
            </div>
          </div>

          {/* 24/7 Support */}
          <div className="flex items-start gap-4">
            <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-md border border-slate-200 bg-white">
              <Headphones className="h-5 w-5 text-slate-700" />
            </span>
            <div className="space-y-2">
              <h3 className="text-base font-medium text-slate-900">
                <span className="font-semibold">24/7</span> Prompt Customer Support
              </h3>
              <p className="text-sm leading-6 text-slate-700">
                We will provide customer support anytime – day or night, for any issue. We aim to
                provide swift solutions to your needs.
              </p>
            </div>
          </div>

          {/* Multiple Trip Options */}
          <div className="flex items-start gap-4">
            <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-md border border-slate-200 bg-white">
              <CalendarDays className="h-5 w-5 text-slate-700" />
            </span>
            <div className="space-y-2">
              <h3 className="text-base font-medium text-slate-900">
                <span className="font-semibold">Multiple Trip</span> Options To Select From
              </h3>
              <p className="text-sm leading-6 text-slate-700">
                We will provide a selection of 3 different tour types to suit your preferences. Choose
                from tailor-made private tours, fixed offers, or small group travels.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
