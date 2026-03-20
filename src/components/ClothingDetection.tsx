import React from 'react';

export interface DetectedItem {
  name: string;
  score: number;
  boundingPoly: { normalizedVertices: { x?: number; y?: number }[] };
}

const BOX_COLORS = [
  'bg-amber-400',
  'bg-blue-500',
  'bg-emerald-500',
  'bg-pink-500',
  'bg-violet-500',
  'bg-orange-400',
];

interface ClothingDetectionProps {
  items: DetectedItem[];
}

const ClothingDetection: React.FC<ClothingDetectionProps> = ({ items }) => {
  if (items.length === 0) return null;

  return (
    <div className="space-y-2">
      <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-widest">
        Detected Items
      </h4>
      <div className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2 bg-white border border-stone-200 rounded-full px-3 py-1.5 shadow-sm"
          >
            <span
              className={`w-2 h-2 rounded-full flex-shrink-0 ${BOX_COLORS[i % BOX_COLORS.length]}`}
            />
            <span className="text-sm font-medium text-stone-800">{item.name}</span>
            <span className="text-xs text-stone-400">{Math.round(item.score * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export { BOX_COLORS };
export default ClothingDetection;
