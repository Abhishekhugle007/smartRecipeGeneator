import { Filter } from 'lucide-react';

interface FilterBarProps {
  category: string;
  cuisine: string;
  onCategoryChange: (value: string) => void;
  onCuisineChange: (value: string) => void;
}

export function FilterBar({ category, cuisine, onCategoryChange, onCuisineChange }: FilterBarProps) {
  const categories = ['All', 'Salad', 'Seafood', 'Pasta', 'Burger', 'Mexican', 'Pizza', 'Curry', 'Soup', 'Meat', 'Stir Fry', 'Breakfast', 'Sushi', 'Sandwich', 'Appetizer', 'Noodles'];
  const cuisines = ['All', 'Italian', 'Mediterranean', 'American', 'Mexican', 'Thai', 'Japanese', 'Asian', 'Middle Eastern', 'Greek', 'Vietnamese'];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-gray-600" />
        <h3 className="font-semibold text-gray-900">Filters</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Cuisine</label>
          <select
            value={cuisine}
            onChange={(e) => onCuisineChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          >
            {cuisines.map((cui) => (
              <option key={cui} value={cui}>{cui}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
