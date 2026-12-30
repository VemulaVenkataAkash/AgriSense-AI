import { Leaf } from 'lucide-react';

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="relative grid place-items-center rounded-2xl bg-gradient-to-br from-brand-green to-brand-blue text-white shadow-glass"
        style={{ width: size, height: size }}
      >
        <Leaf size={size * 0.55} strokeWidth={2.4} />
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 animate-pulse-soft rounded-full bg-brand-green-light" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-tight text-gray-800">
          AgriSense <span className="gradient-text">AI</span>
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-gray-400">
          Crop Intelligence
        </span>
      </div>
    </div>
  );
}
