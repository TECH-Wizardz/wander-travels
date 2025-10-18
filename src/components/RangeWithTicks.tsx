'use client';

import * as React from 'react';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils'; // or replace with your own clsx/cn helper

type Colors = {
  track?: string;   // unselected track
  range?: string;   // selected range
  thumb?: string;   // thumb base
  tickText?: string;
  bubbleBg?: string;
  bubbleText?: string;
  bubblePin?: string; // small triangle color
};

type TooltipMode = 'never' | 'focus' | 'drag' | 'always';

export type RangeWithTicksProps = {
  label?: React.ReactNode;

  min: number;
  max: number;
  step?: number;

  /** Uncontrolled initial values */
  defaultValue?: [number, number];

  /** Controlled values */
  value?: [number, number];
  onValueChange?: (v: [number, number]) => void;

  /** Tick labels */
  showTicks?: boolean;
  tickValues?: number[];
  formatTick?: (v: number) => React.ReactNode;

  /** Which thumb to show a tooltip for (0=left, 1=right). Default left. */
  tooltipThumb?: 0 | 1;
  /** When to show tooltip */
  tooltipMode?: TooltipMode;

  /** Visual style */
  className?: string;
  colors?: Colors;
};

export function RangeWithTicks({
  label,
  min,
  max,
  step = 1,
  defaultValue,
  value,
  onValueChange,
  showTicks = true,
  tickValues,
  formatTick = (v) => v,
  tooltipThumb = 0,
  tooltipMode = 'drag',
  className,
  colors = {
    track: 'bg-slate-200',
    range: 'bg-slate-900',
    thumb: 'bg-white border-2 border-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600',
    tickText: 'text-slate-700',
    bubbleBg: 'bg-slate-900',
    bubbleText: 'text-white',
    bubblePin: 'bg-slate-900',
  },
}: RangeWithTicksProps) {
  const [internal, setInternal] = React.useState<[number, number]>(
    defaultValue ?? [min, max]
  );
  const vals = (value ?? internal) as [number, number];

  const setVals = (v: [number, number]) => {
    if (!value) setInternal(v);
    onValueChange?.(v);
  };

  // ticks
  const ticks = React.useMemo(() => {
    if (tickValues?.length) return tickValues;
    const arr: number[] = [];
    for (let v = min; v <= max + 1e-9; v += step) arr.push(Number(v.toFixed(6)));
    return arr;
  }, [min, max, step, tickValues]);

  // tooltip state
  const [dragging, setDragging] = React.useState(false);
  const showBubble =
    tooltipMode === 'always' ||
    (tooltipMode === 'focus' && dragging === false) || // focus ring shows; bubble shows when focused (handled via CSS below)
    (tooltipMode === 'drag' && dragging);

  // % position for the chosen thumb
  const thumbValue = vals[tooltipThumb];
  const pct = ((thumbValue - min) / (max - min)) * 100;

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <div className="mb-1 font-medium text-slate-900">{label}</div>
      )}

      {/* Slider wrapper is relative so we can place the bubble */}
      <div
        className="relative"
        onPointerDown={() => setDragging(true)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onMouseLeave={() => setDragging(false)}
      >
        {/* Bubble */}
        {showBubble && (
          <div
            className="absolute -top-7 -translate-x-1/2"
            style={{ left: `${pct}%` }}
            aria-hidden
          >
            <div
              className={cn(
                'px-2 py-0.5 rounded-md text-xs leading-5 shadow',
                colors.bubbleBg,
                colors.bubbleText
              )}
            >
              {thumbValue}
            </div>
            {/* Pin / triangle */}
            <div
              className={cn(
                'mx-auto mt-0.5 h-2 w-2 rotate-45',
                colors.bubblePin
              )}
            />
          </div>
        )}

        {/* Slider (shadcn) */}
        <Slider
          min={min}
          max={max}
          step={step}
          {...(value ? { value } : { defaultValue: defaultValue ?? [min, max] })}
          onValueChange={(arr) => setVals([arr[0], arr[1]] as [number, number])}
          className={cn(
            // Layout & height
            'relative flex h-7 w-full touch-none select-none items-center',
            // Track thickness
            '[&_[data-orientation=horizontal]]:h-1.5',
            // Unselected track color
            `[&_[data-orientation=horizontal]]:${colors.track}`,
            // Selected range color (Radix puts the "range" right after the track)
            `[&_[data-orientation=horizontal]:nth-child(2)]:${colors.range}`,
            // Thumbs
            '[&_[role=slider]]:size-5 [&_[role=slider]]:rounded-full',
            `[&_[role=slider]]:${colors.thumb}`,
            // Remove default focus outline (we use ring)
            '[&_[role=slider]]:focus:outline-none [&_[role=slider]]:focus-visible:outline-none'
          )}
        />
      </div>

      {showTicks && (
        <div className={cn('mt-2 grid grid-flow-col justify-between text-xs', colors.tickText)}>
          {ticks.map((t) => (
            <span key={t}>{formatTick(t)}</span>
          ))}
        </div>
      )}
    </div>
  );
}
