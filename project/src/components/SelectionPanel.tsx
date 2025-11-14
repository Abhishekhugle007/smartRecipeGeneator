import { X, Sparkles } from 'lucide-react';
import { FoodPhoto } from '../types';

interface SelectionPanelProps {
  selectedPhotos: FoodPhoto[];
  onRemove: (id: string) => void;
  onGenerate: () => void;
  onClear: () => void;
}

export function SelectionPanel({ selectedPhotos, onRemove, onGenerate, onClear }: SelectionPanelProps) {
  if (selectedPhotos.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h3 className="font-semibold text-gray-900">
              Selected Photos ({selectedPhotos.length})
            </h3>
            <button
              onClick={onClear}
              className="text-sm text-gray-600 hover:text-gray-900 underline transition-colors"
            >
              Clear all
            </button>
          </div>

          <button
            onClick={onGenerate}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition-all hover:shadow-lg transform hover:scale-105"
          >
            <Sparkles className="w-5 h-5" />
            Generate Recipe
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2">
          {selectedPhotos.map((photo) => (
            <div key={photo.id} className="relative flex-shrink-0 group">
              <div className="w-24 h-24 rounded-lg overflow-hidden border-2 border-emerald-500">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                onClick={() => onRemove(photo.id)}
                className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow-lg transition-all opacity-0 group-hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-xs text-gray-700 mt-1 text-center truncate w-24">
                {photo.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
