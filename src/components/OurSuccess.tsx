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
    <section ref={ref} className="mx-auto w-full">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-12">
        {/* Heading & copy */}
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              <span className="text-black">Our</span> <span className="text-slate-900">Success</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-700 md:text-base">
              We are pleased to have helped over ten thousand clients since 2010, and our destination
              experts love seeing happy travellers!
            </p>
            <button className="mt-6 inline-flex items-center rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
              Read More
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-12 md:gap-x-16">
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
      </div>
    </section>
  );
}
