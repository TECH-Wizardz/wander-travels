// OurSuccess.tsx
'use client';
import React, { useEffect, useRef, useState } from "react";
import { Plane, Globe2, Headphones, Users } from "lucide-react";

/** Count-up hook with requestAnimationFrame */
function useCountUp(target: number, run: boolean, duration = 1200, start = 0) {
  const [value, setValue] = useState(start);

  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();

    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setValue(Math.round(start + (target - start) * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, target, duration, start]);

  return value;
}

/** Single stat block */
function Stat({
  icon: Icon,
  target,
  suffix = "+",
  label,
  inView,
  bigK = false,
}: {
  icon: React.ElementType;
  target: number;
  suffix?: string;
  label: string;
  inView: boolean;
  bigK?: boolean; // render as 10K+
}) {
  const val = useCountUp(target, inView);
  return (
    <div className="flex flex-col items-center text-center">
      <Icon className="mb-6 h-14 w-14 text-black" strokeWidth={2.5} />
      <div className="text-5xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
        {bigK ? `${val}K${suffix === "+" ? "+" : suffix}` : `${val}${suffix}`}
      </div>
      <p className="mt-2 text-sm text-slate-600">{label}</p>
    </div>
  );
}

export default function OurSuccess() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  // Observe when the section enters the viewport to start the counters (runs once)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setInView(true);
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="w-full">
      <div className="w-full px-6 py-16 md:px-12 lg:px-16 xl:px-20">
        {/* Heading & copy */}
        <div className="mb-16 text-center">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900 md:text-2xl lg:text-3xl">
            <span className="font-bold">Our</span> <span className="font-semibold text-slate-900">Success</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-7 text-slate-700 md:text-lg">
            We are pleased to have helped over ten thousand clients since 2010, and our destination
            experts love seeing happy travellers!
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-16 md:grid-cols-4 md:gap-x-12 lg:gap-x-16 xl:gap-x-20">
          <Stat
            icon={Plane}
            target={100}
            suffix="+"
            label="Destination Experts"
            inView={inView}
          />
          <Stat icon={Globe2} target={10} suffix="+" label="Destinations" inView={inView} />
          <Stat
            icon={Headphones}
            target={200}
            suffix="+"
            label="Different tours"
            inView={inView}
          />
          <Stat
            icon={Users}
            target={10}
            suffix="+"
            label="Trusted customers"
            inView={inView}
            bigK
          />
        </div>
      </div>
    </section>
  );
}
