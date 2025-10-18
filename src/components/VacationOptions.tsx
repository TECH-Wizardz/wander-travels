// VacationOptions.tsx
import { Check, X } from "lucide-react";

const Badge = ({ children, isDiscount = false }: { children: React.ReactNode; isDiscount?: boolean }) => (
  <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
    isDiscount 
      ? 'bg-slate-800 text-white' 
      : 'bg-slate-100 text-slate-800'
  }`}>
    {children}
  </span>
);

const FeatureRow = ({
  ok = true,
  children,
}: {
  ok?: boolean;
  children: React.ReactNode;
}) => (
  <div className="flex items-start gap-2 text-sm">
    {ok ? (
      <Check className="mt-0.5 h-4 w-4 flex-none text-green-600" />
    ) : (
      <X className="mt-0.5 h-4 w-4 flex-none text-red-600" />
    )}
    <span className="text-slate-700">{children}</span>
  </div>
);

export default function VacationOptions() {
  return (
    <section className="mx-auto w-full my-8 md:my-12 lg:my-16 xl:my-20 px-4 md:px-8 lg:px-12 xl:px-16">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-12">
        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            <span className="text-slate-900">3</span>{" "}
            <span className="font-extrabold">Vacation</span>{" "}
            <span className="font-semibold">Options</span>
          </h2>
          <p className="mt-3 max-w-3xl mx-auto text-sm leading-6 text-slate-700 md:text-base">
            We provide a selection of 3 different tour types to suit your preferences.
          </p>
        </div>

        {/* Cards container */}
        <div className="overflow-hidden rounded-2xl ring-1 ring-green-100" style={{ backgroundColor: '#eff8f3' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x">
            
            {/* Card template */}
            {[
              {
                title: "Flexible Individual Travel",
                badges: ["Best Selling"],
                price: "USD $500",
                desc: "Perfect for families who want to travel with privacy, need full flexibility, and have specific requirements.",
                features: [
                  "Private Trip",
                  "Fully customised",
                  "Private vehicle and driver",
                  "Flexibility during travelling",
                ],
                rows: [
                  { label: "Dedicated Destination Expert", ok: true },
                  { label: "24/7 global care", ok: true },
                  { label: "Account Manager", ok: true },
                ],
              },
              {
                title: "Small Group Tours",
                badges: ["Group Adventure", "20% Off"],
                price: "USD $602",
                desc: "Ideal for those who love travelling in small groups, and have less flexibility during their travels and dates.",
                features: [
                  "Travelling with small groups of up to 16 people",
                  "A fixed tour plan and fixed dates",
                  "Shared transport",
                  "No flexibility during travelling",
                ],
                rows: [
                  { label: "Dedicated Destination Expert", ok: true },
                  { label: "24/7 global care", ok: true },
                  { label: "Account Manager", ok: false },
                ],
              },
              {
                title: "Holiday Getaways",
                badges: ["Ultimate Relaxing", "30% Off"],
                price: "USD $374",
                desc: "Ideal for those who have flexible travel schedules, seeking discounted getaways, offering reduced prices and shorter travel distances.",
                features: [
                  "Private Trip",
                  "Fixed travel period",
                  "Private vehicle and driver",
                  "Flexibility during travelling",
                  "Discounted prices and offers",
                ],
                rows: [
                  { label: "Dedicated Destination Expert", ok: false },
                  { label: "24/7 global care", ok: true },
                  { label: "Account Manager", ok: false },
                ],
              },
            ].map((card, i) => (
              <div
                key={i}
                className="flex flex-col justify-between bg-white/80 px-8 py-9 hover:bg-white transition"
              >
                <div className="flex flex-col gap-6">
                  {/* Badges */}
                  <div className="flex flex-wrap gap-2">
                    {card.badges.map((b) => (
                      <Badge key={b} isDiscount={b.includes('%')}>{b}</Badge>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>

                  {/* Price */}
                  <p className="text-sm text-slate-700">
                    Starting from{" "}
                    <span className="text-2xl font-extrabold tracking-tight">
                      {card.price}
                    </span>{" "}
                    <span className="align-top text-xs font-semibold">PP</span>
                  </p>

                  {/* Description */}
                  <p className="text-sm leading-6 text-slate-600">{card.desc}</p>

                  {/* Features list */}
                  <ul className="list-disc pl-5 text-sm leading-7 text-slate-700">
                    {card.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>

                  {/* Feature rows */}
                  <div className="space-y-2">
                    {card.rows.map((r) => (
                      <FeatureRow key={r.label} ok={r.ok}>
                        {r.label}
                      </FeatureRow>
                    ))}
                  </div>
                </div>

                {/* Button */}
                <div className="mt-8 flex justify-center">
                  <button className="inline-flex items-center justify-center rounded-full bg-green-500 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-green-600 transition">
                    Get a Quote
                  </button>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
