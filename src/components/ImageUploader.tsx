import React, { useState, useCallback } from 'react';
import { Upload, X, AlertCircle, Loader2 } from 'lucide-react';
import { processImage, ProcessedImage } from '../utils/imageUtils';
import { analyzeColors, ColorInfo } from '../utils/colorUtils';
import { fileToBase64, detectClothingItems } from '../utils/visionUtils';
import ImagePreview from './ImagePreview';
import ColorPalette from './ColorPalette';
import ClothingDetection, { DetectedItem } from './ClothingDetection';

const ImageUploader: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [colors, setColors] = useState<ColorInfo[]>([]);
  const [detectedItems, setDetectedItems] = useState<DetectedItem[]>([]);

  const handleFileChange = useCallback(async (selectedFile: File) => {
    if (!selectedFile) return;
    try {
      setError(null);
      setIsAnalyzing(true);
      setColors([]);
      setDetectedItems([]);

      const processed: ProcessedImage = await processImage(selectedFile);
      setFile(processed.file);
      setPreview(processed.preview);

      // Run color analysis and clothing detection in parallel
      const colorPromise = analyzeColors(processed.preview);
      const detectionPromise = fileToBase64(processed.file).then(detectClothingItems);

      const [colorPalette, annotations] = await Promise.all([colorPromise, detectionPromise]);

      setColors(colorPalette);
      setDetectedItems((annotations as DetectedItem[]) ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setFile(null);
      setPreview(null);
      setColors([]);
      setDetectedItems([]);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setFile(null);
    setPreview(null);
    setError(null);
    setColors([]);
    setDetectedItems([]);
    setIsAnalyzing(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) handleFileChange(e.dataTransfer.files[0]);
  }, [handleFileChange]);

  return (
    <div>
      {error && (
        <div className="mb-5 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {!file ? (
        <div
          className={`border-2 border-dashed rounded-2xl transition-all duration-200 ${
            isDragging
              ? 'border-stone-500 bg-stone-100'
              : 'border-stone-200 hover:border-stone-400 hover:bg-white'
          }`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center justify-center py-24 px-4 text-center">
            <div className="h-14 w-14 rounded-full bg-stone-100 flex items-center justify-center mb-5">
              <Upload className="h-6 w-6 text-stone-500" />
            </div>
            <h3 className="text-base font-semibold text-stone-800 mb-1">Drop a fashion image</h3>
            <p className="text-sm text-stone-400 mb-6">PNG, JPG, WEBP supported</p>
            <label className="px-5 py-2.5 bg-stone-900 text-white text-sm rounded-lg hover:bg-stone-700 transition-colors cursor-pointer tracking-wide">
              Browse files
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFileChange(f); }}
              />
            </label>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex justify-between items-start mb-5">
            <div>
              <h2 className="text-base font-semibold text-stone-900">Analysis</h2>
              <p className="text-xs text-stone-400 mt-0.5 truncate max-w-xs">{file.name}</p>
            </div>
            <button
              onClick={handleReset}
              className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-lg transition-colors"
              aria-label="Start over"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-[1fr_300px] gap-6 items-start">
            {/* Left: image + detection */}
            <div className="space-y-4">
              <ImagePreview
                preview={preview}
                fileName={file.name}
                detectedItems={detectedItems}
              />

              {isAnalyzing && (
                <div className="flex items-center gap-2 text-sm text-stone-500">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing clothing &amp; colors…
                </div>
              )}

              {!isAnalyzing && (
                detectedItems.length > 0
                  ? <ClothingDetection items={detectedItems} />
                  : <p className="text-sm text-stone-400">No clothing items detected</p>
              )}
            </div>

            {/* Right: color palette */}
            <ColorPalette colors={colors} isLoading={isAnalyzing} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
