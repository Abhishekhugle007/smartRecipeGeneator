import { Check } from 'lucide-react';
import { FoodPhoto } from '../types';

interface FoodCardProps {
  photo: FoodPhoto;
  isSelected: boolean;
  onToggle: () => void;
}

export function FoodCard({ photo, isSelected, onToggle }: FoodCardProps) {
  return (
    <div
      onClick={onToggle}
      className={`relative group cursor-pointer rounded-lg overflow-hidden transition-all duration-300 ${
        isSelected ? 'ring-4 ring-emerald-500 shadow-xl scale-[1.02]' : 'hover:shadow-lg'
      }`}
    >
      <div className="aspect-square overflow-hidden bg-gray-200">
        <img
          src={photo.url}
          alt={photo.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity ${
        isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
      }`}>
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="font-semibold text-lg mb-1">{photo.title}</h3>
          <div className="flex items-center gap-2 text-sm">
            <span className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded">
              {photo.category}
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded">
              {photo.cuisine}
            </span>
          </div>
        </div>
      </div>

      {isSelected && (
        <div className="absolute top-3 right-3 bg-emerald-500 rounded-full p-2 shadow-lg">
          <Check className="w-5 h-5 text-white" />
        </div>
      )}
    </div>
  );
}
