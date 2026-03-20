import React from 'react';
import type { DetectedItem } from './ClothingDetection';
import { BOX_COLORS } from './ClothingDetection';

// Stroke colors matching BOX_COLORS tailwind classes
const STROKE_COLORS = ['#fbbf24', '#3b82f6', '#10b981', '#ec4899', '#8b5cf6', '#fb923c'];
const FILL_COLORS = [
  'rgba(251,191,36,0.08)',
  'rgba(59,130,246,0.08)',
  'rgba(16,185,129,0.08)',
  'rgba(236,72,153,0.08)',
  'rgba(139,92,246,0.08)',
  'rgba(251,146,60,0.08)',
];

interface ImagePreviewProps {
  preview: string | null;
  fileName: string;
  detectedItems?: DetectedItem[];
}

const ImagePreview: React.FC<ImagePreviewProps> = ({ preview, fileName, detectedItems = [] }) => {
  if (!preview) return null;

  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-stone-100 shadow-sm">
      <img
        src={preview}
        alt={fileName}
        className="w-full h-auto block"
      />

      {/* SVG bounding boxes */}
      {detectedItems.length > 0 && (
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
        >
          {detectedItems.map((item, i) => {
            const verts = item.boundingPoly?.normalizedVertices ?? [];
            if (verts.length < 2) return null;
            const points = verts.map(v => `${v.x ?? 0},${v.y ?? 0}`).join(' ');
            const idx = i % STROKE_COLORS.length;
            return (
              <polygon
                key={i}
                points={points}
                fill={FILL_COLORS[idx]}
                stroke={STROKE_COLORS[idx]}
                strokeWidth="0.004"
                strokeLinejoin="round"
              />
            );
          })}
        </svg>
      )}

      {/* HTML labels — positioned by percentage */}
      {detectedItems.map((item, i) => {
        const verts = item.boundingPoly?.normalizedVertices ?? [];
        if (verts.length < 2) return null;
        const minX = Math.min(...verts.map(v => v.x ?? 0));
        const minY = Math.min(...verts.map(v => v.y ?? 0));
        const idx = i % BOX_COLORS.length;
        return (
          <div
            key={i}
            className={`absolute text-xs font-semibold text-white px-1.5 py-0.5 rounded ${BOX_COLORS[idx]}`}
            style={{
              left: `${minX * 100}%`,
              top: `${minY * 100}%`,
              transform: minY < 0.06 ? 'translateY(4px)' : 'translateY(-100%)',
              pointerEvents: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            {item.name}
          </div>
        );
      })}
    </div>
  );
};

export default ImagePreview;
