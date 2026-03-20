import React, { useState } from 'react';
import type { ColorInfo } from '../utils/colorUtils';

interface ColorPaletteProps {
  colors: ColorInfo[];
  isLoading?: boolean;
}

const ColorPalette: React.FC<ColorPaletteProps> = ({ colors, isLoading }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex).catch(() => {});
    setCopied(hex);
    setTimeout(() => setCopied(null), 1500);
  };

  const sorted = [...colors].sort((a, b) => b.percentage - a.percentage);

  return (
    <div className="bg-white rounded-2xl p-5 border border-stone-100 shadow-sm h-fit">
      <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-4">
        Color Palette
      </h3>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 animate-pulse">
              <div className="w-10 h-10 rounded-lg bg-stone-100 flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-stone-100 rounded w-1/2" />
                <div className="h-1.5 bg-stone-100 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      ) : sorted.length === 0 ? null : (
        <div className="space-y-3">
          {sorted.map((color, i) => (
            <button
              key={i}
              onClick={() => handleCopy(color.hex)}
              className="w-full flex items-center gap-3 group text-left"
              title={`Copy ${color.hex}`}
            >
              <div
                className="w-10 h-10 rounded-lg shadow-sm flex-shrink-0 ring-1 ring-black/5"
                style={{ backgroundColor: color.hex }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1.5">
                  <p className="text-sm font-medium text-stone-800 capitalize truncate">
                    {color.name}
                  </p>
                  <span className="text-xs text-stone-400 ml-2 flex-shrink-0 group-hover:text-stone-600 transition-colors">
                    {copied === color.hex ? 'Copied!' : color.hex}
                  </span>
                </div>
                <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${color.percentage}%`, backgroundColor: color.hex }}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ColorPalette;
